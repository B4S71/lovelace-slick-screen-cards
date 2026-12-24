/**
 * Simple Climate Card
 * @version 0.2.0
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
} from 'chart.js';
import type { Plugin } from 'chart.js';
import type {
  HomeAssistant,
  SimpleClimateCardConfig,
  HistoryState,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';
import { humidityAt } from './humidity';
import {
  AIR_GLOW,
  airQualityGlow,
  airQualityLevel,
  GLOW,
  hvacActivity,
  liteSurfaceColor,
  LEVEL_COLORS,
  surfaceColor,
  temperatureRelation,
  ventilationState,
  type Level,
  type TemperatureRelation,
} from './climate-colors';

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip);

const CARD_VERSION = "0.2.0";

console.info(
  `%c SIMPLE-CLIMATE-CARD %c ${CARD_VERSION} `,
  'color: white; background: #ff9800; font-weight: 700;',
  'color: #ff9800; background: white; font-weight: 700;'
);

interface GraphSource {
  entityId: string;
  attributeKey?: string;
}

interface ActivitySource {
  entityId: string;
  attributeKey?: string;
  activeValues: string[];
}

/** Activity period in fractional point-index units */
interface ActivityBand {
  start: number;
  end: number;
}

/** One end of the house-wide range: value, its sensor and the room it sits in. */
interface Extreme {
  value: number;
  entityId: string;
  area?: string;
}

interface GraphHistory {
  points: number[];
  bands: ActivityBand[];
  unit?: string;
  fetchedAt: number;
}

const ACTIVE_STATE_VALUES = ['on', 'true', 'heat', 'heating', 'active', 'running'];
const GRAPH_WINDOW_MS = 24 * 60 * 60 * 1000;

