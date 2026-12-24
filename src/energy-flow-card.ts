/**
 * Energy Flow Card
 * @version 0.3.0
 */

import { LitElement, html, css, type PropertyValues } from 'lit';
import { applyLite, liteStyles } from './lite';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
  type Plugin,
} from 'chart.js';
import type { HomeAssistant, EnergyFlowCardConfig, HistoryState } from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';

declare module 'chart.js' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface PluginOptionsByType<TType> {
    zeroLine?: {
      enabled?: boolean;
    };
  }
}

const CARD_VERSION = "0.3.0";
const GRAPH_WINDOW_MS = 24 * 60 * 60 * 1000;

const zeroLinePlugin: Plugin<'line'> = {
  id: 'zeroLine',
  afterDraw(chart) {
    const enabled = Boolean((chart.options as any)?.plugins?.zeroLine?.enabled);
    if (!enabled) return;

    const yScale = chart.scales.y;
    const chartArea = chart.chartArea;
    if (!yScale || !chartArea) return;

    const y = yScale.getPixelForValue(0);
    if (!Number.isFinite(y)) return;
    if (y < chartArea.top || y > chartArea.bottom) return;

    const ctx = chart.ctx;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(chartArea.left, Math.round(y) + 0.5);
    ctx.lineTo(chartArea.right, Math.round(y) + 0.5);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  },
};

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip, zeroLinePlugin);

interface GraphSource {
  entityId: string;
  secondaryEntityId?: string;
  centered?: boolean;
  invert?: boolean;
  absolute?: boolean;
  zeroMin?: boolean;
}

interface GraphHistory {
  points: number[];
  rawMin: number;
  rawMax: number;
  fetchedAt: number;
}

type FlowMode = 'deficit_grid' | 'deficit_battery' | 'surplus_battery' | 'surplus_grid' | 'balanced';

const SURFACE_COLORS: Record<FlowMode, string> = {
  balanced: '#2f6f5e',
  surplus_battery: '#236668',
  surplus_grid: '#28587a',
  deficit_battery: '#5c4b37',
  deficit_grid: '#3d395c',
};

const MODE_DOT_COLORS: Record<FlowMode, string> = {
  balanced: '#8fe3b0',
  surplus_battery: '#5be3d8',
  surplus_grid: '#7cb5ff',
  deficit_battery: '#ffb765',
  deficit_grid: '#b49cff',
};

console.info(
  `%c ENERGY-FLOW-CARD %c ${CARD_VERSION} `,
  'color: white; background: #4caf50; font-weight: 700;',
  'color: #4caf50; background: white; font-weight: 700;'
);

export class EnergyFlowCard extends LitElement {
  hass!: HomeAssistant;
  config!: EnergyFlowCardConfig;
  private _graphHistory: Record<string, GraphHistory> = {};
  private _graphFetchInFlight = new Set<string>();
  private _graphCacheMs = 5 * 60 * 1000;
  private _charts = new Map<string, Chart>();
  private _chartGraphs = new Map<string, GraphHistory>();
  private _entityIds = new Set<string>();
  private _solarTodayFromTotalCache: Record<string, { value: number; fetchedAt: number }> = {};
  private _solarTodayFromTotalFetchInFlight = new Set<string>();
  private _solarTodayFromTotalCacheMs = 5 * 60 * 1000;
  private _lastValidStates: Map<string, number> = new Map();
  private _discoveredCapacityEntity: string | null = null;
  private _discoveryAttempted = false;

