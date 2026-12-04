/**
 * Wind Compass Card
 * @version 0.3.0
 */

import { LitElement, html, css, type PropertyValues } from 'lit';
import type {
  HomeAssistant,
  WindCompassCardConfig,
  BucketData,
  HistoryState,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';

const CARD_VERSION = "0.3.0";
const HISTORY_WINDOW_MS = 24 * 60 * 60 * 1000;
const HISTORY_CACHE_MS = 5 * 60 * 1000;

console.info(
  `%c WIND-COMPASS-CARD %c ${CARD_VERSION} `,
  'color: white; background: #607d8b; font-weight: 700;',
  'color: #607d8b; background: white; font-weight: 700;'
);

type WindLevel = 'calm' | 'moderate' | 'strong' | 'warn' | 'alert';

interface WindSurface {
  base: string;
  primaryGlow: string;
  primaryOpacity: number;
  accentGlow: string;
  accentOpacity: number;
  dotColor: string;
}

const WIND_SURFACES: Record<WindLevel, WindSurface> = {
  calm: {
    base: '#1f3340',
    primaryGlow: '#2c6c82',
    primaryOpacity: 0.62,
    accentGlow: '#245263',
    accentOpacity: 0.35,
    dotColor: '#8fe3b0',
  },
  moderate: {
    base: '#1d364c',
    primaryGlow: '#2f7da3',
    primaryOpacity: 0.72,
    accentGlow: '#2c5d85',
    accentOpacity: 0.48,
    dotColor: '#7cb5ff',
  },
  strong: {
    base: '#1c324a',
    primaryGlow: '#3b82b8',
    primaryOpacity: 0.78,
    accentGlow: '#4d6ea8',
    accentOpacity: 0.58,
    dotColor: '#5be3d8',
  },
  warn: {
    base: '#3e3326',
    primaryGlow: '#c47b27',
    primaryOpacity: 0.76,
    accentGlow: '#91561c',
    accentOpacity: 0.58,
    dotColor: '#ffd56b',
  },
  alert: {
    base: '#4a2026',
    primaryGlow: '#cf3c32',
    primaryOpacity: 0.82,
    accentGlow: '#9e2822',
    accentOpacity: 0.68,
    dotColor: '#ff8a7a',
  },
};

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function compassLabelForDeg(deg: number, isDe: boolean): string {
  const dirsDe = ['N', 'NNO', 'NO', 'ONO', 'O', 'OSO', 'SO', 'SSO', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const dirsEn = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const idx = Math.round(normalizeDeg(deg) / 22.5) % 16;
  return (isDe ? dirsDe : dirsEn)[idx];
}

export class WindCompassCard extends LitElement {
  hass!: HomeAssistant;
  config!: WindCompassCardConfig;

  private _bucketSize = 5;
  private _bucketCount = 72;
  private _historyData: BucketData[] = [];
  private _historyFetchedAt = 0;
  private _historyFetchInFlight = false;
  private _entityIds = new Set<string>();
  private _lastValidValues = new Map<string, number>();

  // Continuous unwrapped display angle so crossing North (355° -> 5°) never spins backwards
  private _displayAvgDeg: number | null = null;

  // Responsive layout state
  private _resizeObserver?: ResizeObserver;
  private _width = 0;
  private _height = 0;

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
      _historyData: { state: true },
      _width: { state: true },
      _height: { state: true },
    };
  }

  static getConfigElement() {
    return document.createElement('slick-wind-compass-editor');
  }

  static getStubConfig(): WindCompassCardConfig {
    return {
      type: 'custom:slick-wind-compass-card',
      title: 'Wind',
      direction_entity: '',
      speed_entity: '',
      max_speed: 60,
      show_history: true,
    };
  }

  getCardSize(): number {
    return 3;
  }

  getGridOptions() {
    return {
      rows: 3,
      columns: 6,
      min_rows: 2,
      min_columns: 3,
    };
  }

  getLayoutOptions() {
    return {
      grid_rows: 3,
      grid_columns: 2,
      grid_min_rows: 2,
      grid_min_columns: 1,
    };
  }

  setConfig(config: WindCompassCardConfig) {
    if (!config) throw new Error('Invalid configuration');

    const newConfig: WindCompassCardConfig = {
      title: 'Wind',
      bucket_size: 5,
      warn_multiplier: 0.9,
      max_speed: 30,
      simple_mode: false,
      show_history: true,
      ...config,
    };

    if (newConfig.bucket_size !== undefined && typeof newConfig.bucket_size !== 'number') {
      throw new Error('bucket_size must be a number');
    }
    if (newConfig.max_speed !== undefined && typeof newConfig.max_speed !== 'number') {
      throw new Error('max_speed must be a number');
    }
    if (newConfig.warn_multiplier !== undefined && typeof newConfig.warn_multiplier !== 'number') {
      throw new Error('warn_multiplier must be a number');
    }

    const entitiesChanged =
      !this.config ||
      this.config.direction_entity !== newConfig.direction_entity ||
      this.config.speed_entity !== newConfig.speed_entity;

    this.config = newConfig;
    this._entityIds = collectConfigEntityIds(this.config);
    this._recalcBuckets(entitiesChanged);
  }

  private _recalcBuckets(forceReset = false) {
    let reqBucketSize = this.config?.bucket_size !== undefined ? Number(this.config.bucket_size) : 5;
    if (!Number.isFinite(reqBucketSize) || reqBucketSize < 1) reqBucketSize = 5;
    if (reqBucketSize > 90) reqBucketSize = 90;
    reqBucketSize = Math.round(reqBucketSize);

    while (360 % reqBucketSize !== 0) {
      reqBucketSize++;
    }

    if (forceReset || this._bucketSize !== reqBucketSize || this._historyData.length !== Math.floor(360 / reqBucketSize)) {
      this._bucketSize = reqBucketSize;
      this._bucketCount = Math.floor(360 / this._bucketSize);
      this._historyData = Array.from({ length: this._bucketCount }, () => ({ duration: 0, totalSpeed: 0 }));
      this._historyFetchedAt = 0;
    }
  }

  private _onVisibilityChange = () => {
    if (!document.hidden && this.isConnected && this.hass && this.config) {
      this._maybeFetchHistory();
    }
  };

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    this._resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = Math.round(entry.contentRect.width);
        const nextH = Math.round(entry.contentRect.height);
        if (nextW <= 0 || nextH <= 0) continue;

        const prevMode = this._layoutMode(this._width, this._height);
        const nextMode = this._layoutMode(nextW, nextH);
        if (this._width === 0 || prevMode !== nextMode || Math.abs(nextW - this._width) >= 18) {
          this._width = nextW;
          this._height = nextH;
        }
      }
    });
    this._resizeObserver.observe(this);
  }

  disconnectedCallback() {
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    this._resizeObserver?.disconnect();
    this._resizeObserver = undefined;
    super.disconnectedCallback();
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return hasRelevantChange(changedProps, this.hass, this._entityIds);
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    if (this.hass && this.config && !document.hidden) {
      this._maybeFetchHistory();
    }
  }

  private _layoutMode(w: number, h: number): 'tiny' | 'small' | 'large' {
    if (h > 0 && (h < 120 || w < 200)) return 'tiny';
    if (h > 0 && h < 185) return 'small';
    return 'large';
  }

  // --- NUMERIC HELPERS (with last-valid-value caching) ---

  private _readNumeric(entityId?: string, fallback?: number): number | undefined {
    if (!entityId) return fallback;
    const stateObj = this.hass?.states?.[entityId];
    if (stateObj) {
      const parsed = parseFloat(String(stateObj.state));
      if (Number.isFinite(parsed)) {
        this._lastValidValues.set(entityId, parsed);
        return parsed;
      }
    }
    return this._lastValidValues.get(entityId) ?? fallback;
  }

  private _updateUnwrappedAvgDeg(rawAvgDeg: number): number {
    const target = normalizeDeg(rawAvgDeg);
    if (this._displayAvgDeg === null) {
      this._displayAvgDeg = target;
      return target;
    }

    const currentNorm = normalizeDeg(this._displayAvgDeg);
    const delta = ((target - currentNorm + 540) % 360) - 180;
    let next = this._displayAvgDeg + delta;

    // Keep within [-90, 450] so the [-270, 630] rendered tape always has >= 180° margin
    if (next < -90) next += 360;
    if (next > 450) next -= 360;

    this._displayAvgDeg = next;
    return next;
  }

  // --- 24H HISTORY FETCH (supports minimal_response compact keys) ---

  private _entryTime(entry: any): number {
    const raw = entry.last_changed || entry.last_updated || entry.lc || entry.lu;
    if (typeof raw === 'number') return raw < 1e12 ? raw * 1000 : raw;
    return new Date(raw).getTime();
  }

  private _maybeFetchHistory(): void {
    if (this.config.show_history === false) return;
    if (!this.config.direction_entity || !this.config.speed_entity) return;
    if (this._historyFetchInFlight) return;
    if (Date.now() - this._historyFetchedAt < HISTORY_CACHE_MS) return;

    void this._fetchHistory(this.config.direction_entity, this.config.speed_entity);
  }

  private async _fetchHistory(dirEntity: string, speedEntity: string): Promise<void> {
    if (!this.hass || typeof this.hass.callApi !== 'function') return;

    this._historyFetchInFlight = true;
    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - HISTORY_WINDOW_MS);

    try {
      const entities = dirEntity === speedEntity ? [dirEntity] : [dirEntity, speedEntity];
      const history = await this.hass.callApi<HistoryState[][]>(
        'GET',
        `history/period/${startTime.toISOString()}?filter_entity_id=${encodeURIComponent(entities.join(','))}&end_time=${endTime.toISOString()}&minimal_response&no_attributes`
      );

      if (Array.isArray(history) && history.length > 0) {
        const findSeries = (id: string) =>
          history.find((arr) => arr.length > 0 && ((arr[0] as any).entity_id === id)) || [];

        const dirHist = findSeries(dirEntity) || (history.length === 1 ? history[0] : []);
        const speedHist = dirEntity === speedEntity ? dirHist : findSeries(speedEntity);

        if (dirHist.length > 0 && speedHist.length > 0) {
          this._processHistoryData(dirHist, speedHist, endTime.getTime());
        }
      }
      this._historyFetchedAt = Date.now();
    } catch (err) {
      console.error('WindCompass: History fetch failed', err);
      this._historyFetchedAt = Date.now() - (HISTORY_CACHE_MS - 60000); // retry in 1 min
    } finally {
      this._historyFetchInFlight = false;
    }
  }

  private _processHistoryData(dirData: HistoryState[], speedData: HistoryState[], endMs: number): void {
    const parseSamples = (arr: HistoryState[]) =>
      arr
        .map((entry) => ({
          time: this._entryTime(entry),
          value: parseFloat(String((entry as any).state ?? (entry as any).s)),
        }))
        .filter((s) => Number.isFinite(s.time) && Number.isFinite(s.value));

    const dirSamples = parseSamples(dirData);
    const speedSamples = parseSamples(speedData);
    if (!dirSamples.length || !speedSamples.length) return;

    const buckets: BucketData[] = Array.from({ length: this._bucketCount }, () => ({
      duration: 0,
      totalSpeed: 0,
    }));

    let speedIdx = 0;
    for (let i = 0; i < dirSamples.length; i++) {
      const sample = dirSamples[i];
      const nextTime = i + 1 < dirSamples.length ? dirSamples[i + 1].time : endMs;
      const durationMin = Math.max(0, (nextTime - sample.time) / 60000);
      if (durationMin <= 0) continue;

      while (speedIdx + 1 < speedSamples.length && speedSamples[speedIdx + 1].time <= sample.time) {
        speedIdx++;
      }

      const speedVal = Math.max(0, speedSamples[speedIdx].value);
      const deg = normalizeDeg(sample.value);
      const bucketIndex = Math.min(
        this._bucketCount - 1,
        Math.floor((deg / 360) * this._bucketCount)
      );

      buckets[bucketIndex].duration += durationMin;
      buckets[bucketIndex].totalSpeed += speedVal * durationMin;
    }

    this._historyData = buckets;
  }

  // --- INTERACTION ---

  private _openMoreInfo(entityId?: string, event?: Event): void {
    event?.stopPropagation();
    const target = entityId || this.config?.speed_entity || this.config?.direction_entity;
    if (!target) return;

    this.dispatchEvent(new CustomEvent('hass-more-info', {
      bubbles: true,
      composed: true,
      detail: { entityId: target },
    }));
  }

  private _handleKeyDown(event: KeyboardEvent, entityId?: string): void {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this._openMoreInfo(entityId, event);
  }

  // --- WIND LEVEL & STATUS ---

  private _resolveWindLevel(
    speed: number,
    gust: number,
    maxSpeed: number,
    minLimit: number | null,
    warnMultiplier: number
  ): WindLevel {
    const peak = Math.max(speed, gust);
    if (minLimit !== null && peak >= minLimit) return 'alert';
    if (minLimit !== null && peak >= minLimit * warnMultiplier) return 'warn';

    const ratio = maxSpeed > 0 ? speed / maxSpeed : 0;
    if (ratio >= 0.65 || gust >= maxSpeed * 0.8) return 'strong';
    if (ratio >= 0.25 || speed >= 12) return 'moderate';
    return 'calm';
  }

  private _windStatusText(level: WindLevel, speed: number, isDe: boolean): string {
    switch (level) {
      case 'alert':
        return isDe ? 'Limit erreicht' : 'Limit reached';
      case 'warn':
        return isDe ? 'Warnung' : 'Warning';
      case 'strong':
        return isDe ? 'Stark' : 'Strong';
      case 'moderate':
        return isDe ? 'Mäßig' : 'Moderate';
      case 'calm':
      default:
        return speed < 3 ? (isDe ? 'Windstill' : 'Calm') : (isDe ? 'Ruhig' : 'Light');
    }
  }

  // --- RENDERING ---

  private _renderTapeItems(minLimit: number | null, warnMultiplier: number, isDe: boolean) {
    let maxDur = 0;
    let maxBucketAvgSpeed = 0;

    if (this.config.show_history !== false) {
      for (const b of this._historyData) {
        if (b.duration > 0) {
          if (b.duration > maxDur) maxDur = b.duration;
          const avg = b.totalSpeed / b.duration;
          if (avg > maxBucketAvgSpeed) maxBucketAvgSpeed = avg;
        }
      }
    }
    if (maxDur <= 0) maxDur = 1;
    if (maxBucketAvgSpeed <= 0) maxBucketAvgSpeed = 1;

    const warnThreshold = minLimit !== null ? minLimit * warnMultiplier : null;
    const cardinals: Record<number, string> = isDe
      ? { 0: 'N', 90: 'O', 180: 'S', 270: 'W' }
      : { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };
    const intercardinals: Record<number, string> = isDe
      ? { 45: 'NO', 135: 'SO', 225: 'SW', 315: 'NW' }
      : { 45: 'NE', 135: 'SE', 225: 'SW', 315: 'NW' };

    const items = [];
    const slotPct = (this._bucketSize / 360) * 100;

    // 900° span [-270, 630] guarantees >= 180° visible margin for any display angle in [-90, 450]
    for (let deg = -270; deg <= 630; deg += this._bucketSize) {
      const leftPct = (deg / 360) * 100;
      const norm = normalizeDeg(deg);

      // 1. Histogram bar
      if (this.config.show_history !== false) {
        const bucketIdx = Math.floor(norm / this._bucketSize);
        const data = this._historyData[bucketIdx];
        if (data && data.duration > 0) {
          const avgSpeed = data.totalSpeed / data.duration;
          const heightPct = Math.max(8, (avgSpeed / maxBucketAvgSpeed) * 62);
          const freqRatio = data.duration / maxDur;
          const isAlertBar = minLimit !== null && avgSpeed >= minLimit;
          const isWarnBar = !isAlertBar && warnThreshold !== null && avgSpeed >= warnThreshold;
          const barClass = isAlertBar ? 'hist-alert' : isWarnBar ? 'hist-warn' : 'hist-normal';
          const opacity = isAlertBar || isWarnBar ? 0.95 : (0.3 + freqRatio * 0.65);

          items.push(html`
            <div
              class="hist-bar ${barClass}"
              style="left: calc(${leftPct.toFixed(3)}% + 1px); width: max(2px, calc(${slotPct.toFixed(3)}% - 2px)); height: ${heightPct.toFixed(1)}%; opacity: ${opacity.toFixed(2)};"
            ></div>
          `);
        }
      }

      // 2. Labels & ticks
      if (norm % 90 === 0) {
        items.push(html`
          <span class="compass-label cardinal" style="left: ${leftPct.toFixed(3)}%;">${cardinals[norm]}</span>
        `);
      } else if (norm % 45 === 0) {
        items.push(html`
          <span class="compass-label intercardinal" style="left: ${leftPct.toFixed(3)}%;">${intercardinals[norm]}</span>
          <span class="compass-tick tick-med" style="left: ${leftPct.toFixed(3)}%;"></span>
        `);
      } else if (norm % 15 === 0) {
        items.push(html`
          <span class="compass-tick tick-min" style="left: ${leftPct.toFixed(3)}%;"></span>
        `);
      }
    }

    return items;
  }

  render() {
    if (!this.config) return html``;

    const dirEntity = this.config.direction_entity;
    const instantDirEntity = this.config.instant_direction_entity || dirEntity;
    const speedEntity = this.config.speed_entity;
    const gustEntity = this.config.gust_entity;
    const raffEntity = this.config.raffstore_limit_entity;
    const rolloEntity = this.config.rollo_limit_entity;

    const maxSpeed = this.config.max_speed && this.config.max_speed > 0 ? this.config.max_speed : 30;
    const warnMultiplier = this.config.warn_multiplier !== undefined ? Number(this.config.warn_multiplier) : 0.9;

    const avgDegRaw = this._readNumeric(dirEntity, 0) ?? 0;
    const instDegRaw = this._readNumeric(instantDirEntity, avgDegRaw) ?? avgDegRaw;
    const speedVal = this._readNumeric(speedEntity);
    const currentSpeed = speedVal ?? 0;
    const currentGust = this._readNumeric(gustEntity, 0) ?? 0;
    const limitRaff = this._readNumeric(raffEntity, 0) ?? 0;
    const limitRollo = this._readNumeric(rolloEntity, 0) ?? 0;

    const unit = this.hass?.states?.[speedEntity]?.attributes?.unit_of_measurement || 'km/h';
    const isDe = (this.hass?.language || navigator.language || 'de').toLowerCase().startsWith('de');

    const displayAvgDeg = this._updateUnwrappedAvgDeg(avgDegRaw);
    const diffDeg = ((normalizeDeg(instDegRaw) - normalizeDeg(avgDegRaw) + 540) % 360) - 180;

    const limits = [limitRaff, limitRollo].filter((l) => l > 0);
    const minLimit = limits.length > 0 ? Math.min(...limits) : null;

    const level = this._resolveWindLevel(currentSpeed, currentGust, maxSpeed, minLimit, warnMultiplier);
    const surface = WIND_SURFACES[level];
    const statusText = this._windStatusText(level, currentSpeed, isDe);

    const speedPct = Math.min(100, Math.max(0, (currentSpeed / maxSpeed) * 100));
    const gustPct = Math.min(100, Math.max(0, (currentGust / maxSpeed) * 100));
    const raffPct = limitRaff > 0 ? Math.min(100, (limitRaff / maxSpeed) * 100) : null;
    const rolloPct = limitRollo > 0 ? Math.min(100, (limitRollo / maxSpeed) * 100) : null;

    const layoutMode = this._layoutMode(this._width, this._height);
    const isTiny = layoutMode === 'tiny';
    const isSmall = layoutMode === 'small';
    const isSimple = Boolean(this.config.simple_mode);

    const cardinalText = compassLabelForDeg(avgDegRaw, isDe);
    const degRounded = Math.round(normalizeDeg(avgDegRaw));
    const tapeOffsetPct = -(displayAvgDeg / 360) * 100;
    const markerLeftPct = 50 + (diffDeg / 360) * 100;

    return html`
      <ha-card
        class="wind-card ${layoutMode} ${isSimple ? 'simple-mode' : ''} level-${level}"
        role="button"
        tabindex="0"
        aria-label="${this.config.title || 'Wind'}"
        @click=${(ev: Event) => this._openMoreInfo(speedEntity || dirEntity, ev)}
        @keydown=${(ev: KeyboardEvent) => this._handleKeyDown(ev, speedEntity || dirEntity)}
      >
        <div class="bg-layer" style="background-color: ${surface.base};">
          <div
            class="glow glow-primary"
            style="background-color: ${surface.primaryGlow}; opacity: ${surface.primaryOpacity};"
          ></div>
          <div
            class="glow glow-accent"
            style="background-color: ${surface.accentGlow}; opacity: ${surface.accentOpacity};"
          ></div>
        </div>

        <div class="container">
          ${!isTiny && !isSimple ? html`
            <div class="header">
              <div class="title">${this.config.title || 'Wind'}</div>
              <div class="header-right">
                <div
                  class="metric-pill"
                  title="${isDe ? 'Windrichtung' : 'Wind direction'}"
                  @click=${(ev: Event) => this._openMoreInfo(dirEntity, ev)}
                >
                  <ha-icon icon="mdi:compass-outline"></ha-icon>
                  <span>${cardinalText} · ${degRounded}°</span>
                </div>
                <div class="wind-status">
                  <span class="dot" style="background: ${surface.dotColor};"></span>
                  <span class="status-label">${statusText}</span>
                </div>
              </div>
            </div>
          ` : ''}

          ${isSimple ? html`
            <div class="simple-top">
              <div class="speed-reading">
                <span class="speed-val">${speedVal !== undefined ? Math.round(currentSpeed) : '--'}</span>
                <span class="speed-unit">${unit}</span>
                ${currentGust > 0 ? html`
                  <span class="gust-badge">(${Math.round(currentGust)})</span>
                ` : ''}
              </div>
              <div class="metric-pill">
                <span class="dot mini-dot" style="background: ${surface.dotColor};"></span>
                <span>${cardinalText} · ${degRounded}°</span>
              </div>
            </div>
          ` : ''}

          <!-- Linear Compass Tape Panel -->
          <div
            class="compass-panel"
            @click=${(ev: Event) => this._openMoreInfo(dirEntity, ev)}
          >
            <div class="compass-viewport">
              <div class="compass-center-line"></div>
              <div class="compass-marker" style="left: ${markerLeftPct.toFixed(2)}%;"></div>
              <div class="compass-tape" style="transform: translateX(${tapeOffsetPct.toFixed(3)}%);">
                ${this._renderTapeItems(minLimit, warnMultiplier, isDe)}
              </div>
            </div>
          </div>

          ${!isSimple ? html`
            <div class="speed-section" @click=${(ev: Event) => this._openMoreInfo(speedEntity, ev)}>
              <div class="speed-bar-track">
                ${currentGust > currentSpeed ? html`
                  <div class="speed-bar-gust" style="width: ${gustPct.toFixed(1)}%;"></div>
                ` : ''}
                <div class="speed-bar-fill fill-${level}" style="width: ${speedPct.toFixed(1)}%;"></div>
                ${raffPct !== null ? html`
                  <div
                    class="limit-marker marker-raff ${Math.max(currentSpeed, currentGust) >= limitRaff ? 'breached' : ''}"
                    style="left: ${raffPct.toFixed(1)}%;"
                    title="Raffstore: ${Math.round(limitRaff)} ${unit}"
                  ></div>
                ` : ''}
                ${rolloPct !== null ? html`
                  <div
                    class="limit-marker marker-rollo ${Math.max(currentSpeed, currentGust) >= limitRollo ? 'breached' : ''}"
                    style="left: ${rolloPct.toFixed(1)}%;"
                    title="Rollo: ${Math.round(limitRollo)} ${unit}"
                  ></div>
                ` : ''}
              </div>

              <div class="speed-footer">
                <div class="speed-meta">
                  ${currentGust > 0 ? html`
                    <div class="meta-chip" @click=${(ev: Event) => this._openMoreInfo(gustEntity, ev)}>
                      <span class="meta-key">${isDe ? 'Böen' : 'Gust'}</span>
                      <span class="meta-val">${Math.round(currentGust)} ${unit}</span>
                    </div>
                  ` : ''}
                  ${!isTiny && !isSmall && limitRaff > 0 ? html`
                    <div
                      class="meta-chip ${Math.max(currentSpeed, currentGust) >= limitRaff ? 'chip-alert' : ''}"
                      @click=${(ev: Event) => this._openMoreInfo(raffEntity, ev)}
                    >
                      <span class="meta-key">Raff</span>
                      <span class="meta-val">${Math.round(limitRaff)}</span>
                    </div>
                  ` : ''}
                  ${!isTiny && !isSmall && limitRollo > 0 ? html`
                    <div
                      class="meta-chip ${Math.max(currentSpeed, currentGust) >= limitRollo ? 'chip-alert' : ''}"
                      @click=${(ev: Event) => this._openMoreInfo(rolloEntity, ev)}
                    >
                      <span class="meta-key">Rollo</span>
                      <span class="meta-val">${Math.round(limitRollo)}</span>
                    </div>
                  ` : ''}
                </div>

                <div class="speed-reading">
                  <span class="speed-val">${speedVal !== undefined ? Math.round(currentSpeed) : '--'}</span>
                  <span class="speed-unit">${unit}</span>
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      </ha-card>
    `;
  }

  static get styles() {
    return css`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        isolation: isolate;
      }

      ha-card.wind-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        box-sizing: border-box;
        background: transparent;
        color: #ffffff;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        cursor: pointer;
        container-type: inline-size;
      }

      ha-card.wind-card:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.8);
        outline-offset: 2px;
      }

      /* Surface & radial glow masks (aligned with SimpleClimate / EnergyFlow / Weather) */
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
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.22));
      }
      .glow {
        position: absolute;
        inset: 0;
        transition: background-color 1s ease, opacity 1s ease;
      }
      .glow-primary {
        -webkit-mask-image: radial-gradient(72% 64% at 18% 8%, #000 12%, transparent 100%);
        mask-image: radial-gradient(72% 64% at 18% 8%, #000 12%, transparent 100%);
      }
      .glow-accent {
        -webkit-mask-image: radial-gradient(68% 58% at 88% 94%, #000 10%, transparent 100%);
        mask-image: radial-gradient(68% 58% at 88% 94%, #000 10%, transparent 100%);
      }

      .container {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: clamp(12px, 4cqi, 18px);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: clamp(8px, 2.4cqi, 12px);
        min-height: 0;
        overflow: hidden;
      }

      /* Header */
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex: 0 0 auto;
        min-width: 0;
      }
      .title {
        font-size: clamp(0.78rem, 3.4cqi, 1.05rem);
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
        margin-left: auto;
        min-width: 0;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.24);
        font-size: clamp(0.6rem, 2.2cqi, 0.74rem);
        font-weight: 400;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .metric-pill ha-icon {
        --mdc-icon-size: clamp(12px, 2.8cqi, 14px);
        width: clamp(12px, 2.8cqi, 14px);
        height: clamp(12px, 2.8cqi, 14px);
        opacity: 0.8;
      }
      .wind-status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: clamp(0.66rem, 2.4cqi, 0.84rem);
        font-weight: 500;
        white-space: nowrap;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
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

      /* Compass Glass Panel */
      .compass-panel {
        flex: 1 1 auto;
        min-height: 54px;
        border-radius: 14px;
        background: rgba(0, 0, 0, 0.22);
        padding: 4px 0;
        box-sizing: border-box;
        overflow: hidden;
        position: relative;
      }
      .compass-viewport {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(to right, transparent, #000 11%, #000 89%, transparent);
        mask-image: linear-gradient(to right, transparent, #000 11%, #000 89%, transparent);
      }
      .compass-tape {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 50%;
        width: 100%;
        transition: transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
        will-change: transform;
      }

      .compass-center-line {
        position: absolute;
        left: 50%;
        bottom: 0;
        width: 1.5px;
        height: 14px;
        transform: translateX(-50%);
        background: rgba(255, 255, 255, 0.48);
        border-radius: 1px;
        z-index: 4;
        pointer-events: none;
      }

      .compass-marker {
        position: absolute;
        top: 0;
        width: 2px;
        height: 6px;
        background: #ff7b6b;
        border-radius: 1px;
        transform: translateX(-50%);
        z-index: 10;
        transition: left 0.55s cubic-bezier(0.25, 0.1, 0.25, 1);
        pointer-events: none;
      }
      .compass-marker::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 4.5px solid transparent;
        border-right: 4.5px solid transparent;
        border-top: 5.5px solid #ff7b6b;
      }

      .compass-label {
        position: absolute;
        transform: translateX(-50%);
        line-height: 1;
        user-select: none;
        pointer-events: none;
        z-index: 3;
      }
      .compass-label.cardinal {
        top: 16px;
        font-size: clamp(0.75rem, 3.6cqi, 1.05rem);
        font-weight: 500;
        color: rgba(255, 255, 255, 0.92);
        letter-spacing: 0.04em;
      }
      .compass-label.intercardinal {
        top: 18px;
        font-size: clamp(0.54rem, 2.2cqi, 0.68rem);
        font-weight: 400;
        color: rgba(255, 255, 255, 0.45);
        letter-spacing: 0.03em;
      }

      .compass-tick {
        position: absolute;
        top: 34px;
        width: 1px;
        border-radius: 0.5px;
        background: rgba(255, 255, 255, 0.32);
        z-index: 2;
        pointer-events: none;
      }
      .compass-tick.tick-med {
        height: 9px;
        opacity: 0.55;
      }
      .compass-tick.tick-min {
        height: 5px;
        opacity: 0.26;
      }

      /* 24h Histogram Bars */
      .hist-bar {
        position: absolute;
        bottom: 0;
        border-radius: 3px 3px 0 0;
        pointer-events: none;
        z-index: 1;
        transition: height 0.4s ease, opacity 0.3s ease;
      }
      .hist-bar.hist-normal {
        background: linear-gradient(to top, rgba(91, 227, 216, 0.55), #7cb5ff);
      }
      .hist-bar.hist-warn {
        background: linear-gradient(to top, rgba(255, 183, 101, 0.65), #ffd56b);
      }
      .hist-bar.hist-alert {
        background: linear-gradient(to top, rgba(255, 91, 79, 0.75), #ff8a7a);
      }

      /* Speed Bar + Reading Footer */
      .speed-section {
        display: flex;
        flex-direction: column;
        gap: clamp(6px, 1.8cqi, 10px);
        flex: 0 0 auto;
      }
      .speed-bar-track {
        position: relative;
        width: 100%;
        height: 6px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 3px;
        overflow: visible;
      }
      .speed-bar-gust {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.28);
        border-radius: 3px;
        transition: width 0.5s ease;
      }
      .speed-bar-fill {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        border-radius: 3px;
        transition: width 0.5s ease;
      }
      .speed-bar-fill.fill-calm,
      .speed-bar-fill.fill-moderate,
      .speed-bar-fill.fill-strong {
        background: linear-gradient(90deg, #5be3d8 0%, #7cb5ff 100%);
      }
      .speed-bar-fill.fill-warn {
        background: linear-gradient(90deg, #ffb765 0%, #ffd56b 100%);
      }
      .speed-bar-fill.fill-alert {
        background: linear-gradient(90deg, #ff5b4f 0%, #ff8a7a 100%);
      }

      .limit-marker {
        position: absolute;
        top: -4px;
        bottom: -4px;
        width: 2px;
        border-radius: 1px;
        background: rgba(255, 255, 255, 0.85);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
        transform: translateX(-50%);
        pointer-events: none;
        z-index: 5;
      }
      .limit-marker.marker-raff {
        background: #ffd56b;
      }
      .limit-marker.marker-rollo {
        background: #ff8a7a;
      }
      .limit-marker.breached {
        box-shadow: 0 0 6px rgba(255, 138, 122, 0.9);
      }

      .speed-footer {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 8px;
        min-width: 0;
      }
      .speed-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .meta-chip {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.24);
        font-size: clamp(0.58rem, 2.1cqi, 0.72rem);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .meta-chip.chip-alert {
        background: rgba(255, 91, 79, 0.34);
        color: #ffd6d2;
      }
      .meta-key {
        text-transform: uppercase;
        letter-spacing: 0.03em;
        opacity: 0.68;
      }
      .meta-val {
        font-weight: 500;
        opacity: 0.95;
      }

      .speed-reading {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
        flex: 0 0 auto;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
        font-variant-numeric: tabular-nums;
      }
      .speed-val {
        font-size: clamp(1.7rem, 10cqi, 3rem);
        font-weight: 200;
        line-height: 0.96;
        letter-spacing: -0.03em;
      }
      .speed-unit {
        font-size: clamp(0.75rem, 3.2cqi, 1.05rem);
        font-weight: 300;
        opacity: 0.78;
      }
      .gust-badge {
        font-size: clamp(0.72rem, 3cqi, 0.95rem);
        font-weight: 300;
        opacity: 0.72;
        margin-left: 2px;
      }

      /* Simple Mode */
      .simple-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex: 0 0 auto;
      }
      ha-card.simple-mode .speed-val {
        font-size: clamp(1.6rem, 11cqi, 2.6rem);
      }

      /* Small & Tiny Modes */
      ha-card.small .container {
        padding: 10px 14px;
        gap: 6px;
      }
      ha-card.small .speed-val {
        font-size: clamp(1.5rem, 9cqi, 2.2rem);
      }
      ha-card.tiny .container {
        padding: 8px 10px;
        gap: 6px;
      }
      ha-card.tiny .compass-panel {
        min-height: 44px;
      }
      ha-card.tiny .speed-val {
        font-size: clamp(1.35rem, 11cqi, 1.9rem);
      }
    `;
  }
}

if (!customElements.get('slick-wind-compass-card')) {
  customElements.define('slick-wind-compass-card', WindCompassCard);
}

class WindCompassEditor extends LitElement {
  hass!: HomeAssistant;
  _config!: WindCompassCardConfig;

  static get properties() {
    return {
      hass: { attribute: false },
      _config: { state: true },
    };
  }

  setConfig(config: WindCompassCardConfig) {
    this._config = config;
  }

  _valueChanged(ev: CustomEvent) {
    if (!this._config || !this.hass) return;
    const newConfig = {
      ...this._config,
      ...ev.detail.value,
    };

    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: newConfig },
      bubbles: true,
      composed: true,
    }));
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const schema = [
      { name: 'title', label: 'Titel', selector: { text: {} } },
      { name: 'direction_entity', label: 'Windrichtung (Durchschnitt, °)', selector: { entity: { domain: 'sensor' } } },
      { name: 'instant_direction_entity', label: 'Windrichtung (Aktuell, optional)', selector: { entity: { domain: 'sensor' } } },
      { name: 'speed_entity', label: 'Windgeschwindigkeit', selector: { entity: { domain: 'sensor' } } },
      { name: 'gust_entity', label: 'Windböen (optional)', selector: { entity: { domain: 'sensor' } } },
      { name: 'max_speed', label: 'Skala Maximum', selector: { number: { mode: 'box', min: 1 } } },
      { name: 'raffstore_limit_entity', label: 'Raffstore-Limit (optional)', selector: { entity: { domain: ['sensor', 'input_number', 'number'] } } },
      { name: 'rollo_limit_entity', label: 'Rollo-Limit (optional)', selector: { entity: { domain: ['sensor', 'input_number', 'number'] } } },
      { name: 'warn_multiplier', label: 'Warnschwelle (z. B. 0.9 = 90 %)', selector: { number: { mode: 'box', min: 0.1, max: 1, step: 0.05 } } },
      { name: 'bucket_size', label: 'Historien-Raster (Grad, z. B. 5 oder 10)', selector: { number: { mode: 'box', min: 5, max: 45, step: 5 } } },
      { name: 'show_history', label: '24h-Windhistorie anzeigen', selector: { boolean: {} } },
      { name: 'simple_mode', label: 'Kompakt-Modus (Simple Mode)', selector: { boolean: {} } },
    ];

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${schema}
        .computeLabel=${(s: any) => s.label || s.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }
}

if (!customElements.get('slick-wind-compass-editor')) {
  customElements.define('slick-wind-compass-editor', WindCompassEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'slick-wind-compass-card',
  name: 'Slick Wind Compass',
  preview: true,
  description: 'Slick linear wind direction compass with 24h history, gust bar, and blind limit alerts.',
});