const activityBandsPlugin: Plugin<'line'> = {
  id: 'slickActivityBands',
  beforeDatasetsDraw(chart) {
    const bands: ActivityBand[] | undefined = (chart as any).$activityBands;
    const area = chart.chartArea;
    const pts = chart.getDatasetMeta(0)?.data as any[] | undefined;
    if (!bands?.length || !area || !pts || pts.length < 2) return;

    const style = (chart as any).$activityStyle || { fill: 'rgba(255, 87, 34, 0.5)', edge: 'rgba(255, 255, 255, 0.55)' };
    const lastIndex = pts.length - 1;
    const xAt = (index: number) => pts[0].x + (index / lastIndex) * (pts[lastIndex].x - pts[0].x);
    const ctx = chart.ctx;

    const traceCurve = () => {
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const cur = pts[i];
        if (prev.cp2x !== undefined && cur.cp1x !== undefined) {
          ctx.bezierCurveTo(prev.cp2x, prev.cp2y, cur.cp1x, cur.cp1y, cur.x, cur.y);
        } else {
          ctx.lineTo(cur.x, cur.y);
        }
      }
    };

    ctx.save();
    for (const band of bands) {
      const x0 = xAt(band.start);
      const x1 = Math.max(xAt(band.end), x0 + 1);

      // Area under the curve, clipped to the active period
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, area.top, x1 - x0, area.bottom - area.top);
      ctx.clip();
      ctx.beginPath();
      traceCurve();
      ctx.lineTo(pts[lastIndex].x, area.bottom);
      ctx.lineTo(pts[0].x, area.bottom);
      ctx.closePath();
      ctx.fillStyle = style.fill;
      ctx.fill();
      ctx.restore();

      // Start / end separators
      ctx.beginPath();
      ctx.setLineDash([2, 2]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = style.edge;
      for (const x of [x0, x1]) {
        if (x <= area.left + 0.5 || x >= area.right - 0.5) continue;
        ctx.moveTo(Math.round(x) + 0.5, area.top);
        ctx.lineTo(Math.round(x) + 0.5, area.bottom);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  },
};

export class SimpleClimateCard extends LitElement {
  hass!: HomeAssistant;
  config!: SimpleClimateCardConfig;
  private _graphHistory: Record<string, GraphHistory> = {};
  private _graphFetchInFlight = new Set<string>();
  private _graphCacheMs = 5 * 60 * 1000;
  private _charts = new Map<string, Chart>();
  // Graph data each chart was last drawn with; history only refreshes every few minutes
  private _chartGraphs = new Map<string, GraphHistory>();
  private _entityIds = new Set<string>();
  /** Room list for "ventilate" is open (tap on the humidity status) */
  private _ventOpen = false;

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
      _ventOpen: { state: true },
    };
  }

  static getConfigElement() {
    return document.createElement("slick-simple-climate-card-editor");
  }

  static getStubConfig() {
    return {
      type: "custom:slick-simple-climate-card",
      entity: "",
      name: "Climate",
    };
  }

  getCardSize() {
    return 2;
  }

  getLayoutOptions() {
    return {
      grid_rows: 2,
      grid_columns: 2,
      grid_min_rows: 1,
      grid_min_columns: 1,
    };
  }

  setConfig(config: SimpleClimateCardConfig) {
    if (!config) throw new Error("Invalid configuration");
    this.config = { name: "Climate", ...config };
    applyLite(this, this.config);
    this._entityIds = collectConfigEntityIds(this.config);

    if (this.config.name && typeof this.config.name !== 'string') throw new Error("name must be a string");
    if (this.config.hot_water_entity && typeof this.config.hot_water_entity !== 'string') throw new Error("hot_water_entity must be a string");
    if (this.config.hot_water_active_entity && typeof this.config.hot_water_active_entity !== 'string') throw new Error("hot_water_active_entity must be a string");
    if (this.config.sensors && typeof this.config.sensors !== 'object') throw new Error("sensors must be an object");
  }

  disconnectedCallback(): void {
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
    this._syncCharts();
  }

  private _getChartPalette(colorClass: string): { line: string; fill: string } {
    // Neutral lines: colour is reserved for state, see climate-colors.ts
    return colorClass === 'tank-graph'
      ? { line: 'rgba(255, 255, 255, 0.82)', fill: 'rgba(255, 255, 255, 0.10)' }
      : { line: 'rgba(255, 255, 255, 0.95)', fill: 'rgba(255, 255, 255, 0.12)' };
  }

  private _syncCharts(): void {
    const canvases = this.renderRoot.querySelectorAll<HTMLCanvasElement>('canvas.graph-canvas[data-key]');
    const activeKeys = new Set<string>();

    canvases.forEach((canvas) => {
      const key = canvas.dataset.key;
      const colorClass = canvas.dataset.colorClass || 'heating-graph';
      if (!key) return;

      activeKeys.add(key);
      const graph = this._graphHistory[key];
      if (!graph?.points?.length) return;

      const palette = this._getChartPalette(colorClass);
      const labels = graph.points.map((_, index) => index);
      const pointCount = graph.points.length;
      const existing = this._charts.get(key);

      if (existing && existing.canvas === canvas) {
        if (this._chartGraphs.get(key) === graph) return;
        this._chartGraphs.set(key, graph);
        existing.data.labels = labels;
        (existing as any).$activityBands = graph.bands;
        const dataset = existing.data.datasets[0] as any;
        dataset.data = graph.points;
        dataset.borderColor = palette.line;
        dataset.backgroundColor = palette.fill;
        dataset.tension = 0.58;
        dataset.cubicInterpolationMode = 'monotone';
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
          datasets: [
            {
              data: graph.points,
              borderColor: palette.line,
              backgroundColor: palette.fill,
              fill: true,
              tension: 0.58,
              cubicInterpolationMode: 'monotone',
              borderWidth: 1.7,
              pointRadius: (ctx) => (ctx.dataIndex === pointCount - 1 ? 1.8 : 0),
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
          },
          scales: {
            x: { display: false, grid: { display: false }, border: { display: false } },
            y: { display: false, grid: { display: false }, border: { display: false } },
          },
          elements: {
            line: { capBezierPoints: true },
          },
          layout: {
            padding: { top: 2, right: 0, bottom: 1, left: 0 },
          },
        },
        plugins: [activityBandsPlugin],
      });

      (chart as any).$activityBands = graph.bands;
      (chart as any).$activityStyle = { fill: 'rgba(255, 190, 92, 0.5)', edge: 'rgba(255, 222, 170, 0.6)' };
      chart.update('none');
      this._charts.set(key, chart);
      this._chartGraphs.set(key, graph);
    });

    for (const [key, chart] of this._charts.entries()) {
      if (!activeKeys.has(key)) {
        chart.destroy();
        this._charts.delete(key);
        this._chartGraphs.delete(key);
      }
    }
  }

  private _formatTemperature(value: unknown): string {
    const numericValue = typeof value === 'number' ? value : parseFloat(String(value));
    return Number.isFinite(numericValue) ? `${numericValue}°` : '--';
  }

  /** Sensor list used for the house-wide min/max of one measurement. */
  private _resolveMinMaxSources(kind: 'temperature' | 'humidity'): string[] {
    const explicit = kind === 'temperature' ? this.config.temperature_sensors : this.config.humidity_sensors;
    if (Array.isArray(explicit)) {
      return explicit.filter((id): id is string => typeof id === 'string' && id.includes('.'));
    }

    const aggregateId = kind === 'temperature'
      ? (this.config.indoor_temperature_entity || this.config.sensors?.temp)
      : (this.config.indoor_humidity_entity || this.config.humidity_entity);
    if (!aggregateId) return [];

    // min_max / group helpers list their members in the `entity_id` attribute.
    const members = this.hass?.states?.[aggregateId]?.attributes?.entity_id;
    if (Array.isArray(members)) {
      return members.filter((id): id is string => typeof id === 'string' && id.includes('.'));
    }
    if (typeof members === 'string' && members.includes('.')) return [members];
    return [];
  }

  /** Area of an entity, via its own area or its device's area. */
  private _resolveAreaId(entityId: string): string | undefined {
    const entry = this.hass?.entities?.[entityId];
    if (entry?.area_id) return entry.area_id;
    return (entry?.device_id && this.hass?.devices?.[entry.device_id]?.area_id) || undefined;
  }

  private _resolveAreaName(entityId: string): string | undefined {
    const areaId = this._resolveAreaId(entityId);
    const name = areaId ? this.hass?.areas?.[areaId]?.name : undefined;
    return typeof name === 'string' && name.length ? name : undefined;
  }

  private _isGerman(): boolean {
    return String(this.hass?.language || '').toLowerCase().startsWith('de');
  }

  private _numericState(entityId?: string): number | undefined {
    const value = entityId ? parseFloat(this.hass?.states?.[entityId]?.state ?? '') : NaN;
    return Number.isFinite(value) ? value : undefined;
  }

  private _number(value: unknown, fallback: number): number {
    const parsed = typeof value === 'number' ? value : parseFloat(String(value ?? ''));
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  private _renderStatus(
    level: Level | undefined,
    color: string | undefined,
    title: string,
    sub: string,
    tooltip = '',
    onClick?: (ev: Event) => void,
  ) {
    const dot = color ?? LEVEL_COLORS[level ?? 'neutral'];
    return html`
      <div class="status ${onClick ? 'clickable' : ''}" title="${tooltip}" @click=${onClick ?? (() => undefined)}>
        <div class="status-main"><span class="dot" style="background: ${dot};"></span><span class="status-text">${title}</span></div>
        <div class="status-sub">${sub}</div>
      </div>
    `;
  }

  /** Temperature sensor on the device that also measures this humidity. */
  private _pairedTemperature(humidityId: string): string | undefined {
    const deviceId = this.hass?.entities?.[humidityId]?.device_id;
    if (!deviceId) return undefined;
    const onDevice = (id: string) => this.hass.entities?.[id]?.device_id === deviceId;
    const paired = this._resolveMinMaxSources('temperature').find(onDevice)
      ?? Object.keys(this.hass.entities).find((id) => id.startsWith('sensor.') && onDevice(id)
        && this.hass.states[id]?.attributes?.device_class === 'temperature');
    if (paired) this._entityIds.add(paired);
    return paired;
  }

  /** Temperature the corrected humidities refer to: the big reading of the card. */
  private _referenceTemperature(): number | undefined {
    return this._numericState(this.config.sensors?.temp)
      ?? this._number(this.hass?.states?.[this.config.entity]?.attributes?.current_temperature, NaN);
  }

  /** Humidity of one room sensor, converted to the reference temperature if enabled. */
  private _roomHumidity(entityId: string): number | undefined {
    this._entityIds.add(entityId);
    const humidity = this._numericState(entityId);
    if (humidity === undefined || this.config.humidity_temperature_correction !== true) return humidity;
    const to = this._referenceTemperature();
    if (to === undefined || !Number.isFinite(to)) return humidity;
    const paired = this._pairedTemperature(entityId);
    if (!paired) return humidity;
    // Temporarily without temperature: leave it out rather than mix raw and corrected values
    const from = this._numericState(paired);
    return from === undefined ? undefined : humidityAt(humidity, from, to);
  }

  /**
   * Mean over the small room sensors: the state of the helper group when one is
   * configured, otherwise computed from the resolved sensor list.
   */
  private _roomAverage(kind: 'temperature' | 'humidity'): number | undefined {
    const explicit = kind === 'temperature' ? this.config.temperature_sensors : this.config.humidity_sensors;
    const groupId = kind === 'temperature' ? this.config.indoor_temperature_entity : this.config.indoor_humidity_entity;
    const corrected = kind === 'humidity' && this.config.humidity_temperature_correction === true;
    if (!corrected && !Array.isArray(explicit) && groupId) {
      const value = this._numericState(groupId);
      if (value !== undefined) return value;
    }
    const values = this._resolveMinMaxSources(kind)
      .map((id) => (kind === 'humidity' ? this._roomHumidity(id) : this._numericState(id)))
      .filter((value): value is number => value !== undefined);
    return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : undefined;
  }

  /**
   * Slim scale: highlighted target band, a dot for the room average and a thin
   * tick for the big reading. Without an average the dot shows the reading.
   */
  private _renderScale(
    reading: number | undefined,
    average: number | undefined,
    from: number,
    to: number,
    bandFrom: number,
    bandTo: number,
    format: (value: number) => string,
    groupId?: string,
  ) {
    const pct = (v: number) => Math.min(100, Math.max(0, ((v - from) / (to - from)) * 100));
    const left = pct(bandFrom);
    const dot = average ?? reading;
    return html`
      <div class="scale-row" @click=${(ev: Event) => { if (groupId) this._openEntityMoreInfo(groupId, ev); }}>
        <div class="scale">
          <div class="scale-band" style="left: ${left}%; width: ${Math.max(1.5, pct(bandTo) - left)}%;"></div>
          ${average !== undefined && reading !== undefined
            ? html`<div class="scale-tick" style="left: ${pct(reading)}%;"></div>`
            : html``}
          ${dot !== undefined ? html`<div class="scale-marker" style="left: ${pct(dot)}%;"></div>` : html``}
        </div>
        ${average !== undefined ? html`<div class="scale-average">Ø ${format(average)}</div>` : html``}
      </div>
    `;
  }

  private _renderTemperatureStatus(relation: TemperatureRelation, stateObj: any) {
    const de = this._isGerman();
    const delta = relation.delta.toFixed(1);
    const title = {
      ok: de ? 'Im Ziel' : 'On target',
      cold: de ? `${delta}° zu kalt` : `${delta}° too cold`,
      warm: de ? `${delta}° zu warm` : `${delta}° too warm`,
      off: de ? 'Heizung aus' : 'Off',
      unknown: de ? 'Kein Messwert' : 'No reading',
    }[relation.kind];

    const action = String(stateObj.attributes.hvac_action || '').toLowerCase();
    const actions: Record<string, [string, string]> = {
      heating: ['Heizt', 'Heating'],
      preheating: ['Heizt vor', 'Preheating'],
      cooling: ['Kühlt', 'Cooling'],
      drying: ['Entfeuchtet', 'Drying'],
      fan: ['Lüfter läuft', 'Fan running'],
      defrosting: ['Enteist', 'Defrosting'],
      idle: ['Bereit', 'Idle'],
    };
    const label = actions[action];
    const sub = relation.kind === 'off' || !label ? '' : label[de ? 0 : 1];
    const color = relation.kind === 'cold' ? '#ffb765'
      : relation.kind === 'warm' ? '#8cc8ff'
        : relation.kind === 'ok' ? LEVEL_COLORS.good : undefined;
    return this._renderStatus(undefined, color, title, sub);
  }

  private _evaluateVentilation(humidity: number) {
    const configured = Array.isArray(this.config.ventilation_entities) ? this.config.ventilation_entities : [];
    const humiditySensors = this._resolveMinMaxSources('humidity');

    const high = this._number(this.config.humidity_high, 65);
    const corrected = this.config.humidity_temperature_correction === true;

    const flagged = configured
      .filter((id) => this.hass.states[id]?.state === 'on')
      .map((id) => {
        const areaId = this._resolveAreaId(id);
        const friendly = String(this.hass.states[id]?.attributes?.friendly_name || id);
        const name = friendly.replace(/^Lüften\s+/i, '');
        const inArea = areaId ? humiditySensors.filter((sensor) => this._resolveAreaId(sensor) === areaId) : [];
        // Areas can hold several rooms: prefer the sensor that carries the room name
        const named = inArea.filter((sensor) => String(this.hass.states[sensor]?.attributes?.friendly_name || '')
          .toLowerCase().includes(name.toLowerCase()));
        const values = (named.length ? named : inArea)
          .map((sensor) => this._roomHumidity(sensor))
          .filter((value): value is number => value !== undefined);
        const areaName = areaId ? this.hass.areas?.[areaId]?.name : undefined;
        return { name, area: areaId ?? id, areaName, humidity: values.length ? Math.max(...values) : undefined };
      })
      // The booleans are set from raw readings; drop rooms that are fine once corrected
      .filter((room) => !corrected || room.humidity === undefined || room.humidity > high)
      // One entry per area: several booleans in one area count once, named after the area
      .filter((room, index, all) => all.findIndex((other) => other.area === room.area) === index)
      .map((room) => ({ ...room, name: room.areaName || room.name }));

    const result = ventilationState({
      humidity,
      flagged: flagged.map((room) => room.humidity),
      low: this._number(this.config.humidity_low, 40),
      high,
      critical: this._number(this.config.humidity_critical, 80),
    });
    return { ...result, rooms: flagged.map((room) => room.name) };
  }

  private _renderVentilationStatus(ventilation: ReturnType<SimpleClimateCard['_evaluateVentilation']>) {
    const de = this._isGerman();
    const { state, level, rooms: names } = ventilation;
    const title = {
      urgent: de ? 'Dringend lüften' : 'Ventilate now',
      ventilate: de ? 'Lüften' : 'Ventilate',
      humid: de ? 'Feucht' : 'Humid',
      dry: de ? 'Trocken' : 'Dry',
      ok: de ? 'Gut' : 'Good',
    }[state];
    const rooms = names.length === 1
      ? names[0]
      : names.length ? `${names.length} ${de ? 'Räume' : 'rooms'}` : '';
    return this._renderStatus(level, undefined, title, rooms, names.join(', '), (ev: Event) => {
      ev.stopPropagation();
      this._ventOpen = !this._ventOpen;
    });
  }

  /**
   * Per-room advice from `ventilation_advice_entities` (input_text, written by the
   * Schimmelwächter blueprint): leading emoji = urgency, "headline – details".
   * Without advice entities the flagged room names are listed instead.
   */
  private _ventilationRows(ventilation: ReturnType<SimpleClimateCard['_evaluateVentilation']>) {
    const LEVELS: Record<string, { prio: number; color: string }> = {
      '🔴': { prio: 0, color: LEVEL_COLORS.bad },
      '🔵': { prio: 1, color: '#8cc8ff' },
      '🟠': { prio: 2, color: '#ffb765' },
      '🟡': { prio: 3, color: LEVEL_COLORS.warn },
      '⚪': { prio: 4, color: LEVEL_COLORS.neutral },
    };
    const advice = Array.isArray(this.config.ventilation_advice_entities) && this.config.ventilation_advice_entities.length
      ? this.config.ventilation_advice_entities
      : this._discoverVentilationAdvice();
    const active: { prio: number; color: string; name: string; head: string; detail: string }[] = [];
    const fine: string[] = [];
    if (!advice.length) {
      for (const name of ventilation.rooms) {
        active.push({ prio: 0, color: LEVEL_COLORS.bad, name, head: this._isGerman() ? 'Lüften' : 'Ventilate', detail: '' });
      }
      return { active, fine };
    }
    for (const id of advice) {
      const stateObj = this.hass.states[id];
      const text = String(stateObj?.state ?? '').trim();
      if (!stateObj || !text || text === 'unknown' || text === 'unavailable') continue;
      const areaId = this._resolveAreaId(id);
      const name = (areaId && this.hass.areas?.[areaId]?.name)
        || String(stateObj.attributes?.friendly_name || id).replace(/^Lüftungsempfehlung\s+/i, '');
      const first = Array.from(text)[0];
      const rest = text.slice(first.length).trim();
      if (first === '🟢') {
        fine.push(name);
        continue;
      }
      const level = LEVELS[first] ?? { prio: 5, color: LEVEL_COLORS.neutral };
      const body = LEVELS[first] ? rest : text;
      const split = body.indexOf(' – ');
      active.push({
        ...level,
        name,
        head: split >= 0 ? body.slice(0, split) : body,
        detail: split >= 0 ? body.slice(split + 3) : '',
      });
    }
    active.sort((a, b) => a.prio - b.prio);
    // One row per area: the most urgent advice wins, an area with any advice is not "fine"
    const rows = active.filter((row, index) => active.findIndex((other) => other.name === row.name) === index);
    const fineAreas = [...new Set(fine)].filter((name) => !rows.some((row) => row.name === name));
    return { active: rows, fine: fineAreas };
  }

  /**
   * Without an explicit list: every input_text whose state starts with an advice
   * level emoji (the Schimmelwächter blueprint writes "🔴 … – …"). New rooms show
   * up on their own; found entities are tracked so the open list stays live.
   */
  private _discoverVentilationAdvice(): string[] {
    const pattern = /^(🔴|🔵|🟠|🟡|⚪|🟢) /u;
    const found = Object.keys(this.hass.states)
      .filter((id) => id.startsWith('input_text.') && pattern.test(String(this.hass.states[id]?.state ?? '')))
      .sort();
    for (const id of found) this._entityIds.add(id);
    return found;
  }

  private _renderVentilationPanel(ventilation?: ReturnType<SimpleClimateCard['_evaluateVentilation']>) {
    if (!this._ventOpen || !ventilation) return html``;
    const de = this._isGerman();
    const { active, fine } = this._ventilationRows(ventilation);
    const close = (ev: Event) => {
      ev.stopPropagation();
      this._ventOpen = false;
    };
    return html`
      <div class="vent-panel" @click=${close}>
        <div class="vent-head">
          <span>${de ? 'Lüften' : 'Ventilation'}</span>
          <ha-icon icon="mdi:close"></ha-icon>
        </div>
        <div class="vent-list">
          ${active.length
            ? active.map((row) => html`
                <div class="vent-row">
                  <span class="dot" style="background: ${row.color};"></span>
                  <div class="vent-body">
                    <div class="vent-title"><b>${row.name}</b> · ${row.head}</div>
                    ${row.detail ? html`<div class="vent-detail">${row.detail}</div>` : ''}
                  </div>
                </div>
              `)
            : html`<div class="vent-row"><span class="dot" style="background: ${LEVEL_COLORS.good};"></span>
                <div class="vent-body"><div class="vent-title">${de ? 'Kein Raum muss gelüftet werden' : 'No room needs ventilation'}</div></div></div>`}
          ${fine.length ? html`<div class="vent-fine">${de ? 'Kein Bedarf' : 'Fine'}: ${fine.join(', ')}</div>` : ''}
        </div>
      </div>
    `;
  }

  /**
   * Stacked gradients, see climate-colors.ts. Each layer is a flat colour behind
   * a fixed mask, so colour and opacity fade smoothly and nothing animates idle.
   */
  private _renderSurface(relation: TemperatureRelation, stateObj: any, air?: string, hotWaterActive = false) {
    if (this.config.lite) {
      const surface = liteSurfaceColor(stateObj.state, stateObj.attributes.hvac_action);
      return html`<div class="bg-layer" style="background-color: ${surface};"></div>`;
    }
    const activity = stateObj.state === 'off' ? undefined : hvacActivity(stateObj.attributes.hvac_action);
    const score = this._numericState(this.config.air_quality_entity);
    const quality = score === undefined ? undefined : airQualityGlow(airQualityLevel(score));
    const layer = (name: string, color: string | undefined) => html`
      <div class="glow ${name} ${color ? 'on' : ''}" style="background-color: ${color ?? 'transparent'};"></div>
    `;
    return html`
      <div class="bg-layer" style="background-color: ${surfaceColor(relation)};">
        ${layer('glow-air', air)}
        ${layer('glow-quality', quality)}
        ${layer('glow-heating', activity === 'heating' ? GLOW.heating : undefined)}
        ${layer('glow-cooling', activity === 'cooling' ? GLOW.cooling : undefined)}
        ${layer('glow-tank', hotWaterActive ? GLOW.heating : undefined)}
      </div>
    `;
  }

  private _renderAirQuality() {
    const entityId = this.config.air_quality_entity;
    if (!entityId) return html``;

    const de = this._isGerman();
    const score = this._numericState(entityId);
    const level: Level = score === undefined ? 'neutral' : airQualityLevel(score);
    const label = {
      good: de ? 'Gut' : 'Good',
      warn: de ? 'Mäßig' : 'Moderate',
      bad: de ? 'Schlecht' : 'Poor',
      neutral: de ? 'Kein Wert' : 'No value',
    }[level];
    return html`
      <div class="air-quality" @click=${(ev: Event) => this._openEntityMoreInfo(entityId, ev)}>
        <span class="dot" style="background: ${LEVEL_COLORS[level]};"></span>
        <span class="status-text">LQI ${score === undefined ? '' : html`<b>${Math.round(score)}</b> · `}${label}</span>
      </div>
    `;
  }

  /**
   * Lowest and highest reading across the given sensors. Unavailable / unknown /
   * non-numeric states are skipped. Every inspected sensor is registered for
   * change detection so the sub-status stays live.
   */
  private _collectExtremes(
    entityIds: string[],
    read: (entityId: string) => number | undefined,
  ): { min?: Extreme; max?: Extreme } {
    let min: Extreme | undefined;
    let max: Extreme | undefined;

    for (const entityId of entityIds) {
      this._entityIds.add(entityId);
      const value = read(entityId);
      if (value === undefined) continue;

      const reading: Extreme = { value, entityId, area: this._resolveAreaName(entityId) };
      if (!min || value < min.value) min = reading;
      if (!max || value > max.value) max = reading;
    }

    return { min, max };
  }

  private _renderMinMax(kind: 'temperature' | 'humidity'): unknown {
    if (this.config.show_min_max === false) return html``;

    const sources = this._resolveMinMaxSources(kind);
    if (!sources.length) return html``;

    const { min, max } = this._collectExtremes(
      sources,
      (id) => (kind === 'humidity' ? this._roomHumidity(id) : this._numericState(id)),
    );
    if (!min || !max) return html``;

    const showArea = this.config.show_min_max_area !== false;
    const format = (value: number) => (kind === 'temperature'
      ? `${value.toFixed(1)}°`
      : `${Math.round(value)}%`);

    const group = (arrow: string, fallbackLabel: string, reading: Extreme) => {
      const label = (showArea && reading.area) ? reading.area : fallbackLabel;
      return html`
        <div
          class="range-group"
          title="${reading.area ? `${reading.area}: ` : ''}${format(reading.value)}"
          @click=${(ev: Event) => this._openEntityMoreInfo(reading.entityId, ev)}
        >
          <div class="range-label">
            <span class="range-arrow">${arrow}</span><span class="range-area">${label}</span>
          </div>
          <div class="range-val">${format(reading.value)}</div>
        </div>
      `;
    };

    return html`
      <div class="range-row">
        ${group('↓', 'Min', min)}
        ${group('↑', 'Max', max)}
      </div>
    `;
  }

  private _getClimateModeIcon(stateObj: any): string {
    const mode = String(stateObj?.state || stateObj?.attributes?.hvac_action || '').toLowerCase();

    if (mode === 'heat' || mode === 'heating') return 'mdi:fire';
    if (mode === 'cool' || mode === 'cooling') return 'mdi:snowflake';
    if (mode === 'heat_cool' || mode === 'auto') return 'mdi:autorenew';
    if (mode === 'off') return 'mdi:power-off';

    return 'mdi:thermostat';
  }

  private _getHotWaterModeIcon(stateObj?: any): string {
    const rawMode = stateObj?.attributes?.operation_mode || stateObj?.attributes?.preset_mode || stateObj?.state || '';
    const mode = String(rawMode).toLowerCase();

    if (mode.includes('eco')) return 'mdi:leaf';
    if (mode.includes('high') || mode.includes('boost') || mode.includes('performance') || mode.includes('power') || mode.includes('hoch')) {
      return 'mdi:fire';
    }
    if (mode === 'off') return 'mdi:power-off';

    return 'mdi:water-thermometer';
  }

  private _isHotWaterActive(hotWaterStateObj?: any): boolean {
    if (!hotWaterStateObj) return false;

    // Check config for explicit hot_water_active_entity
    if (this.config.hot_water_active_entity && this.hass) {
      const activeEntity = this.hass.states[this.config.hot_water_active_entity];
      if (activeEntity) {
        const state = activeEntity.state?.toLowerCase();
        return state === 'on' || state === 'true' || state === 'heat' || state === 'heating' || state === 'active' || state === 'running';
      }
    }

    // Auto-detect based on operation_mode or preset_mode
    const mode = String(hotWaterStateObj?.attributes?.operation_mode || hotWaterStateObj?.attributes?.preset_mode || '').toLowerCase();
    return mode.includes('high') || mode.includes('boost') || mode.includes('performance') || mode.includes('power') || mode.includes('hoch');
  }

  private _getClimateActivityIndicator(stateObj?: any): { icon: string; tone: 'heating' | 'cooling' } | undefined {
    const action = String(stateObj?.attributes?.hvac_action || stateObj?.state || '').toLowerCase();

    if (action === 'heating' || action === 'heat') {
      return { icon: 'mdi:fire', tone: 'heating' };
    }

    if (action === 'cooling' || action === 'cool') {
      return { icon: 'mdi:snowflake', tone: 'cooling' };
    }

    return undefined;
  }

  private _renderModeIcon(icon: string, indicator?: { icon: string; tone: 'heating' | 'cooling' }) {
    const displayIcon = indicator?.icon || icon;
    const iconClass = indicator ? `bubble-icon active-mode-icon ${indicator.tone}` : 'bubble-icon';

    return html`
      <div class="target-icon-wrap">
        <ha-icon icon="${displayIcon}" class="${iconClass}"></ha-icon>
      </div>
    `;
  }

  private _getGraphCacheKey(source: GraphSource, activity?: ActivitySource): string {
    const base = source.attributeKey ? `${source.entityId}::${source.attributeKey}` : source.entityId;
    if (!activity) return base;
    return `${base}|${activity.entityId}${activity.attributeKey ? `::${activity.attributeKey}` : ''}`;
  }

  private _resolveHeatingGraphSource(entityId: string): GraphSource {
    if (this.config.heating_graph_entity) {
      return { entityId: this.config.heating_graph_entity };
    }
    if (this.config.sensors?.temp) {
      return { entityId: this.config.sensors.temp };
    }
    return { entityId, attributeKey: 'current_temperature' };
  }

  private _resolveHotWaterGraphSource(hotWaterEntityId?: string): GraphSource | undefined {
    if (this.config.hot_water_graph_entity) {
      return { entityId: this.config.hot_water_graph_entity };
    }
    if (!hotWaterEntityId) {
      return undefined;
    }
    return { entityId: hotWaterEntityId, attributeKey: 'current_temperature' };
  }

  private _resolveHeatingActivitySource(entityId: string): ActivitySource | undefined {
    if (this.config.show_activity_bands === false) return undefined;
    if (this.config.heating_active_entity) {
      return { entityId: this.config.heating_active_entity, activeValues: ACTIVE_STATE_VALUES };
    }
    return { entityId, attributeKey: 'hvac_action', activeValues: ['heating'] };
  }

  private _resolveHotWaterActivitySource(): ActivitySource | undefined {
    if (this.config.show_activity_bands === false || !this.config.hot_water_active_entity) return undefined;
    return { entityId: this.config.hot_water_active_entity, activeValues: ACTIVE_STATE_VALUES };
  }

  private _isGraphFresh(key: string): boolean {
    const entry = this._graphHistory[key];
    if (!entry) return false;
    return Date.now() - entry.fetchedAt < this._graphCacheMs;
  }

  private _entryTime(entry: HistoryState): number {
    return new Date(entry.last_updated || entry.last_changed).getTime();
  }

  private async _ensureGraphHistory(source: GraphSource, activity?: ActivitySource): Promise<void> {
    const key = this._getGraphCacheKey(source, activity);
    if (this._isGraphFresh(key) || this._graphFetchInFlight.has(key)) {
      return;
    }

    this._graphFetchInFlight.add(key);

    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - GRAPH_WINDOW_MS);
    const entityIds = [source.entityId];
    if (activity && activity.entityId !== source.entityId) entityIds.push(activity.entityId);

    try {
      const history = await this.hass.callApi<HistoryState[][]>(
        'GET',
        `history/period/${startTime.toISOString()}?filter_entity_id=${encodeURIComponent(entityIds.join(','))}&end_time=${endTime.toISOString()}`
      );

      const seriesFor = (id: string) => (history || []).find((s) => s?.[0]?.entity_id === id) || [];
      const samples = seriesFor(source.entityId)
        .map((entry) => ({
          time: this._entryTime(entry),
          value: parseFloat(String(source.attributeKey ? entry.attributes?.[source.attributeKey] : entry.state)),
        }))
        .filter((sample) => Number.isFinite(sample.value) && Number.isFinite(sample.time));

      const targetCount = Math.max(72, Math.min(180, Math.round((this.getBoundingClientRect().width || 300) / 2.5)));
      const points = this._resamplePoints(samples, startTime.getTime(), endTime.getTime(), targetCount);
      const bands = activity && points.length > 1
        ? this._computeActivityBands(seriesFor(activity.entityId), activity, startTime.getTime(), endTime.getTime(), points.length)
        : [];
      const unit = this.hass.states[source.entityId]?.attributes?.unit_of_measurement || '°C';

      this._graphHistory[key] = {
        points,
        bands,
        unit,
        fetchedAt: Date.now(),
      };
    } catch (err) {
      console.error('SimpleClimate: Graph history fetch failed', source, err);
    } finally {
      this._graphFetchInFlight.delete(key);
      this.requestUpdate();
    }
  }

  /** Step-hold resample onto an evenly spaced time grid so the x axis is linear in time */
  private _resamplePoints(samples: { time: number; value: number }[], start: number, end: number, count: number): number[] {
    if (!samples.length) return [];
    const result: number[] = [];
    const step = (end - start) / (count - 1);
    let cursor = 0;
    for (let i = 0; i < count; i++) {
      const t = start + i * step;
      while (cursor + 1 < samples.length && samples[cursor + 1].time <= t) cursor++;
      result.push(samples[cursor].value);
    }
    return result;
  }

  private _computeActivityBands(series: HistoryState[], activity: ActivitySource, start: number, end: number, pointCount: number): ActivityBand[] {
    const toIndex = (t: number) => ((Math.min(Math.max(t, start), end) - start) / (end - start)) * (pointCount - 1);
    const isActive = (entry: HistoryState) => {
      const raw = activity.attributeKey ? entry.attributes?.[activity.attributeKey] : entry.state;
      return activity.activeValues.includes(String(raw ?? '').toLowerCase());
    };

    const bands: ActivityBand[] = [];
    let activeSince: number | undefined;
    for (const entry of series) {
      const time = this._entryTime(entry);
      if (!Number.isFinite(time)) continue;
      const active = isActive(entry);
      if (active && activeSince === undefined) {
        activeSince = time;
      } else if (!active && activeSince !== undefined) {
        bands.push({ start: toIndex(activeSince), end: toIndex(time) });
        activeSince = undefined;
      }
    }
    if (activeSince !== undefined) {
      bands.push({ start: toIndex(activeSince), end: toIndex(end) });
    }
    return bands.filter((band) => band.end > band.start);
  }

  private _renderGraphTile(label: string, source: GraphSource, colorClass: string, activity?: ActivitySource, moreInfoEntityId?: string) {
    const cacheKey = this._getGraphCacheKey(source, activity);
    const graph = this._graphHistory[cacheKey];

    if (!graph || !this._isGraphFresh(cacheKey)) {
      void this._ensureGraphHistory(source, activity);
    }

    const values = graph?.points || [];
    const latest = values.length ? values[values.length - 1] : undefined;
    const min = values.length ? Math.min(...values) : undefined;
    const max = values.length ? Math.max(...values) : undefined;

    return html`
      <div class="graph-tile ${colorClass}" @click=${(ev: Event) => this._openEntityMoreInfo(moreInfoEntityId || source.entityId, ev)}>
        <div class="graph-head">
          <div class="graph-title">${label}</div>
          <div class="graph-value">${latest !== undefined ? `${latest.toFixed(1)}${graph?.unit || '°C'}` : '--'}</div>
        </div>
        <div class="graph-body">
          ${values.length
            ? html`
                <canvas class="graph-canvas" data-key="${cacheKey}" data-color-class="${colorClass}" aria-hidden="true"></canvas>
                <div class="graph-scale">
                  <span>${max !== undefined ? `${max.toFixed(1)}${graph?.unit || '°C'}` : '--'}</span>
                  <span>${min !== undefined ? `${min.toFixed(1)}${graph?.unit || '°C'}` : '--'}</span>
                </div>
              `
            : html`<div class="graph-empty">No 24h data</div>`}
        </div>
      </div>
    `;
  }

  render() {
    // If config is missing, we can't do anything
    if (!this.config) return html``;
    
    // If hass is missing, we render a placeholder explicitly or return
    // But typically user wants to see the card structure.
    if (!this.hass) {
        return html`<ha-card style="padding:16px;">Loading...</ha-card>`;
    }

    const entityId = this.config.entity;
    let stateObj = this.hass.states[entityId];

    if (!stateObj) {
      stateObj = {
        entity_id: entityId,
        state: 'unavailable',
        attributes: { friendly_name: this.config.name || entityId },
      } as any;
    }

    // 1. Determine Temperatures
    let currentTemp = stateObj.attributes.current_temperature;
    
    // Config override
    if (this.config.sensors?.temp && this.hass.states[this.config.sensors.temp]) {
       const s = this.hass.states[this.config.sensors.temp];
       if (!isNaN(parseFloat(s.state))) currentTemp = parseFloat(s.state);
    }

    // Targets
    // Try to find High/Low. If single point 'temperature', assign to both or logic depends on mode?
    // If mode is 'heat', target is low. If mode is 'cool', target is high.
    // If 'heat_cool', we have both.
    let targetLow = stateObj.attributes.target_temp_low;
    let targetHigh = stateObj.attributes.target_temp_high;
    const singleTarget = stateObj.attributes.temperature;

    if (targetLow === undefined && singleTarget !== undefined) targetLow = singleTarget;
    if (targetHigh === undefined && singleTarget !== undefined) targetHigh = singleTarget;

    // Defaults if completely missing
    if (targetLow === undefined) targetLow = 20;
    if (targetHigh === undefined) targetHigh = 24;

    // 1b. Determine current humidity (own sensor wins, else the climate attribute)
    let currentHumidity: number | undefined;
    const humidityEntityId = this.config.humidity_entity;
    if (humidityEntityId && this.hass.states[humidityEntityId]) {
      const parsed = parseFloat(this.hass.states[humidityEntityId].state);
      if (Number.isFinite(parsed)) currentHumidity = parsed;
    }
    if (currentHumidity === undefined) {
      const fromClimate = parseFloat(String(stateObj.attributes.current_humidity));
      if (Number.isFinite(fromClimate)) currentHumidity = fromClimate;
    }
    const showHumidity = this.config.show_humidity !== false && currentHumidity !== undefined;

    // Sensor overrides
    if (this.config.sensors?.target_low && this.hass.states[this.config.sensors.target_low]) {
        targetLow = parseFloat(this.hass.states[this.config.sensors.target_low].state);
    }
    if (this.config.sensors?.target_high && this.hass.states[this.config.sensors.target_high]) {
        targetHigh = parseFloat(this.hass.states[this.config.sensors.target_high].state);
    }

    const hotWaterEntityId = this.config.hot_water_entity;
    const hotWaterStateObj = hotWaterEntityId ? this.hass.states[hotWaterEntityId] : undefined;
    const showHeatingGraph = Boolean(this.config.show_heating_graph);
    const showHotWaterGraph = Boolean(this.config.show_hot_water_graph && hotWaterEntityId);
    const heatingGraphSource = showHeatingGraph ? this._resolveHeatingGraphSource(entityId) : undefined;
    const hotWaterGraphSource = showHotWaterGraph ? this._resolveHotWaterGraphSource(hotWaterEntityId) : undefined;

    const numericTemp = currentTemp === null || currentTemp === undefined ? undefined : Number(currentTemp);
    const span = Math.max(0.5, this._number(this.config.temperature_span, 3));
    const relation = temperatureRelation(
      numericTemp,
      targetLow,
      targetHigh,
      stateObj.state === 'off' || stateObj.state === 'unavailable',
      span,
    );
    const ventilation = showHumidity ? this._evaluateVentilation(currentHumidity as number) : undefined;

    // Labels
    const name = this.config.name || stateObj.attributes.friendly_name || 'Climate';
    const stateLabel = stateObj.attributes.hvac_action 
        ? this.hass.localize(`state_attributes.climate.hvac_action.${stateObj.attributes.hvac_action}`) 
        : this.hass.localize(`component.climate.state._.${stateObj.state}`) || stateObj.state;

    // Main Icon Logic
    let icon = 'mdi:thermostat';
    const action = stateObj.attributes.hvac_action || stateObj.state;
    if (action === 'heating') icon = 'mdi:fire';
    else if (action === 'cooling') icon = 'mdi:snowflake';
    else if (action === 'idle') icon = 'mdi:check-circle-outline';
    else if (action === 'off') icon = 'mdi:power-off';

    const graphTiles = [];
    if (heatingGraphSource) {
      graphTiles.push(this._renderGraphTile('Inside 24h', heatingGraphSource, 'heating-graph', this._resolveHeatingActivitySource(entityId), entityId));
    }
    if (hotWaterGraphSource) {
      graphTiles.push(this._renderGraphTile('Tank 24h', hotWaterGraphSource, 'tank-graph', this._resolveHotWaterActivitySource(), hotWaterEntityId));
    }
    const graphColumnsClass = graphTiles.length === 2 ? 'two-cols' : 'one-col';

    return html`
      <ha-card @click="${this._openMoreInfo}">
        ${this._renderSurface(
          relation,
          stateObj,
          ventilation ? AIR_GLOW[ventilation.state] : undefined,
          this._isHotWaterActive(hotWaterStateObj),
        )}

        <div class="container">
          <div class="header">
           <div class="header-left">
             <div class="name">${name}</div>
           </div>
           <div class="header-right">
             ${this._renderAirQuality()}
             <div class="header-state">
               <ha-icon icon="${icon}" class="main-icon"></ha-icon>
               <div class="state-label">${stateLabel}</div>
             </div>
           </div>
          </div>

          <div class="readings ${showHumidity ? 'with-humidity' : 'single'}">
            <div class="reading-head value-temp">
              <div class="temp-big">
                ${currentTemp !== undefined ? html`${currentTemp}<span class="unit">°</span>` : '--'}
              </div>
              ${this._renderTemperatureStatus(relation, stateObj)}
            </div>
            <div class="scale-temp">
              ${this._renderScale(
                numericTemp,
                this._roomAverage('temperature'),
                targetLow - span,
                targetHigh + span,
                targetLow,
                targetHigh,
                (value) => `${value.toFixed(1)}°`,
                this.config.indoor_temperature_entity,
              )}
            </div>
            <div class="range-slot slot-temp">${this._renderMinMax('temperature')}</div>
            ${showHumidity
              ? html`
                  <div class="reading-sep"></div>
                  <div
                    class="reading-head value-hum"
                    @click=${(ev: Event) => this._openEntityMoreInfo(humidityEntityId || entityId, ev)}
                  >
                    <div class="temp-big humidity-big">
                      ${Math.round(currentHumidity as number)}<span class="unit">%</span>
                    </div>
                    ${this._renderVentilationStatus(ventilation!)}
                  </div>
                  <div class="scale-hum">
                    ${this._renderScale(
                      currentHumidity,
                      this._roomAverage('humidity'),
                      0,
                      100,
                      this._number(this.config.humidity_low, 40),
                      this._number(this.config.humidity_high, 65),
                      (value) => `${Math.round(value)}%`,
                      this.config.indoor_humidity_entity,
                    )}
                  </div>
                  <div class="range-slot slot-hum">${this._renderMinMax('humidity')}</div>
                `
              : html``}
          </div>

          <div class="spacer"></div>

         <div class="metrics-row">
           <div class="footer-metrics ${hotWaterStateObj ? 'two-cols' : 'one-col'}">
               <div class="targets ${stateObj.state !== 'off' && targetLow !== undefined && targetHigh !== undefined && targetLow !== targetHigh ? 'three-slots' : 'two-slots'}">
                 ${this._renderTargets(stateObj, targetLow, targetHigh)}
               </div>
               ${this._renderHotWater(hotWaterStateObj)}
             </div>
         </div>

          ${graphTiles.length
            ? html`
                <div class="graph-row ${graphColumnsClass}">
                  ${graphTiles}
                </div>
              `
            : html``}
        </div>
        ${this._renderVentilationPanel(ventilation)}
      </ha-card>
    `;
  }

    _renderTargets(stateObj: any, low: number, high: number) {
      const mode = stateObj.state;
      const modeIcon = this._getClimateModeIcon(stateObj);
      const activityIndicator = this._getClimateActivityIndicator(stateObj);

      // If off, show status icon and OFF chip.
      if (mode === 'off') {
        return html`
          ${this._renderModeIcon(modeIcon, activityIndicator)}
          <div class="divider"></div>
          <div class="target-chip">OFF</div>
        `;
      }

      // If we have distinct low/high, show Min | Status | Max.
      if (low !== undefined && high !== undefined && low !== high) {
        return html`
          <div class="target-group">
            <div class="target-label">Min</div>
            <div class="target-val">${this._formatTemperature(low)}</div>
          </div>
          <div class="divider"></div>
          ${this._renderModeIcon(modeIcon, activityIndicator)}
          <div class="divider"></div>
          <div class="target-group">
            <div class="target-label">Max</div>
            <div class="target-val">${this._formatTemperature(high)}</div>
          </div>
        `;
      }

      // Single target: Status | Target.
      return html`
        ${this._renderModeIcon(modeIcon, activityIndicator)}
        <div class="divider"></div>
        <div class="target-group">
          <div class="target-label">Target</div>
          <div class="target-val">${this._formatTemperature(low ?? high)}</div>
        </div>
      `;
    }

    _renderHotWater(hotWaterStateObj?: any) {
      if (!hotWaterStateObj) {
        return html``;
      }

      const hotWaterEntityId = hotWaterStateObj.entity_id;
      const setTemperature = hotWaterStateObj.attributes.temperature;
      const tankTemperature = hotWaterStateObj.attributes.current_temperature;
      const modeIcon = this._getHotWaterModeIcon(hotWaterStateObj);
      const isHotWaterActive = this._isHotWaterActive(hotWaterStateObj);
      const activityIndicator = isHotWaterActive ? { icon: 'mdi:fire', tone: 'heating' as const } : undefined;

      return html`
        <div
          class="targets hot-water-bubble three-slots ${activityIndicator ? 'active' : ''}"
          @click=${(ev: Event) => this._openEntityMoreInfo(hotWaterEntityId, ev)}
        >
          <div class="target-group">
            <div class="target-label">Temp</div>
            <div class="target-val">${this._formatTemperature(tankTemperature)}</div>
          </div>
          <div class="divider"></div>
          ${this._renderModeIcon(modeIcon, activityIndicator)}
          <div class="divider"></div>
          <div class="target-group">
            <div class="target-label">Set</div>
            <div class="target-val">${this._formatTemperature(setTemperature)}</div>
          </div>
        </div>
      `;
    }

  _openMoreInfo() {
    this._openEntityMoreInfo(this.config.entity);
  }

  _openEntityMoreInfo(entityId?: string, ev?: Event) {
    ev?.stopPropagation();

    if (entityId) {
      const event = new CustomEvent("hass-more-info", {
        detail: { entityId },
        bubbles: true,
        composed: true,
      });
      this.dispatchEvent(event);
    }
  }

  static get styles() {
    return [css`
      :host {
        display: block;
        height: 100%;
      }
      ha-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        cursor: pointer;
        color: white;
        container-type: inline-size; /* Enable container query units (cqi) */
      }
      .bg-layer {
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        z-index: 0;
        transition: background-color 1s ease;
      }
      .glow {
        position: absolute;
        inset: 0;
        opacity: 0;
        transition: background-color 1s ease, opacity 1s ease;
      }
      .glow.on {
        opacity: 1;
      }
      .glow-air {
        -webkit-mask-image: radial-gradient(24% 34% at 100% 38%, #000 10%, transparent 100%);
        mask-image: radial-gradient(24% 34% at 100% 38%, #000 10%, transparent 100%);
      }
      .glow-quality {
        -webkit-mask-image: radial-gradient(30% 28% at 68% 0%, #000 10%, transparent 100%);
        mask-image: radial-gradient(30% 28% at 68% 0%, #000 10%, transparent 100%);
      }
      .glow-heating {
        -webkit-mask-image: radial-gradient(82% 76% at 12% 100%, #000 20%, transparent 100%);
        mask-image: radial-gradient(82% 76% at 12% 100%, #000 20%, transparent 100%);
      }
      .glow-cooling {
        -webkit-mask-image: radial-gradient(82% 76% at 12% 0%, #000 20%, transparent 100%);
        mask-image: radial-gradient(82% 76% at 12% 0%, #000 20%, transparent 100%);
      }
      .glow-tank {
        -webkit-mask-image: radial-gradient(46% 62% at 92% 100%, #000 16%, transparent 100%);
        mask-image: radial-gradient(46% 62% at 92% 100%, #000 16%, transparent 100%);
      }
      /* Constant shading for depth */
      .bg-layer::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.16));
      }
      .container {
        position: relative;
        z-index: 1;
        padding: clamp(12px, 4%, 20px);
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: 0;
        overflow: hidden;
      }
      
      /* Same two columns as the rows below */
      .header {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        align-items: center;
        gap: 8px;
        flex: 0 0 auto;
        min-height: 0;
      }

      .header-left {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        flex: 1 1 auto;
        min-width: 0;
      }
      
      .temp-big {
        font-size: clamp(2rem, 10cqi, 4rem);
        font-weight: 100;
        line-height: 1;
        text-shadow: 0 1px 4px rgba(0,0,0,0.3);
        white-space: nowrap;
        letter-spacing: -1px;
        margin-top: 2px;
      }
      .temp-big .unit {
        font-size: clamp(1rem, 4cqi, 2.2rem);
        vertical-align: top;
        opacity: 0.8;
        font-weight: 200;
      }

      /*
       * Temperature and humidity share one grid: both values sit in row 1 on a
       * common bottom edge, both min/max chips in row 2, so the columns line up
       * even though the two values use different font sizes.
       */
      .readings {
        display: grid;
        row-gap: 0;
        align-items: end;
        width: 100%;
        min-width: 0;
        flex: 0 0 auto;
        margin-top: clamp(2px, 0.8cqi, 6px);
      }
      .readings.single {
        grid-template-columns: minmax(0, 1fr);
      }
      /*
       * 1fr | 1fr with a hairline centred in the gutter: the two 3.5px gaps plus
       * the 1px rule add up to the 8px gutter of .graph-row and .footer-metrics,
       * so values, controls and graphs all sit on the same two columns.
       */
      .readings.with-humidity {
        grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr);
        column-gap: 3.5px;
      }
      .readings.with-humidity > .value-temp { grid-area: 1 / 1; }
      .readings.with-humidity > .scale-temp { grid-area: 2 / 1; }
      .readings.with-humidity > .slot-temp  { grid-area: 3 / 1; }
      .readings.with-humidity > .value-hum  { grid-area: 1 / 3; }
      .readings.with-humidity > .scale-hum  { grid-area: 2 / 3; }
      .readings.with-humidity > .slot-hum   { grid-area: 3 / 3; }
      .readings.with-humidity > .reading-sep { grid-area: 1 / 2 / 4 / 3; }

      /*
       * Breathing room around the rule. The right-hand inset matches .graph-tile's
       * 11px padding, so the humidity texts line up with the tank graph's labels.
       */
      .readings.with-humidity > .value-temp,
      .readings.with-humidity > .scale-temp,
      .readings.with-humidity > .slot-temp {
        padding-right: 11px;
      }
      .readings.with-humidity > .value-hum,
      .readings.with-humidity > .scale-hum,
      .readings.with-humidity > .slot-hum,
      .header-right {
        padding-left: 11px;
      }

      .reading-head {
        display: flex;
        align-items: flex-end;
        gap: clamp(6px, 2cqi, 14px);
        min-width: 0;
      }
      .value-hum {
        cursor: pointer;
      }
      .status.clickable {
        cursor: pointer;
        border-radius: 8px;
        margin: -4px -6px -2px;
        padding: 4px 6px 4px;
      }
      .status.clickable:active {
        background: rgba(255, 255, 255, 0.12);
      }
      .vent-panel {
        position: absolute;
        inset: 0;
        z-index: 3;
        box-sizing: border-box;
        padding: clamp(12px, 4%, 20px);
        background: rgba(18, 24, 28, 0.97);
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      .vent-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: clamp(0.8rem, 3cqi, 1.1rem);
        font-weight: 500;
      }
      .vent-head ha-icon {
        --mdc-icon-size: 22px;
        opacity: 0.8;
      }
      .vent-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow-y: auto;
        min-height: 0;
      }
      .vent-row {
        display: flex;
        align-items: baseline;
        gap: 8px;
      }
      .vent-row .dot {
        transform: translateY(-1px);
      }
      .vent-body {
        min-width: 0;
        line-height: 1.25;
      }
      .vent-title {
        font-size: clamp(0.7rem, 2.6cqi, 0.95rem);
      }
      .vent-detail,
      .vent-fine {
        font-size: clamp(0.62rem, 2.2cqi, 0.82rem);
        opacity: 0.75;
      }
      .vent-fine {
        padding-left: 17px;
      }
      .status {
        min-width: 0;
        flex: 1 1 auto;
        padding-bottom: 2px;
        line-height: 1.2;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      }
      .status-main,
      .air-quality {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        font-size: clamp(0.66rem, 2.5cqi, 0.95rem);
        font-weight: 500;
      }
      .status-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .status-sub {
        min-height: 1.2em;
        padding-left: 15px;
        font-size: clamp(0.6rem, 2.1cqi, 0.8rem);
        opacity: 0.85;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dot {
        flex: 0 0 auto;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
      }

      .scale-row {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: clamp(4px, 1cqi, 7px);
        cursor: pointer;
      }
      .scale-average {
        flex: 0 0 auto;
        min-width: 3.4em;
        text-align: right;
        font-size: clamp(0.66rem, 2.3cqi, 0.88rem);
        font-weight: 500;
        line-height: 1.1;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      }
      .scale-tick {
        position: absolute;
        top: -4px;
        bottom: -4px;
        width: 2px;
        border-radius: 1px;
        background: rgba(255, 255, 255, 0.85);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
        transform: translateX(-50%);
        transition: left 0.6s ease;
      }
      .scale {
        position: relative;
        flex: 1 1 auto;
        height: 4px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.2);
      }
      .scale-band {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: 2px;
        background: rgba(143, 227, 176, 0.8);
      }
      .scale-marker {
        position: absolute;
        top: 50%;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.3);
        transform: translate(-50%, -50%);
        transition: left 0.6s ease;
      }

      /* Vertical rule separating the temperature block from the humidity block */
      .reading-sep {
        width: 1px;
        align-self: stretch;
        justify-self: center;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.04),
          rgba(255, 255, 255, 0.28) 30%,
          rgba(255, 255, 255, 0.28) 78%,
          rgba(255, 255, 255, 0.04)
        );
      }
      .range-slot {
        min-width: 0;
        display: flex;
      }
      .humidity-big {
        font-size: clamp(1.4rem, 7cqi, 2.8rem);
        opacity: 0.94;
      }
      .humidity-big .unit {
        font-size: clamp(0.8rem, 3cqi, 1.5rem);
      }

      .range-row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
        gap: clamp(8px, 2.2cqi, 18px);
        box-sizing: border-box;
        width: 100%;
        margin-top: clamp(6px, 1.5cqi, 11px);
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
      }
      .range-group {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
        min-width: 0;
        cursor: pointer;
        line-height: 1.2;
      }
      .range-label {
        display: flex;
        align-items: center;
        gap: 3px;
        max-width: 100%;
        min-width: 0;
        font-size: clamp(0.5rem, 1.8cqi, 0.68rem);
        text-transform: uppercase;
        letter-spacing: 0.3px;
        opacity: 0.85;
      }
      .range-label .range-arrow {
        flex: 0 0 auto;
        opacity: 0.85;
        font-size: 1.05em;
      }
      .range-label .range-area {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .range-val {
        margin-top: 1px;
        font-size: clamp(0.8rem, 2.6cqi, 1.05rem);
        font-weight: 300;
        white-space: nowrap;
      }

      .header-right {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .air-quality {
        cursor: pointer;
        line-height: normal;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      }
      .header-state {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        margin-left: auto;
        text-align: right;
      }
      .main-icon {
        --mdc-icon-size: clamp(22px, 7cqi, 36px);
        width: clamp(22px, 7cqi, 36px);
        height: clamp(22px, 7cqi, 36px);
        filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));
        margin-bottom: 4px;
      }
      .state-label {
        font-size: clamp(0.7rem, 3cqi, 1rem);
        font-weight: 300;
        opacity: 0.9;
        text-shadow: 0 1px 2px rgba(0,0,0,0.3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .spacer {
        flex: 1;
        min-height: 0;
      }

      .metrics-row {
        display: block;
        flex: 0 0 auto;
        min-height: 0;
        margin-top: clamp(8px, 2cqi, 14px);
        margin-bottom: 6px;
      }
      /* Same column rhythm as .graph-row so controls and graphs line up */
      .footer-metrics {
        display: grid;
        gap: 8px;
        align-items: center;
        width: 100%;
      }
      .footer-metrics.one-col {
        grid-template-columns: 1fr;
      }
      .footer-metrics.two-cols {
        grid-template-columns: 1fr 1fr;
      }
      /* Same width as the graph tile below, content centred cleanly in equal columns */
      .footer-metrics > .targets {
        justify-self: stretch;
        width: 100%;
        box-sizing: border-box;
      }
      .footer-metrics > .targets > .divider {
        margin: 0;
      }
      
      .name {
        font-size: clamp(0.8rem, 3.5cqi, 1.1rem);
        font-weight: 500;
        text-shadow: 0 1px 2px rgba(0,0,0,0.3);
        opacity: 0.9;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }

      .targets {
        display: grid;
        align-items: center;
        justify-items: center;
        column-gap: 4px;
        background: rgba(0,0,0,0.26);
        border-radius: 20px;
        padding: 8px clamp(6px, 2.5%, 12px);
        backdrop-filter: blur(4px);
        flex: 0 0 auto;
        max-width: 100%;
        overflow: hidden;
      }
      .targets.three-slots {
        grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr) 1px minmax(0, 1fr);
      }
      .targets.two-slots {
        grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr);
      }
      .target-group {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        min-width: 0;
        width: 100%;
      }
      .target-icon-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        width: clamp(18px, 3.4cqi, 28px);
        height: clamp(18px, 3.4cqi, 28px);
        min-width: clamp(14px, 2.5cqi, 18px);
        flex: 0 0 auto;
        align-self: center;
        justify-self: center;
      }
      .target-label {
        font-size: clamp(0.55rem, 2cqi, 0.7rem);
        text-transform: uppercase;
        opacity: 0.7;
        text-align: center;
      }
      .target-val {
        font-size: clamp(0.75rem, 2.4cqi, 0.95rem);
        font-weight: 400;
        white-space: nowrap;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
      }
      /* Same fade-out rule as .reading-sep, so every separator matches */
      .divider {
        width: 1px;
        height: 30px;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.04),
          rgba(255, 255, 255, 0.28) 30%,
          rgba(255, 255, 255, 0.28) 78%,
          rgba(255, 255, 255, 0.04)
        );
        margin: 0 12px;
      }
      .bubble-icon {
        --mdc-icon-size: clamp(14px, 2.6cqi, 18px);
        width: clamp(14px, 2.6cqi, 18px);
        height: clamp(14px, 2.6cqi, 18px);
        display: block;
        line-height: 1;
        opacity: 0.95;
      }
      .bubble-icon.active-mode-icon {
        animation: pulse-glow 1.5s ease-in-out infinite;
      }
      .bubble-icon.active-mode-icon.heating {
        color: #ffc27a;
        filter: drop-shadow(0 0 3px rgba(255, 152, 0, 0.6));
      }
      .bubble-icon.active-mode-icon.cooling {
        color: #81d4fa;
        filter: drop-shadow(0 0 3px rgba(33, 150, 243, 0.6));
        animation-name: pulse-glow-cool;
      }
      :host([lite]) .hot-water-bubble.active {
        background: #b8561c;
      }
      .hot-water-bubble {
        flex-shrink: 0;
        cursor: pointer;
      }
      @keyframes pulse-glow {
        0%, 100% {
          opacity: 1;
          filter: drop-shadow(0 0 3px rgba(255, 152, 0, 0.6));
        }
        50% {
          opacity: 0.7;
          filter: drop-shadow(0 0 6px rgba(255, 152, 0, 0.8));
        }
      }
      @keyframes pulse-glow-cool {
        0%, 100% {
          opacity: 1;
          filter: drop-shadow(0 0 3px rgba(33, 150, 243, 0.6));
        }
        50% {
          opacity: 0.7;
          filter: drop-shadow(0 0 6px rgba(129, 212, 250, 0.85));
        }
      }
      .target-chip {
        font-weight: 400;
        font-size: clamp(0.75rem, 2.4cqi, 0.95rem);
      }

      .graph-row {
        display: grid;
        gap: 8px;
        margin-top: 0;
      }
      .graph-row.one-col {
        grid-template-columns: 1fr;
      }
      .graph-row.two-cols {
        grid-template-columns: 1fr 1fr;
      }
      .graph-tile {
        cursor: pointer;
        background: rgba(0, 0, 0, 0.26);
        border-radius: 12px;
        padding: 9px 11px;
        backdrop-filter: blur(4px);
        min-width: 0;
      }
      .graph-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
      }
      .graph-title {
        font-size: clamp(0.56rem, 1.8cqi, 0.7rem);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        opacity: 0.72;
      }
      .graph-value {
        font-size: clamp(0.7rem, 2.1cqi, 0.9rem);
        font-weight: 450;
        white-space: nowrap;
      }
      .graph-body {
        margin-top: 5px;
        height: 52px;
        position: relative;
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
        row-gap: 4px;
        min-height: 0;
      }
      .graph-body .graph-canvas {
        width: 100%;
        height: 100%;
        min-height: 28px;
        display: block;
      }
      .graph-grid {
        stroke: rgba(255, 255, 255, 0.14);
        stroke-width: 0.6;
        shape-rendering: crispEdges;
      }
      .sparkline {
        fill: none;
        stroke-width: 1.7;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }
      .sparkline-fill {
        stroke: none;
      }
      .sparkline-dot {
        stroke: rgba(0, 0, 0, 0.35);
        stroke-width: 0.6;
      }
      .heating-graph .sparkline {
        stroke: #ffd59a;
      }
      .heating-graph .sparkline-fill {
        fill: rgba(255, 183, 77, 0.2);
      }
      .heating-graph .sparkline-dot {
        fill: #ffd59a;
      }
      .tank-graph .sparkline {
        stroke: #9ad9ff;
      }
      .tank-graph .sparkline-fill {
        fill: rgba(79, 195, 247, 0.2);
      }
      .tank-graph .sparkline-dot {
        fill: #9ad9ff;
      }
      .graph-scale {
        margin-top: 2px;
        display: flex;
        justify-content: space-between;
        font-size: clamp(0.64rem, 1.92cqi, 0.78rem);
        font-weight: 520;
        opacity: 0.76;
        line-height: 1.1;
      }
      .graph-scale span {
        white-space: nowrap;
      }
      .graph-empty {
        font-size: clamp(0.6rem, 1.8cqi, 0.72rem);
        opacity: 0.75;
        line-height: 50px;
        text-align: center;
      }

      /* Narrow cards: everything in one column */
      @container (max-width: 320px) {
        .readings.with-humidity {
          display: flex;
          flex-direction: column;
          align-items: stretch;
        }
        .readings.with-humidity > .reading-sep {
          width: auto;
          height: 1px;
          margin: 10px 0 6px;
          background: rgba(255, 255, 255, 0.22);
        }
        .readings.with-humidity > *,
        .header-right {
          padding-left: 0 !important;
          padding-right: 0 !important;
        }
        .footer-metrics.two-cols,
        .graph-row.two-cols {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `, liteStyles];
  }
}