  // Responsive State
  private _resizeObserver?: ResizeObserver;
  private _width = 0;
  private _height = 0;

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
    };
  }

  static getConfigElement() {
    return document.createElement("slick-energy-flow-card-editor");
  }

  static getStubConfig() {
    return {
      type: "custom:slick-energy-flow-card",
      title: "Energiefluss",
      solar_entity: "",
      grid_import_entity: "",
      grid_export_entity: "",
      battery_entity: "",
      battery_soc_entity: "",
      home_entity: ""
    };
  }

  getCardSize() {
    return 3;
  }

  getLayoutOptions() {
    return {
      grid_rows: 4,
      grid_columns: 12,
      grid_min_rows: 2,
      grid_min_columns: 4,
    };
  }

  setConfig(config: EnergyFlowCardConfig) {
    if (!config) throw new Error("Invalid configuration");

    const newConfig = {
      title: "Energiefluss",
      inverted_grid: false,
      inverted_battery: false,
      ...config
    };

    if (newConfig.inverted_grid && typeof newConfig.inverted_grid !== 'boolean') {
      throw new Error("inverted_grid must be a boolean");
    }
    if (newConfig.inverted_battery && typeof newConfig.inverted_battery !== 'boolean') {
      throw new Error("inverted_battery must be a boolean");
    }

    if (this.config?.battery_soc_entity !== newConfig.battery_soc_entity) {
      this._discoveredCapacityEntity = null;
      this._discoveryAttempted = false;
    }

    this.config = newConfig as EnergyFlowCardConfig;
    applyLite(this, this.config);
    this._entityIds = collectConfigEntityIds(this.config);
  }

  public connectedCallback() {
    super.connectedCallback();
    this._resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const r = entry.contentRect;
        const nextW = Math.round(r.width);
        const nextH = Math.round(r.height);
        const prevMode = this._layoutMode(this._width, this._height);
        const nextMode = this._layoutMode(nextW, nextH);
        const widthChanged = Math.abs(nextW - this._width) >= 24;
        this._width = nextW;
        this._height = nextH;
        if (prevMode !== nextMode || widthChanged) {
          this.requestUpdate();
        }
      }
    });
    this._resizeObserver.observe(this);
  }

  public disconnectedCallback() {
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
    }
    for (const chart of this._charts.values()) {
      chart.destroy();
    }
    this._charts.clear();
    this._chartGraphs.clear();
    super.disconnectedCallback();
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return hasRelevantChange(changedProps, this.hass, this._entityIds);
  }

  protected updated(): void {
    this._syncPowerCharts();
  }

  private _layoutMode(w: number, h: number): 'tiny' | 'small' | 'large' {
    if (h > 0 && (h < 120 || w < 220)) return 'tiny';
    if (h > 0 && h < 200) return 'small';
    return 'large';
  }

  // --- UNIT & STATE HELPERS ---

  private _convertPowerToWatts(value: number, unit?: string): number {
    if (!Number.isFinite(value)) return value;
    const normalized = String(unit || '').trim().toLowerCase();
    if (normalized === 'mw' || normalized.startsWith('megawatt')) return value * 1_000_000;
    if (normalized === 'kw' || normalized.startsWith('kilowatt')) return value * 1_000;
    return value;
  }

  private _convertEnergyToKwh(value: number, unit?: string): number {
    if (!Number.isFinite(value)) return value;
    const normalized = String(unit || '').trim().toLowerCase();
    if (normalized.includes('mwh')) return value * 1000;
    if (normalized.includes('wh') && !normalized.includes('kwh')) return value / 1000;
    return value;
  }

  private _getState(entity?: string): number {
    if (!entity) return 0;

    const cachedValue = this._lastValidStates.get(entity);
    const stateObj = this.hass?.states?.[entity];
    if (!stateObj) {
      return cachedValue ?? 0;
    }

    const parsedValue = parseFloat(stateObj.state);
    if (Number.isFinite(parsedValue)) {
      this._lastValidStates.set(entity, parsedValue);
      return parsedValue;
    }

    return cachedValue ?? 0;
  }

  private _getPowerInWatts(entity?: string): number {
    if (!entity) return 0;
    const raw = this._getState(entity);
    const unit = this.hass?.states?.[entity]?.attributes?.unit_of_measurement;
    return this._convertPowerToWatts(raw, unit);
  }

  private _numericState(entityId?: string): number | undefined {
    if (!entityId) return undefined;
    const raw = parseFloat(this.hass?.states?.[entityId]?.state ?? '');
    return Number.isFinite(raw) ? raw : undefined;
  }

  private _getEntityEnergyInKwh(entityId?: string): number | undefined {
    if (!entityId || !this.hass?.states?.[entityId]) {
      return undefined;
    }

    const stateObj = this.hass.states[entityId];
    const raw = parseFloat(String(stateObj.state));
    if (!Number.isFinite(raw)) {
      return undefined;
    }

    return this._convertEnergyToKwh(raw, stateObj.attributes?.unit_of_measurement);
  }

  private _formatEnergy(value: number, withUnit = true): string {
    if (!Number.isFinite(value)) {
      return '--';
    }
    const rounded = Math.round(value * 10) / 10;
    const text = Number.isInteger(rounded) && Math.abs(rounded) >= 10
      ? String(rounded)
      : rounded.toFixed(1);
    return withUnit ? `${text} kWh` : text;
  }

  private _formatPowerParts(watts: number): { num: string; unit: string } {
    const w = Math.abs(watts);
    if (!Number.isFinite(w)) return { num: '--', unit: '' };
    if (w >= 1000) {
      const kw = w / 1000;
      return { num: kw >= 10 ? kw.toFixed(1) : kw.toFixed(2).replace(/0$/, ''), unit: 'kW' };
    }
    return { num: `${Math.round(w)}`, unit: 'W' };
  }

  private _formatPower(watts: number): string {
    const { num, unit } = this._formatPowerParts(watts);
    return unit ? `${num} ${unit}` : num;
  }

  private _formatDuration(hours: number): string {
    if (!Number.isFinite(hours) || hours <= 0 || hours > 48) return '';
    const totalMinutes = Math.round(hours * 60);
    if (totalMinutes < 1) return '';
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    if (h <= 0) return `~${m} min`;
    if (m < 5) return `~${h} h`;
    return `~${h}h ${String(m).padStart(2, '0')}m`;
  }

  private _resolveBatteryCapacityKwh(): number | undefined {
    if (typeof this.config.battery_capacity_kwh === 'number' && this.config.battery_capacity_kwh > 0) {
      return this.config.battery_capacity_kwh;
    }
    if (this.config.battery_capacity_entity) {
      return this._getEntityEnergyInKwh(this.config.battery_capacity_entity);
    }
    if (this._discoveredCapacityEntity) {
      return this._getEntityEnergyInKwh(this._discoveredCapacityEntity);
    }
    if (!this._discoveryAttempted && this.hass && this.config.battery_soc_entity) {
      this._discoveryAttempted = true;
      const socId = this.config.battery_soc_entity;
      const socEntry = this.hass.entities?.[socId];
      const deviceId = socEntry?.device_id;
      let found: string | undefined;

      if (deviceId && this.hass.entities) {
        const candidates = Object.keys(this.hass.entities).filter((id) =>
          id.startsWith('sensor.') &&
          this.hass.entities[id]?.device_id === deviceId &&
          (id.includes('maximale_kapazitat') || id.includes('ausgelegte_kapazitat') || id.includes('capacity'))
        );
        found = candidates.find((id) => id.includes('maximale_kapazitat')) || candidates[0];
      }

      if (!found && this.hass.states) {
        const prefix = socId.replace(/_(ladezustand|soc|state_of_charge|battery_level)$/i, '');
        if (prefix !== socId) {
          const fallbackIds = [`${prefix}_maximale_kapazitat`, `${prefix}_ausgelegte_kapazitat`, `${prefix}_capacity`];
          found = fallbackIds.find((id) => Boolean(this.hass.states[id]));
        }
      }

      if (found) {
        this._discoveredCapacityEntity = found;
        this._entityIds.add(found);
        return this._getEntityEnergyInKwh(found);
      }
    }
    return undefined;
  }

  // --- SOLAR ENERGY SUMMARY ---

  private _isSolarTodayFromTotalFresh(entityId: string): boolean {
    const cache = this._solarTodayFromTotalCache[entityId];
    if (!cache) return false;
    return Date.now() - cache.fetchedAt < this._solarTodayFromTotalCacheMs;
  }

  private async _ensureSolarTodayFromTotal(entityId: string): Promise<void> {
    if (!entityId || !this.hass || this._isSolarTodayFromTotalFresh(entityId) || this._solarTodayFromTotalFetchInFlight.has(entityId)) {
      return;
    }

    this._solarTodayFromTotalFetchInFlight.add(entityId);

    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);

    try {
      const history = await this.hass.callApi<HistoryState[][]>(
        'GET',
        `history/period/${startOfDay.toISOString()}?filter_entity_id=${encodeURIComponent(entityId)}&end_time=${now.toISOString()}&minimal_response&no_attributes`
      );

      const series = history?.[0] || [];
      const sourceState = this.hass.states?.[entityId];
      const unit = sourceState?.attributes?.unit_of_measurement;
      const values = series
        .map((entry) => parseFloat(String((entry as any).state ?? (entry as any).s)))
        .filter((value) => Number.isFinite(value))
        .map((value) => this._convertEnergyToKwh(value, unit));

      if (!values.length) {
        return;
      }

      let produced = 0;
      let prev = values[0];
      for (let i = 1; i < values.length; i++) {
        const curr = values[i];
        if (curr >= prev) {
          produced += curr - prev;
        } else if (curr >= 0) {
          produced += curr;
        }
        prev = curr;
      }

      this._solarTodayFromTotalCache[entityId] = {
        value: Math.max(0, produced),
        fetchedAt: Date.now(),
      };
    } catch (err) {
      console.error('EnergyFlow: Solar today-from-total fetch failed', entityId, err);
    } finally {
      this._solarTodayFromTotalFetchInFlight.delete(entityId);
      this.requestUpdate();
    }
  }

  private _getSolarEnergyNumbers(solarEntity?: any): { today?: number; expected?: number; remaining?: number } {
    const solarTodayFromEntity = this._getEntityEnergyInKwh(this.config.solar_today_energy_entity);
    const solarTodayFromTotal = this.config.solar_total_energy_entity
      ? this._solarTodayFromTotalCache[this.config.solar_total_energy_entity]?.value
      : undefined;

    if (this.config.solar_total_energy_entity && !this._isSolarTodayFromTotalFresh(this.config.solar_total_energy_entity)) {
      void this._ensureSolarTodayFromTotal(this.config.solar_total_energy_entity);
    }

    const today = solarTodayFromEntity
      ?? solarTodayFromTotal
      ?? this._getNumericAttribute(solarEntity, ['today_energy', 'energy_today', 'total_energy_today', 'yield_today', 'energy_produced_today']);

    const expectedDirect = this._getEntityEnergyInKwh(this.config.solar_expected_energy_entity)
      ?? this._getNumericAttribute(solarEntity, ['forecast_today', 'energy_forecast_today', 'prognose_heute', 'predicted_energy_today', 'estimated_energy_today']);
    const remaining = this._getEntityEnergyInKwh(this.config.solar_remaining_energy_entity)
      ?? this._getNumericAttribute(solarEntity, ['remaining_today', 'forecast_remaining', 'prognose_verbleibende_leistung_heute', 'remaining_energy_today', 'remaining_energy']);
    const expected = expectedDirect ?? ((today !== undefined && remaining !== undefined) ? today + remaining : undefined);

    return { today, expected, remaining };
  }

  private _getNumericAttribute(entity: any, attributeNames: string[]): number | undefined {
    if (!entity?.attributes) return undefined;

    for (const attributeName of attributeNames) {
      const parsedValue = parseFloat(String(entity.attributes[attributeName]));
      if (Number.isFinite(parsedValue)) {
        return parsedValue;
      }
    }

    return undefined;
  }

  // --- CHARTS & HISTORY ---

  private _getGraphCacheKey(source: GraphSource): string {
    return `${source.entityId}${source.secondaryEntityId ? `::${source.secondaryEntityId}` : ''}${source.centered ? '::centered' : ''}${source.invert ? '::invert' : ''}${source.absolute ? '::abs' : ''}${source.zeroMin ? '::zmin' : ''}`;
  }

  private _isGraphFresh(source: GraphSource): boolean {
    const entry = this._graphHistory[this._getGraphCacheKey(source)];
    if (!entry) return false;
    return Date.now() - entry.fetchedAt < this._graphCacheMs;
  }

  private _entryTime(entry: any): number {
    const raw = entry.last_updated || entry.last_changed || entry.lu || entry.lc;
    if (typeof raw === 'number') return raw < 1e12 ? raw * 1000 : raw;
    return new Date(raw).getTime();
  }

  /** Step-hold resample onto an evenly spaced time grid so the 24h x-axis is linear in time */
  private _resamplePoints(samples: { time: number; value: number }[], start: number, end: number, count: number): number[] {
    if (!samples.length) return [];
    const result: number[] = [];
    const step = (end - start) / Math.max(1, count - 1);
    let cursor = 0;
    for (let i = 0; i < count; i++) {
      const t = start + i * step;
      while (cursor + 1 < samples.length && samples[cursor + 1].time <= t) cursor++;
      result.push(samples[cursor].value);
    }
    return result;
  }

  private _smoothSeries(values: number[], windowSize = 3): number[] {
    if (values.length < 3 || windowSize <= 1) return values;

    const radius = Math.floor(windowSize / 2);
    return values.map((_, idx) => {
      if (idx === values.length - 1) return values[idx];
      const start = Math.max(0, idx - radius);
      const end = Math.min(values.length - 1, idx + radius);
      let sum = 0;
      let count = 0;

      for (let i = start; i <= end; i++) {
        sum += values[i];
        count += 1;
      }

      return count ? sum / count : values[idx];
    });
  }

  private _getChartPalette(colorClass: string): { line: string; fill: string } {
    if (colorClass.includes('home-chart')) {
      return { line: '#8fe3b0', fill: 'rgba(143, 227, 176, 0.16)' };
    }
    if (colorClass.includes('grid-import-chart')) {
      return { line: '#b49cff', fill: 'rgba(180, 156, 255, 0.18)' };
    }
    if (colorClass.includes('grid-export-chart')) {
      return { line: '#7cb5ff', fill: 'rgba(124, 181, 255, 0.18)' };
    }
    return { line: '#ffd56b', fill: 'rgba(255, 213, 107, 0.18)' };
  }

  private _syncPowerCharts(): void {
    const canvases = this.renderRoot.querySelectorAll<HTMLCanvasElement>('canvas.stat-chart-canvas[data-chart-key]');
    const activeKeys = new Set<string>();

    canvases.forEach((canvas) => {
      const chartKey = canvas.dataset.chartKey;
      const sourceKey = canvas.dataset.sourceKey;
      const colorClass = canvas.dataset.colorClass || 'solar-chart';
      const centered = canvas.dataset.centered === '1';
      const forceZeroMin = canvas.dataset.zeroMin === '1';
      if (!chartKey || !sourceKey) return;

      activeKeys.add(chartKey);
      const graph = this._graphHistory[sourceKey];
      if (!graph?.points?.length) return;

      const values = graph.points;
      const labels = values.map((_, index) => index);
      const palette = this._getChartPalette(colorClass);
      const lastIndex = values.length - 1;
      const isGridSplit = centered && colorClass.includes('grid-centered-chart');

      let yMin: number | undefined;
      let yMax: number | undefined;
      if (centered) {
        const maxAbs = Math.max(...values.map((value) => Math.abs(value)), 100);
        yMin = -maxAbs * 1.05;
        yMax = maxAbs * 1.05;
      } else {
        const rawMin = Math.min(...values);
        const rawMax = Math.max(...values);
        yMin = forceZeroMin ? 0 : rawMin;
        yMax = Math.max(rawMax, (yMin ?? 0) + 100);
      }

      const existing = this._charts.get(chartKey);
      const positiveGrid = values.map((value) => (value >= 0 ? value : null));
      const negativeGrid = values.map((value) => (value <= 0 ? value : null));

      if (existing && existing.canvas === canvas) {
        if (this._chartGraphs.get(chartKey) === graph) return;
        this._chartGraphs.set(chartKey, graph);
        existing.data.labels = labels;
        if (isGridSplit && existing.data.datasets.length === 2) {
          const positiveDataset = existing.data.datasets[0] as any;
          const negativeDataset = existing.data.datasets[1] as any;
          positiveDataset.data = positiveGrid;
          negativeDataset.data = negativeGrid;
        } else {
          const dataset = existing.data.datasets[0] as any;
          dataset.data = values;
          dataset.borderColor = palette.line;
          dataset.backgroundColor = centered ? 'rgba(0,0,0,0)' : palette.fill;
        }
        (existing.options.plugins as any).zeroLine = { enabled: centered };
        existing.options.scales = {
          x: { display: false, grid: { display: false }, border: { display: false } },
          y: { display: false, grid: { display: false }, border: { display: false }, min: yMin, max: yMax },
        };
        existing.update('none');
        return;
      }

      if (existing) {
        existing.destroy();
      }

      const context = canvas.getContext('2d');
      if (!context) return;

      const chart = new Chart(context, {
        type: 'line',
        data: {
          labels,
          datasets: isGridSplit
            ? [
                {
                  data: positiveGrid,
                  borderColor: '#b49cff',
                  backgroundColor: 'rgba(180, 156, 255, 0.20)',
                  fill: { target: 'origin' },
                  tension: 0.45,
                  cubicInterpolationMode: 'monotone',
                  borderWidth: 1.7,
                  pointRadius: (ctx) => (ctx.dataIndex === lastIndex && positiveGrid[lastIndex] !== null ? 1.8 : 0),
                  pointHoverRadius: 0,
                  pointBackgroundColor: '#b49cff',
                  pointBorderColor: 'rgba(0, 0, 0, 0.35)',
                  pointBorderWidth: 0.6,
                  spanGaps: false,
                },
                {
                  data: negativeGrid,
                  borderColor: '#7cb5ff',
                  backgroundColor: 'rgba(124, 181, 255, 0.20)',
                  fill: { target: 'origin' },
                  tension: 0.45,
                  cubicInterpolationMode: 'monotone',
                  borderWidth: 1.7,
                  pointRadius: (ctx) => (ctx.dataIndex === lastIndex && negativeGrid[lastIndex] !== null ? 1.8 : 0),
                  pointHoverRadius: 0,
                  pointBackgroundColor: '#7cb5ff',
                  pointBorderColor: 'rgba(0, 0, 0, 0.35)',
                  pointBorderWidth: 0.6,
                  spanGaps: false,
                },
              ]
            : [
                {
                  data: values,
                  borderColor: palette.line,
                  backgroundColor: centered ? 'rgba(0,0,0,0)' : palette.fill,
                  fill: !centered,
                  tension: 0.45,
                  cubicInterpolationMode: 'monotone',
                  borderWidth: 1.7,
                  pointRadius: (ctx) => (ctx.dataIndex === lastIndex ? 1.8 : 0),
                  pointHoverRadius: 0,
                  pointBackgroundColor: palette.line,
                  pointBorderColor: 'rgba(0, 0, 0, 0.35)',
                  pointBorderWidth: 0.6,
                },
              ],
        },
        options: {
          animation: false,
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
            zeroLine: { enabled: centered },
          },
          scales: {
            x: { display: false, grid: { display: false }, border: { display: false } },
            y: { display: false, grid: { display: false }, border: { display: false }, min: yMin, max: yMax },
          },
          elements: {
            line: { capBezierPoints: true },
          },
          layout: {
            padding: { top: 2, right: 1, bottom: 2, left: 0 },
          },
        },
      });

      this._charts.set(chartKey, chart);
      this._chartGraphs.set(chartKey, graph);
    });

    for (const [key, chart] of this._charts.entries()) {
      if (!activeKeys.has(key)) {
        chart.destroy();
        this._charts.delete(key);
        this._chartGraphs.delete(key);
      }
    }
  }

  private async _ensureGraphHistory(source: GraphSource): Promise<void> {
    const key = this._getGraphCacheKey(source);
    if (this._isGraphFresh(source) || this._graphFetchInFlight.has(key) || !this.hass) {
      return;
    }

    this._graphFetchInFlight.add(key);

    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - GRAPH_WINDOW_MS);
    const entities = [source.entityId];
    if (source.secondaryEntityId) entities.push(source.secondaryEntityId);

    try {
      const history = await this.hass.callApi<HistoryState[][]>(
        'GET',
        `history/period/${startTime.toISOString()}?filter_entity_id=${encodeURIComponent(entities.join(','))}&end_time=${endTime.toISOString()}&minimal_response&no_attributes`
      );

      const parseSeries = (entityId: string) => {
        const series = (history || []).find((s) => (s?.[0] as any)?.entity_id === entityId) || history?.[0] || [];
        const unit = this.hass.states?.[entityId]?.attributes?.unit_of_measurement;
        return series
          .map((entry) => ({
            time: this._entryTime(entry),
            value: this._convertPowerToWatts(parseFloat(String((entry as any).state ?? (entry as any).s)), unit),
          }))
          .filter((sample) => Number.isFinite(sample.value) && Number.isFinite(sample.time));
      };

      const targetCount = Math.max(48, Math.min(96, Math.round((this._width || 360) / 5)));
      let resampled: number[] = [];

      if (source.secondaryEntityId) {
        const primarySamples = parseSeries(source.entityId);
        const secondarySamples = parseSeries(source.secondaryEntityId);
        const pGrid = this._resamplePoints(primarySamples, startTime.getTime(), endTime.getTime(), targetCount);
        const sGrid = this._resamplePoints(secondarySamples, startTime.getTime(), endTime.getTime(), targetCount);
        const len = Math.max(pGrid.length, sGrid.length);
        for (let i = 0; i < len; i++) {
          resampled.push((pGrid[i] ?? 0) - (sGrid[i] ?? 0));
        }
      } else {
        const samples = parseSeries(source.entityId);
        resampled = this._resamplePoints(samples, startTime.getTime(), endTime.getTime(), targetCount);
      }

      const transformed = resampled
        .map((v) => (source.invert ? -v : v))
        .map((v) => (source.absolute ? Math.abs(v) : v));

      const rawMin = transformed.length ? Math.min(...transformed) : 0;
      const rawMax = transformed.length ? Math.max(...transformed) : 0;
      const points = this._smoothSeries(transformed, 3);

      this._graphHistory[key] = {
        points,
        rawMin,
        rawMax,
        fetchedAt: Date.now(),
      };
    } catch (err) {
      console.error('EnergyFlow: Graph history fetch failed', source, err);
    } finally {
      this._graphFetchInFlight.delete(key);
      this.requestUpdate();
    }
  }

  private _renderPowerChart(source?: GraphSource, colorClass = 'solar-chart') {
    if (!source) return html``;

    const key = this._getGraphCacheKey(source);
    const graph = this._graphHistory[key];

    if (!graph || !this._isGraphFresh(source)) {
      void this._ensureGraphHistory(source);
    }

    const values = graph?.points || [];
    if (!values.length) {
      return html`<div class="stat-chart-empty">24h …</div>`;
    }

    const chartKey = `${key}::${colorClass}`;
    const maxVal = graph ? graph.rawMax : Math.max(...values);
    const minVal = graph ? graph.rawMin : Math.min(...values);

    const leftScaleLabel = source.centered
      ? (minVal < -10 ? `↑ ${this._formatPower(Math.abs(minVal))}` : '0 W')
      : `${this._formatPower(Math.max(0, minVal))}`;
    const rightScaleLabel = source.centered
      ? (maxVal > 10 ? `↓ ${this._formatPower(maxVal)}` : '0 W')
      : `↑ ${this._formatPower(maxVal)}`;

    return html`
      <div class="stat-chart-wrap ${colorClass}">
        <div class="stat-chart">
          <canvas
            class="stat-chart-canvas"
            data-chart-key="${chartKey}"
            data-source-key="${key}"
            data-color-class="${colorClass}"
            data-centered="${source.centered ? '1' : '0'}"
            data-zero-min="${source.zeroMin ? '1' : '0'}"
            aria-hidden="true"
          ></canvas>
        </div>
        <div class="chart-scale">
          <span>${leftScaleLabel}</span>
          <span>${rightScaleLabel}</span>
        </div>
      </div>
    `;
  }

  // --- INTERACTION ---

  private _openEntityMoreInfo(entityId?: string, event?: Event): void {
    event?.stopPropagation();
    if (!entityId) return;

    this.dispatchEvent(new CustomEvent('hass-more-info', {
      bubbles: true,
      composed: true,
      detail: { entityId }
    }));
  }

  private _handleEntityKeyDown(event: KeyboardEvent, entityId?: string): void {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this._openEntityMoreInfo(entityId, event);
  }

  private _getGridDetailEntity(grid: number): string | undefined {
    if (this.config.grid_entity) {
      return this.config.grid_entity;
    }
    if (grid > 10 && this.config.grid_import_entity) {
      return this.config.grid_import_entity;
    }
    if (grid < -10 && this.config.grid_export_entity) {
      return this.config.grid_export_entity;
    }
    return this.config.grid_import_entity || this.config.grid_export_entity;
  }

  private _getBatteryDetailEntity(): string | undefined {
    return this.config.battery_entity || this.config.battery_soc_entity;
  }

  // --- FLOW & SURFACE LOGIC ---

  private _clamp(value: number, min = 0, max = 1): number {
    return Math.min(max, Math.max(min, value));
  }

  private _getLogarithmicPowerRatio(power: number, maxPower = 8000, pivotPower = 200): number {
    const absolutePower = Math.abs(power);
    if (absolutePower <= 0 || maxPower <= 0 || pivotPower <= 0) return 0;

    const clampedPower = Math.min(absolutePower, maxPower);
    const numerator = Math.log1p(clampedPower / pivotPower);
    const denominator = Math.log1p(maxPower / pivotPower);
    return denominator > 0 ? this._clamp(numerator / denominator) : 0;
  }

  private _getFlowMode(solar: number, home: number, grid: number, battery: number): FlowMode {
    const threshold = Math.max(80, solar * 0.05);
    const deficit = home > solar + threshold;
    const surplus = solar > home + threshold;

    if (deficit) {
      const gridImport = Math.max(grid, 0);
      const batteryDischarge = Math.max(battery, 0);
      return gridImport >= batteryDischarge ? 'deficit_grid' : 'deficit_battery';
    }

    if (surplus) {
      const batteryCharge = Math.max(-battery, 0);
      const gridExport = Math.max(-grid, 0);
      return batteryCharge >= gridExport ? 'surplus_battery' : 'surplus_grid';
    }

    if (grid > 100) return 'deficit_grid';
    if (battery > 100) return 'deficit_battery';
    if (battery < -100) return 'surplus_battery';
    if (grid < -100) return 'surplus_grid';

    return 'balanced';
  }

  private _getFlowStatusText(mode: FlowMode, solar: number, home: number, grid: number, battery: number): { title: string; sub: string } {
    const selfRatio = home > 10 ? Math.min(100, Math.round((Math.max(0, home - Math.max(0, grid)) / home) * 100)) : 100;
    switch (mode) {
      case 'deficit_grid':
        return {
          title: 'Netzbezug',
          sub: solar > 20 ? `${selfRatio}% Eigenstrom` : `${this._formatPower(Math.max(0, grid))} vom Netz`,
        };
      case 'deficit_battery':
        return {
          title: 'Batteriebetrieb',
          sub: `${this._formatPower(Math.max(0, battery))} aus Speicher`,
        };
      case 'surplus_battery':
        return {
          title: 'Speicher lädt',
          sub: `${this._formatPower(Math.abs(Math.min(0, battery)))} in Batterie`,
        };
      case 'surplus_grid':
        return {
          title: 'Einspeisung',
          sub: `${this._formatPower(Math.abs(Math.min(0, grid)))} ins Netz`,
        };
      case 'balanced':
      default:
        return {
          title: 'Autark',
          sub: solar > 20 ? '100% Direktverbrauch' : 'Ruhezustand',
        };
    }
  }

  private _renderSurface(mode: FlowMode, solar: number, grid: number, battery: number) {
    const baseColor = SURFACE_COLORS[mode];
    if (this.config.lite) {
      return html`<div class="bg-layer" style="background-color: ${baseColor};"></div>`;
    }
    const solarIntensity = solar > 15 ? (0.25 + 0.75 * this._getLogarithmicPowerRatio(solar, 8000, 150)).toFixed(2) : '0';
    const gridImportIntensity = grid > 50 ? (0.20 + 0.75 * this._getLogarithmicPowerRatio(grid, 6000, 250)).toFixed(2) : '0';
    const gridExportIntensity = grid < -50 ? (0.20 + 0.75 * this._getLogarithmicPowerRatio(-grid, 6000, 250)).toFixed(2) : '0';
    const battChargeIntensity = battery < -50 ? (0.25 + 0.70 * this._getLogarithmicPowerRatio(-battery, 5000, 200)).toFixed(2) : '0';
    const battDischargeIntensity = battery > 50 ? (0.25 + 0.70 * this._getLogarithmicPowerRatio(battery, 5000, 200)).toFixed(2) : '0';

    return html`
      <div class="bg-layer" style="background-color: ${baseColor};">
        <div class="glow glow-solar" style="background-color: #d99b16; opacity: ${solarIntensity};"></div>
        <div class="glow glow-grid-import" style="background-color: #6b4cd4; opacity: ${gridImportIntensity};"></div>
        <div class="glow glow-grid-export" style="background-color: #2678d4; opacity: ${gridExportIntensity};"></div>
        <div class="glow glow-batt-charge" style="background-color: #1ca39c; opacity: ${battChargeIntensity};"></div>
        <div class="glow glow-batt-discharge" style="background-color: #d46b1e; opacity: ${battDischargeIntensity};"></div>
      </div>
    `;
  }

  private _renderValueBig(watts: number, extraClass = '') {
    const { num, unit } = this._formatPowerParts(watts);
    return html`
      <div class="power-big ${extraClass}">
        ${num}<span class="unit">${unit}</span>
      </div>
    `;
  }

  render() {
    if (!this.config) return html``;

    const _hass = this.hass;
    const solar = _hass ? Math.max(0, this._getPowerInWatts(this.config.solar_entity)) : 0;

    // Grid Logic: Combined or Split
    let grid = 0;
    if (this.config.grid_entity) {
      grid = _hass ? this._getPowerInWatts(this.config.grid_entity) : 0;
      if (this.config.inverted_grid) grid = -grid;
    } else {
      const imp = this._getPowerInWatts(this.config.grid_import_entity);
      const exp = this._getPowerInWatts(this.config.grid_export_entity);
      grid = imp - exp;
    }

    let battery = this._getPowerInWatts(this.config.battery_entity);
    if (this.config.inverted_battery) battery = -battery; // Standard: + = Discharging, - = Charging
    const soc = this._clamp(this._getState(this.config.battery_soc_entity), 0, 100);

    const autarky = this.config.autarky_entity ? this._numericState(this.config.autarky_entity) : undefined;
    const selfCons = this.config.self_consumption_entity ? this._numericState(this.config.self_consumption_entity) : undefined;

    let home = 0;
    if (this.config.home_entity) {
      home = Math.abs(this._getPowerInWatts(this.config.home_entity));
    } else {
      home = Math.max(0, solar + grid + battery);
    }

    // Coverage shares for the Home consumption bar
    const fromGrid = Math.max(0, grid);
    const fromBattery = Math.max(0, battery);
    const fromSolar = Math.max(0, Math.min(solar, Math.max(0, home - fromGrid - fromBattery)));
    const totalSupply = Math.max(1, fromSolar + fromBattery + fromGrid);
    const solarSharePct = home > 5 ? Math.round((fromSolar / totalSupply) * 100) : 0;
    const batterySharePct = home > 5 ? Math.round((fromBattery / totalSupply) * 100) : 0;
    const gridSharePct = home > 5 ? Math.max(0, 100 - solarSharePct - batterySharePct) : 0;
    const computedSelfSufficiency = home > 5 ? Math.min(100, solarSharePct + batterySharePct) : (solar > 5 ? 100 : 0);

    const hasBattery = Boolean(
      (this.config.battery_entity && this.config.battery_entity !== '') ||
      (this.config.battery_soc_entity && this.config.battery_soc_entity !== '')
    );
    const isCharging = battery < -15;
    const isDischarging = battery > 15;

    const flowMode = this._getFlowMode(solar, home, grid, battery);
    const flowDotColor = MODE_DOT_COLORS[flowMode];
    const flowStatus = this._getFlowStatusText(flowMode, solar, home, grid, battery);

    const solarStateObj = this.config.solar_entity ? this.hass?.states?.[this.config.solar_entity] : undefined;
    const solarEnergy = this._getSolarEnergyNumbers(solarStateObj);
    const solarProgressPct = (solarEnergy.today !== undefined && solarEnergy.expected && solarEnergy.expected > 0.05)
      ? this._clamp((solarEnergy.today / solarEnergy.expected) * 100, 0, 100)
      : undefined;

    const solarChartSource: GraphSource | undefined = this.config.solar_entity
      ? { entityId: this.config.solar_entity, zeroMin: true }
      : undefined;
    const gridChartSource: GraphSource | undefined = this.config.grid_entity
      ? { entityId: this.config.grid_entity, centered: true, invert: Boolean(this.config.inverted_grid) }
      : (this.config.grid_import_entity && this.config.grid_export_entity)
        ? { entityId: this.config.grid_import_entity, secondaryEntityId: this.config.grid_export_entity, centered: true }
        : undefined;
    const homeChartSource: GraphSource | undefined = this.config.home_entity
      ? { entityId: this.config.home_entity, absolute: true, zeroMin: true }
      : undefined;

    const solarDetailEntity = this.config.solar_entity;
    const homeDetailEntity = this.config.home_entity;
    const gridDetailEntity = this._getGridDetailEntity(grid);
    const batteryDetailEntity = this._getBatteryDetailEntity();

    // Battery capacity & remaining runtime / charge time estimate
    const capacityKwh = this._resolveBatteryCapacityKwh();
    const storedKwh = capacityKwh !== undefined ? (soc / 100) * capacityKwh : undefined;
    let batteryTimeHint = '';
    if (capacityKwh !== undefined && Math.abs(battery) >= 40) {
      if (isCharging && soc < 99.5) {
        const remainingToFullKwh = ((100 - soc) / 100) * capacityKwh;
        batteryTimeHint = this._formatDuration(remainingToFullKwh / (Math.abs(battery) / 1000));
      } else if (isDischarging && soc > 4) {
        const usableKwh = (Math.max(0, soc - 4) / 100) * capacityKwh;
        batteryTimeHint = this._formatDuration(usableKwh / (Math.abs(battery) / 1000));
      }
    }

    const layoutMode = this._layoutMode(this._width, this._height);
    const isTiny = layoutMode === 'tiny';
    const isSmall = layoutMode === 'small';

    // Battery Icon Logic
    let iconBattName = "mdi:battery";
    const socRound = Math.round(soc / 10) * 10;
    if (socRound <= 0) iconBattName = "mdi:battery-outline";
    else if (socRound >= 100) iconBattName = "mdi:battery";
    else iconBattName = `mdi:battery-${socRound}`;

    if (isCharging) iconBattName = "mdi:battery-arrow-up";
    else if (isDischarging) iconBattName = "mdi:battery-arrow-down";

    const battColor = soc < 15 ? '#ff8a7a' : isCharging ? '#5be3d8' : isDischarging ? '#ffb765' : '#8ec5ff';

    const gridIsExport = grid < -10;
    const gridIsImport = grid > 10;
    const gridDotColor = gridIsExport ? '#7cb5ff' : gridIsImport ? '#b49cff' : 'rgba(255, 255, 255, 0.5)';

    return html`
      <ha-card class="${layoutMode}">
        ${this._renderSurface(flowMode, solar, grid, battery)}

        <div class="container">
          ${!isTiny ? html`
            <div class="header">
              <div class="header-left">
                <div class="title">${this.config.title || 'Energiefluss'}</div>
              </div>
              <div class="header-right">
                ${autarky !== undefined ? html`
                  <div class="metric-pill" @click=${(ev: Event) => this._openEntityMoreInfo(this.config.autarky_entity, ev)}>
                    <span class="pill-label">AUT</span>
                    <span class="pill-val">${Math.round(autarky)}%</span>
                  </div>
                ` : ''}
                ${selfCons !== undefined ? html`
                  <div class="metric-pill" @click=${(ev: Event) => this._openEntityMoreInfo(this.config.self_consumption_entity, ev)}>
                    <span class="pill-label">EIG</span>
                    <span class="pill-val">${Math.round(selfCons)}%</span>
                  </div>
                ` : ''}
                ${isSmall && hasBattery ? html`
                  <div class="metric-pill" @click=${(ev: Event) => this._openEntityMoreInfo(batteryDetailEntity, ev)}>
                    <ha-icon icon="${iconBattName}" style="--mdc-icon-size: 14px; color: ${battColor};"></ha-icon>
                    <span class="pill-val">${Math.round(soc)}%</span>
                  </div>
                ` : ''}
                <div class="flow-status">
                  <span class="dot" style="background: ${flowDotColor};"></span>
                  <span class="flow-status-title">${flowStatus.title}</span>
                  ${!isSmall && flowStatus.sub ? html`<span class="flow-status-sub">· ${flowStatus.sub}</span>` : ''}
                </div>
              </div>
            </div>
          ` : ''}

          <!-- 3-Column Readings + 24h Sparklines -->
          <div class="columns">
            <!-- COLUMN 1: SOLAR -->
            <div
              class="col col-solar ${solarDetailEntity ? 'interactive' : ''}"
              role="${solarDetailEntity ? 'button' : 'region'}"
              tabindex="${solarDetailEntity ? '0' : '-1'}"
              aria-label="Solar"
              @click=${(ev: Event) => this._openEntityMoreInfo(solarDetailEntity, ev)}
              @keydown=${(ev: KeyboardEvent) => this._handleEntityKeyDown(ev, solarDetailEntity)}
            >
              <div class="col-head">
                <ha-icon icon="mdi:solar-power-variant" class="col-icon solar-tone ${solar > 15 ? 'active-pulse' : ''}"></ha-icon>
                <span class="col-label">Solar</span>
                ${solarProgressPct !== undefined && !isTiny ? html`<span class="col-aux">${Math.round(solarProgressPct)}%</span>` : ''}
              </div>

              <div class="col-reading">
                ${this._renderValueBig(solar)}
              </div>

              ${!isTiny ? html`
                <div class="mini-bar-row" title="${solarEnergy.today !== undefined && solarEnergy.expected !== undefined ? `Heute: ${this._formatEnergy(solarEnergy.today)} von Prognose ${this._formatEnergy(solarEnergy.expected)}` : ''}">
                  <div class="mini-bar">
                    <div class="mini-bar-fill solar-fill" style="width: ${solarProgressPct ?? (solar > 15 ? 100 : 0)}%;"></div>
                  </div>
                </div>
                <div class="col-meta">
                  ${solarEnergy.today !== undefined || solarEnergy.expected !== undefined ? html`
                    <div class="meta-pair">
                      <span class="meta-key">Heute</span>
                      <span class="meta-val">${solarEnergy.today !== undefined ? this._formatEnergy(solarEnergy.today, false) : '--'}${solarEnergy.expected !== undefined ? ` / ${this._formatEnergy(solarEnergy.expected)}` : ' kWh'}</span>
                    </div>
                  ` : html`
                    <div class="meta-pair">
                      <span class="meta-key">Status</span>
                      <span class="meta-val">${solar > 15 ? 'Produziert' : '0 W'}</span>
                    </div>
                  `}
                </div>
              ` : ''}

              ${!isTiny && !isSmall ? this._renderPowerChart(solarChartSource, 'solar-chart') : ''}
            </div>

            <div class="col-sep"></div>

            <!-- COLUMN 2: HOME -->
            <div
              class="col col-home ${homeDetailEntity ? 'interactive' : ''}"
              role="${homeDetailEntity ? 'button' : 'region'}"
              tabindex="${homeDetailEntity ? '0' : '-1'}"
              aria-label="Hausverbrauch"
              @click=${(ev: Event) => this._openEntityMoreInfo(homeDetailEntity, ev)}
              @keydown=${(ev: KeyboardEvent) => this._handleEntityKeyDown(ev, homeDetailEntity)}
            >
              <div class="col-head">
                <ha-icon icon="mdi:home-lightning-bolt-outline" class="col-icon home-tone"></ha-icon>
                <span class="col-label">Haus</span>
                ${!isTiny ? html`<span class="col-aux">${computedSelfSufficiency}% autark</span>` : ''}
              </div>

              <div class="col-reading">
                ${this._renderValueBig(home, 'home-big')}
              </div>

              ${!isTiny ? html`
                <div class="mini-bar-row" title="Deckung: ${solarSharePct}% Solar · ${batterySharePct}% Batterie · ${gridSharePct}% Netz">
                  <div class="mini-bar split-bar">
                    ${solarSharePct > 0 ? html`<div class="split-seg seg-solar" style="width: ${solarSharePct}%;"></div>` : ''}
                    ${batterySharePct > 0 ? html`<div class="split-seg seg-batt" style="width: ${batterySharePct}%;"></div>` : ''}
                    ${gridSharePct > 0 ? html`<div class="split-seg seg-grid" style="width: ${gridSharePct}%;"></div>` : ''}
                  </div>
                </div>
                <div class="col-meta">
                  <div class="meta-pair">
                    <span class="meta-key">Quelle</span>
                    <span class="meta-val">
                      ${computedSelfSufficiency >= 99
                        ? '100% Eigenstrom'
                        : computedSelfSufficiency > 0
                          ? `${computedSelfSufficiency}% Eigen · ${gridSharePct}% Netz`
                          : '100% Netzstrom'}
                    </span>
                  </div>
                </div>
              ` : ''}

              ${!isTiny && !isSmall ? this._renderPowerChart(homeChartSource, 'home-chart') : ''}
            </div>

            <div class="col-sep"></div>

            <!-- COLUMN 3: GRID -->
            <div
              class="col col-grid ${gridDetailEntity ? 'interactive' : ''}"
              role="${gridDetailEntity ? 'button' : 'region'}"
              tabindex="${gridDetailEntity ? '0' : '-1'}"
              aria-label="Netz"
              @click=${(ev: Event) => this._openEntityMoreInfo(gridDetailEntity, ev)}
              @keydown=${(ev: KeyboardEvent) => this._handleEntityKeyDown(ev, gridDetailEntity)}
            >
              <div class="col-head">
                <ha-icon icon="mdi:transmission-tower" class="col-icon ${gridIsExport ? 'export-tone' : gridIsImport ? 'import-tone' : ''}"></ha-icon>
                <span class="col-label">${gridIsExport ? 'Einspeisung' : 'Netz'}</span>
                ${!isTiny ? html`<span class="dot mini-dot" style="margin-left: auto; background: ${gridDotColor};"></span>` : ''}
              </div>

              <div class="col-reading">
                ${this._renderValueBig(Math.abs(grid))}
              </div>

              ${!isTiny ? html`
                <div class="mini-bar-row">
                  <div class="mini-bar">
                    <div
                      class="mini-bar-fill ${gridIsExport ? 'export-fill' : 'import-fill'}"
                      style="width: ${Math.round(this._getLogarithmicPowerRatio(grid, 8000, 150) * 100)}%;"
                    ></div>
                  </div>
                </div>
                <div class="col-meta">
                  <div class="meta-pair">
                    <span class="meta-key">Richtung</span>
                    <span class="meta-val">${gridIsExport ? '↑ Einspeisung' : gridIsImport ? '↓ Bezug' : 'Ausgeglichen'}</span>
                  </div>
                </div>
              ` : ''}

              ${!isTiny && !isSmall ? this._renderPowerChart(gridChartSource, 'grid-centered-chart') : ''}
            </div>
          </div>

          <!-- BATTERY FOOTER CHIP (Large Mode) -->
          ${hasBattery && !isTiny && !isSmall ? html`
            <div
              class="battery-chip ${batteryDetailEntity ? 'interactive' : ''}"
              role="${batteryDetailEntity ? 'button' : 'group'}"
              tabindex="${batteryDetailEntity ? '0' : '-1'}"
              aria-label="Batteriespeicher"
              @click=${(ev: Event) => this._openEntityMoreInfo(batteryDetailEntity, ev)}
              @keydown=${(ev: KeyboardEvent) => this._handleEntityKeyDown(ev, batteryDetailEntity)}
            >
              <div class="batt-left">
                <ha-icon icon="${iconBattName}" class="batt-icon ${isCharging || isDischarging ? 'active-pulse' : ''}" style="color: ${battColor};"></ha-icon>
                <div class="batt-soc-group">
                  <div class="batt-soc">${soc < 10 ? soc.toFixed(1) : Math.round(soc)}<span class="batt-unit">%</span></div>
                  ${storedKwh !== undefined && capacityKwh !== undefined ? html`
                    <div class="batt-cap">${storedKwh.toFixed(1)} / ${capacityKwh.toFixed(1)} kWh</div>
                  ` : ''}
                </div>
              </div>

              <div class="divider"></div>

              <div class="batt-middle">
                <div class="batt-bar-head">
                  <span class="batt-state-label">
                    <span class="dot mini-dot" style="background: ${battColor};"></span>
                    ${isCharging ? 'Lädt' : isDischarging ? 'Entlädt' : soc < 10 ? 'Leer (Standby)' : 'Standby'}
                  </span>
                  ${batteryTimeHint ? html`<span class="batt-eta">${batteryTimeHint}</span>` : ''}
                </div>
                <div class="batt-bar-track">
                  <div
                    class="batt-bar-fill"
                    style="width: ${Math.max(2, soc)}%; background: ${soc < 15
                      ? 'linear-gradient(90deg, #ff5b4f 0%, #ff8a7a 100%)'
                      : isCharging
                        ? 'linear-gradient(90deg, #2bc4b8 0%, #6ef0e5 100%)'
                        : 'linear-gradient(90deg, #4f95ff 0%, #8fbfff 100%)'};"
                  ></div>
                </div>
              </div>

              <div class="divider"></div>

              <div class="batt-right">
                <div class="batt-power-label">${isCharging ? 'Ladeleistung' : isDischarging ? 'Entnahme' : 'Leistung'}</div>
                <div class="batt-power-val">${Math.abs(battery) > 10 ? this._formatPower(battery) : '0 W'}</div>
              </div>
            </div>
          ` : ''}
        </div>
      </ha-card>
    `;
  }

  static get styles() {
    return [css`
      :host {
        display: block;
        height: 100%;
        isolation: isolate;
      }
      ha-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        color: white;
        container-type: inline-size;
      }

      /* Surface & multi-layer glow masks (aligned with SimpleClimateCard) */
      .bg-layer {
        position: absolute;
        inset: 0;
        z-index: 0;
        transition: background-color 1s ease;
      }
      .bg-layer::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.18));
      }
      .glow {
        position: absolute;
        inset: 0;
        opacity: 0;
        transition: opacity 1s ease, background-color 1s ease;
      }
      .glow-solar {
        -webkit-mask-image: radial-gradient(65% 60% at 14% 0%, #000 15%, transparent 100%);
        mask-image: radial-gradient(65% 60% at 14% 0%, #000 15%, transparent 100%);
      }
      .glow-grid-import {
        -webkit-mask-image: radial-gradient(65% 65% at 92% 18%, #000 15%, transparent 100%);
        mask-image: radial-gradient(65% 65% at 92% 18%, #000 15%, transparent 100%);
      }
      .glow-grid-export {
        -webkit-mask-image: radial-gradient(65% 65% at 92% 0%, #000 15%, transparent 100%);
        mask-image: radial-gradient(65% 65% at 92% 0%, #000 15%, transparent 100%);
      }
      .glow-batt-charge,
      .glow-batt-discharge {
        -webkit-mask-image: radial-gradient(70% 55% at 50% 100%, #000 15%, transparent 100%);
        mask-image: radial-gradient(70% 55% at 50% 100%, #000 15%, transparent 100%);
      }

      .container {
        position: relative;
        z-index: 1;
        padding: clamp(12px, 3.6cqi, 20px);
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: clamp(6px, 1.8cqi, 12px);
        min-height: 0;
        overflow: hidden;
      }

      /* Header */
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        flex: 0 0 auto;
        min-width: 0;
      }
      .header-left {
        min-width: 0;
        flex: 0 1 auto;
      }
      .title {
        font-size: clamp(0.8rem, 3.2cqi, 1.1rem);
        font-weight: 500;
        opacity: 0.92;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        margin-left: auto;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.24);
        backdrop-filter: blur(4px);
        font-size: clamp(0.6rem, 2cqi, 0.76rem);
        cursor: pointer;
        white-space: nowrap;
      }
      .pill-label {
        opacity: 0.68;
        font-weight: 500;
        letter-spacing: 0.03em;
      }
      .pill-val {
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .flow-status {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        font-size: clamp(0.66rem, 2.3cqi, 0.9rem);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
        white-space: nowrap;
      }
      .flow-status-title {
        font-weight: 500;
      }
      .flow-status-sub {
        opacity: 0.8;
        font-weight: 300;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dot {
        flex: 0 0 auto;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
      }
      .dot.mini-dot {
        width: 7px;
        height: 7px;
      }

      /* 3-Column Grid with vertical fade-out rules */
      .columns {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr) 1px minmax(0, 1fr);
        column-gap: clamp(8px, 2.2cqi, 14px);
        align-items: stretch;
        flex: 1 1 auto;
        min-height: 0;
      }
      .col-sep {
        width: 1px;
        align-self: stretch;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.24) 25%,
          rgba(255, 255, 255, 0.24) 78%,
          rgba(255, 255, 255, 0.03)
        );
      }
      .col {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-width: 0;
        min-height: 0;
      }
      .col.interactive {
        cursor: pointer;
        border-radius: 8px;
      }
      .col.interactive:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.8);
        outline-offset: 2px;
      }

      .col-head {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .col-icon {
        --mdc-icon-size: clamp(15px, 3cqi, 19px);
        width: clamp(15px, 3cqi, 19px);
        height: clamp(15px, 3cqi, 19px);
        flex: 0 0 auto;
        opacity: 0.9;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
      }
      .col-icon.solar-tone { color: #ffd56b; }
      .col-icon.home-tone  { color: #8fe3b0; }
      .col-icon.import-tone { color: #c4b0ff; }
      .col-icon.export-tone { color: #8cc8ff; }

      .col-label {
        font-size: clamp(0.56rem, 1.9cqi, 0.72rem);
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        opacity: 0.78;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .col-aux {
        margin-left: auto;
        font-size: clamp(0.54rem, 1.7cqi, 0.68rem);
        font-weight: 500;
        opacity: 0.78;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      /* Big Typographic Power Reading */
      .col-reading {
        margin-top: clamp(1px, 0.5cqi, 4px);
        min-width: 0;
      }
      .power-big {
        font-size: clamp(1.35rem, 5.6cqi, 2.35rem);
        font-weight: 200;
        line-height: 1.02;
        letter-spacing: -0.5px;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
      }
      .power-big .unit {
        font-size: clamp(0.7rem, 2.5cqi, 1.1rem);
        font-weight: 300;
        opacity: 0.78;
        margin-left: 3px;
        vertical-align: baseline;
      }

      /* Mini Progress / Source Split Bars */
      .mini-bar-row {
        margin-top: clamp(3px, 0.8cqi, 6px);
      }
      .mini-bar {
        position: relative;
        width: 100%;
        height: 4px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.16);
        overflow: hidden;
        display: flex;
      }
      .mini-bar-fill {
        height: 100%;
        border-radius: 2px;
        transition: width 0.5s ease;
      }
      .solar-fill  { background: #ffd56b; }
      .import-fill { background: #b49cff; }
      .export-fill { background: #7cb5ff; }
      .split-seg {
        height: 100%;
        transition: width 0.5s ease;
      }
      .seg-solar { background: #ffd56b; }
      .seg-batt  { background: #5be3d8; }
      .seg-grid  { background: #b49cff; }

      .col-meta {
        margin-top: clamp(2px, 0.6cqi, 5px);
        min-width: 0;
      }
      .meta-pair {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 6px;
        font-size: clamp(0.55rem, 1.75cqi, 0.72rem);
        line-height: 1.15;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      }
      .meta-key {
        text-transform: uppercase;
        letter-spacing: 0.03em;
        opacity: 0.65;
        flex: 0 0 auto;
      }
      .meta-val {
        font-weight: 400;
        opacity: 0.92;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
      }

      /* 24h Sparkline Tile inside each column */
      .stat-chart-wrap {
        margin-top: clamp(4px, 1cqi, 8px);
        background: rgba(0, 0, 0, 0.24);
        border-radius: 10px;
        padding: 5px 8px 4px;
        backdrop-filter: blur(4px);
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      .stat-chart {
        width: 100%;
        height: clamp(24px, 5.5cqi, 34px);
        position: relative;
      }
      .stat-chart-canvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .chart-scale {
        display: flex;
        justify-content: space-between;
        font-size: clamp(0.5rem, 1.55cqi, 0.65rem);
        font-weight: 500;
        opacity: 0.72;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }
      .chart-scale span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .stat-chart-empty {
        margin-top: 6px;
        height: 36px;
        border-radius: 10px;
        background: rgba(0, 0, 0, 0.18);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.65rem;
        opacity: 0.6;
      }

      /* Battery Control Chip (matches SimpleClimateCard .targets style) */
      .battery-chip {
        display: flex;
        align-items: center;
        gap: clamp(8px, 2cqi, 14px);
        background: rgba(0, 0, 0, 0.26);
        border-radius: 16px;
        padding: 7px clamp(10px, 2.8cqi, 14px);
        backdrop-filter: blur(4px);
        flex: 0 0 auto;
        min-width: 0;
      }
      .battery-chip.interactive {
        cursor: pointer;
      }
      .batt-left {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 0 0 auto;
      }
      .batt-icon {
        --mdc-icon-size: clamp(18px, 3.4cqi, 22px);
        width: clamp(18px, 3.4cqi, 22px);
        height: clamp(18px, 3.4cqi, 22px);
        flex: 0 0 auto;
      }
      .batt-soc-group {
        display: flex;
        flex-direction: column;
        line-height: 1.1;
      }
      .batt-soc {
        font-size: clamp(0.85rem, 2.8cqi, 1.1rem);
        font-weight: 400;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .batt-unit {
        font-size: 0.75em;
        opacity: 0.8;
        margin-left: 1px;
      }
      .batt-cap {
        font-size: clamp(0.52rem, 1.6cqi, 0.66rem);
        opacity: 0.68;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      .divider {
        width: 1px;
        height: 26px;
        flex: 0 0 auto;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.04),
          rgba(255, 255, 255, 0.28) 30%,
          rgba(255, 255, 255, 0.28) 78%,
          rgba(255, 255, 255, 0.04)
        );
      }

      .batt-middle {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .batt-bar-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: clamp(0.58rem, 1.85cqi, 0.74rem);
        line-height: 1.1;
      }
      .batt-state-label {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .batt-eta {
        opacity: 0.78;
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .batt-bar-track {
        width: 100%;
        height: 5px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 3px;
        overflow: hidden;
      }
      .batt-bar-fill {
        height: 100%;
        border-radius: 3px;
        transition: width 0.5s ease;
      }

      .batt-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        flex: 0 0 auto;
        line-height: 1.15;
      }
      .batt-power-label {
        font-size: clamp(0.5rem, 1.6cqi, 0.64rem);
        text-transform: uppercase;
        letter-spacing: 0.03em;
        opacity: 0.68;
        white-space: nowrap;
      }
      .batt-power-val {
        font-size: clamp(0.75rem, 2.3cqi, 0.95rem);
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      .active-pulse {
        filter: drop-shadow(0 0 4px rgba(255, 213, 107, 0.55));
      }

      /* Small & Tiny Modes */
      ha-card.small .container {
        padding: 10px 14px;
        gap: 6px;
      }
      ha-card.tiny .container {
        padding: 8px 12px;
        justify-content: center;
      }
      ha-card.tiny .power-big {
        font-size: clamp(1rem, 5cqi, 1.35rem);
      }
    `, liteStyles];
  }
}