// Register Custom Element
if (!customElements.get("slick-simple-climate-card")) {
  customElements.define("slick-simple-climate-card", SimpleClimateCard);
}

class SimpleClimateCardEditor extends LitElement {
  hass!: HomeAssistant;
  _config!: SimpleClimateCardConfig;
  
  static get properties() { return { hass: {}, _config: {} }; }
  setConfig(config: SimpleClimateCardConfig) { this._config = config; }
  
  _valueChanged(ev: CustomEvent) { 
    const newConfig = { ...this._config, ...ev.detail.value };
    const event = new CustomEvent("config-changed", {
      detail: { config: newConfig },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }

  render() { 
      // Minimal editor
      if (!this.hass || !this._config) return html``;
      
      const schema = [
        { name: "entity", label: "Entity", selector: { entity: { domain: "climate" } } },
         { name: "name", label: "Name", selector: { text: {} } },
        { name: "lite", label: "Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)", selector: { boolean: {} } },
        { name: "hot_water_entity", label: "Hot Water Entity", selector: { entity: { domain: "water_heater" } } },
        { name: "hot_water_active_entity", label: "Hot Water Active Entity", selector: { entity: {} } },
        { name: "show_heating_graph", label: "Show Heating 24h Graph", selector: { boolean: {} } },
        { name: "heating_graph_entity", label: "Heating Graph Entity (optional)", selector: { entity: {} } },
        { name: "show_hot_water_graph", label: "Show Hot Water 24h Graph", selector: { boolean: {} } },
        { name: "hot_water_graph_entity", label: "Hot Water Graph Entity (optional)", selector: { entity: {} } },
        { name: "show_activity_bands", label: "Shade Heating / Hot Water Periods in Graphs (default on)", selector: { boolean: {} } },
        { name: "heating_active_entity", label: "Heating Active Entity (optional, default: hvac_action)", selector: { entity: {} } },
        { name: "humidity_entity", label: "Humidity Entity (optional, default: climate current_humidity)", selector: { entity: { domain: "sensor" } } },
        { name: "show_humidity", label: "Show Humidity next to Temperature (default on)", selector: { boolean: {} } },
        { name: "show_min_max", label: "Show House Min / Max Sub-Status (default on)", selector: { boolean: {} } },
        { name: "show_min_max_area", label: "Show Room Name in Min / Max (default on)", selector: { boolean: {} } },
        { name: "indoor_temperature_entity", label: "Room Temperature Group (average in the bar, members for min / max)", selector: { entity: { domain: "sensor" } } },
        { name: "indoor_humidity_entity", label: "Room Humidity Group (average in the bar, members for min / max)", selector: { entity: { domain: "sensor" } } },
        { name: "temperature_sensors", label: "Temperature Sensors for Min / Max (optional explicit list)", selector: { entity: { domain: "sensor", multiple: true } } },
        { name: "humidity_sensors", label: "Humidity Sensors for Min / Max (optional explicit list)", selector: { entity: { domain: "sensor", multiple: true } } },
        { name: "air_quality_entity", label: "Air Quality Score or Group (0-100, higher is better)", selector: { entity: { domain: "sensor" } } },
        { name: "ventilation_entities", label: "Ventilation Needed (one boolean per room)", selector: { entity: { domain: ["input_boolean", "binary_sensor"], multiple: true } } },
        { name: "ventilation_advice_entities", label: "Ventilation Advice (optional; found automatically)", selector: { entity: { domain: ["input_text", "sensor"], multiple: true } } },
        { name: "humidity_low", label: "Dry below % (default 40)", selector: { number: { min: 0, max: 100, mode: "box" } } },
        { name: "humidity_high", label: "Humid above % (default 65)", selector: { number: { min: 0, max: 100, mode: "box" } } },
        { name: "humidity_critical", label: "Flagged room urgent from % (default 80)", selector: { number: { min: 0, max: 100, mode: "box" } } },
        { name: "humidity_temperature_correction", label: "Convert room humidity to the climate temperature (average and ventilation)", selector: { boolean: {} } },
        { name: "temperature_span", label: "Full colour at ° outside target (default 3)", selector: { number: { min: 0.5, max: 10, step: 0.5, mode: "box" } } }
      ];

      return html`
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${schema}
          .computeLabel=${(s: any) => s.label}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `; 
  } 
}

if (!customElements.get("slick-simple-climate-card-editor")) {
  customElements.define("slick-simple-climate-card-editor", SimpleClimateCardEditor);
}

// Register
window.customCards = window.customCards || [];
window.customCards.push({ 
    type: "slick-simple-climate-card", 
    name: "Slick Simple Climate", 
    preview: true,
    description: "A clean climate card with dynamic gradients." 
});