if (!customElements.get("slick-energy-flow-card")) {
  customElements.define("slick-energy-flow-card", EnergyFlowCard);
}

// Editor Class
export class EnergyFlowCardEditor extends LitElement {
  hass!: HomeAssistant;
  _config!: EnergyFlowCardConfig;

  static get properties() {
    return {
      hass: { attribute: false },
      _config: { state: true },
    };
  }

  setConfig(config: EnergyFlowCardConfig) {
    this._config = config;
  }

  _valueChanged(ev: CustomEvent) {
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: { ...this._config, ...ev.detail.value } },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const schema = [
      { name: "title", label: "Titel", selector: { text: {} } },
      { name: "lite", label: "Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)", selector: { boolean: {} } },
      { name: "solar_entity", label: "Solar Leistung (W / kW)", selector: { entity: { domain: "sensor" } } },
      { name: "solar_today_energy_entity", label: "Solar Erzeugt heute (kWh, optional)", selector: { entity: { domain: "sensor" } } },
      { name: "solar_total_energy_entity", label: "Solar Gesamtzähler (optional, berechnet heute ab 0 Uhr)", selector: { entity: { domain: "sensor" } } },
      { name: "solar_expected_energy_entity", label: "Solar Prognose heute (kWh, optional)", selector: { entity: { domain: "sensor" } } },
      { name: "solar_remaining_energy_entity", label: "Solar Prognose Rest heute (kWh, optional)", selector: { entity: { domain: "sensor" } } },
      { name: "home_entity", label: "Haus Verbrauch (optional, sonst berechnet)", selector: { entity: { domain: "sensor" } } },
      { name: "grid_entity", label: "Netz Leistung kombiniert (+ Bezug / - Einspeisung)", selector: { entity: { domain: "sensor" } } },
      { name: "grid_import_entity", label: "Netz Bezug separat (optional, falls kein kombinierter Sensor)", selector: { entity: { domain: "sensor" } } },
      { name: "grid_export_entity", label: "Netz Einspeisung separat (optional)", selector: { entity: { domain: "sensor" } } },
      { name: "battery_entity", label: "Batterie Leistung (optional, + Entladen / - Laden)", selector: { entity: { domain: "sensor" } } },
      { name: "battery_soc_entity", label: "Batterie Ladestand % (optional)", selector: { entity: { domain: "sensor" } } },
      { name: "battery_capacity_entity", label: "Batterie Kapazität Sensor (Wh / kWh, optional)", selector: { entity: { domain: "sensor" } } },
      { name: "autarky_entity", label: "Autarkiegrad % (optional)", selector: { entity: { domain: "sensor" } } },
      { name: "self_consumption_entity", label: "Eigenverbrauch % (optional)", selector: { entity: { domain: "sensor" } } },
      { name: "inverted_grid", label: "Netz-Vorzeichen umkehren (aktivieren wenn + Einspeisung ist)", selector: { boolean: {} } },
      { name: "inverted_battery", label: "Batterie-Vorzeichen umkehren (aktivieren wenn + Laden ist)", selector: { boolean: {} } },
    ];
    return html`<ha-form .hass=${this.hass} .data=${this._config} .schema=${schema} .computeLabel=${(s: any) => s.label} @value-changed=${this._valueChanged}></ha-form>`;
  }
}

if (!customElements.get("slick-energy-flow-card-editor")) {
  customElements.define("slick-energy-flow-card-editor", EnergyFlowCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "slick-energy-flow-card",
  name: "Slick Energy Flow",
  preview: true,
  description: "Modern energy flow visualization."
});
