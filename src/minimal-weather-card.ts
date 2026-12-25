/**
 * Mini Weather Card
 * @version 0.3.0
 */

import { LitElement, html, css, type PropertyValues } from 'lit';
import { applyLite, blendFlat, liteStyles } from './lite';
import type {
  HomeAssistant,
  MiniWeatherCardConfig,
  ForecastData,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';

const CARD_VERSION = "0.3.0";
const FORECAST_FALLBACK_POLL_MS = 15 * 60 * 1000;

console.info(
  `%c MINI-WEATHER-CARD %c ${CARD_VERSION} `,
  'color: white; background: #2980b9; font-weight: 700;',
  'color: #2980b9; background: white; font-weight: 700;'
);

// ----------------------------------------------------------------------
// SURFACE & SEMANTIC COLOR SYSTEM (aligned with SimpleClimate & EnergyFlow)
// ----------------------------------------------------------------------

type TimeOfDay = 'night' | 'dawn' | 'morning' | 'day' | 'afternoon' | 'dusk';
type WeatherTone = 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'fog';

interface WeatherSurface {
  base: string;
  skyGlow: string;
  skyOpacity: number;
  accentGlow: string;
  accentOpacity: number;
}

const CONDITION_ICONS: Record<string, string> = {
  'sunny': 'mdi:weather-sunny',
  'clear-night': 'mdi:weather-night',
  'partlycloudy': 'mdi:weather-partly-cloudy',
  'cloudy': 'mdi:weather-cloudy',
  'rainy': 'mdi:weather-rainy',
  'pouring': 'mdi:weather-pouring',
  'fog': 'mdi:weather-fog',
  'hail': 'mdi:weather-hail',
  'snowy': 'mdi:weather-snowy',
  'snowy-rainy': 'mdi:weather-snowy-rainy',
  'lightning': 'mdi:weather-lightning',
  'lightning-rainy': 'mdi:weather-lightning-rainy',
  'windy': 'mdi:weather-windy',
  'windy-variant': 'mdi:weather-windy-variant',
  'exceptional': 'mdi:alert-circle-outline',
};

const CONDITION_LABELS_DE: Record<string, string> = {
  'sunny': 'Sonnig',
  'clear-night': 'Klar',
  'partlycloudy': 'Teilw. bewölkt',
  'cloudy': 'Bewölkt',
  'rainy': 'Regen',
  'pouring': 'Starkregen',
  'fog': 'Nebel',
  'hail': 'Hagel',
  'snowy': 'Schnee',
  'snowy-rainy': 'Schneeregen',
  'lightning': 'Gewitter',
  'lightning-rainy': 'Gewitter & Regen',
  'windy': 'Windig',
  'windy-variant': 'Stürmisch',
  'exceptional': 'Unwetter',
};

const CONDITION_LABELS_EN: Record<string, string> = {
  'sunny': 'Sunny',
  'clear-night': 'Clear',
  'partlycloudy': 'Partly cloudy',
  'cloudy': 'Cloudy',
  'rainy': 'Rainy',
  'pouring': 'Pouring',
  'fog': 'Fog',
  'hail': 'Hail',
  'snowy': 'Snowy',
  'snowy-rainy': 'Sleet',
  'lightning': 'Lightning',
  'lightning-rainy': 'Thunderstorm',
  'windy': 'Windy',
  'windy-variant': 'Windy',
  'exceptional': 'Exceptional',
};

const CONDITION_DOT_COLORS: Record<WeatherTone, string> = {
  clear: '#ffd56b',
  cloudy: '#b6c9d9',
  rain: '#7cb5ff',
  storm: '#b49cff',
  snow: '#7ce8ff',
  fog: '#cfd8dc',
};

function getTimeOfDayFromSun(elevation: number, rising: boolean): TimeOfDay {
  if (elevation < -10) return 'night';
  if (elevation < 2) return rising ? 'dawn' : 'dusk';
  if (elevation < 18) return rising ? 'morning' : 'afternoon';
  return 'day';
}

function getWeatherTone(condition: string): WeatherTone {
  switch (condition) {
    case 'lightning':
    case 'lightning-rainy':
    case 'exceptional':
      return 'storm';
    case 'rainy':
    case 'pouring':
      return 'rain';
    case 'snowy':
    case 'snowy-rainy':
    case 'hail':
      return 'snow';
    case 'fog':
      return 'fog';
    case 'cloudy':
    case 'windy':
    case 'windy-variant':
      return 'cloudy';
    default:
      return 'clear';
  }
}

function getWeatherSurface(timeOfDay: TimeOfDay, tone: WeatherTone, tempC?: number): WeatherSurface {
  // Muted dark-ambient surfaces that maintain >= 4.5:1 contrast with white text
  const clearByTime: Record<TimeOfDay, { base: string; sky: string; skyOp: number }> = {
    night:     { base: '#182334', sky: '#2d4b7d', skyOp: 0.72 },
    dawn:      { base: '#2b3047', sky: '#c46b3b', skyOp: 0.78 },
    morning:   { base: '#1e4a6e', sky: '#308bc2', skyOp: 0.74 },
    day:       { base: '#1d527c', sky: '#3692cc', skyOp: 0.76 },
    afternoon: { base: '#244b6d', sky: '#bf7939', skyOp: 0.70 },
    dusk:      { base: '#2c2946', sky: '#a84d5e', skyOp: 0.76 },
  };

  let base = clearByTime[timeOfDay].base;
  let skyGlow = clearByTime[timeOfDay].sky;
  let skyOpacity = clearByTime[timeOfDay].skyOp;
  let accentGlow = 'transparent';
  let accentOpacity = 0;

  if (tone === 'cloudy') {
    base = timeOfDay === 'night' ? '#1c2630' : '#31414e';
    skyGlow = timeOfDay === 'night' ? '#2e4154' : '#4e677a';
    skyOpacity = 0.62;
  } else if (tone === 'fog') {
    base = timeOfDay === 'night' ? '#202930' : '#37444c';
    skyGlow = '#5c6f7a';
    skyOpacity = 0.58;
  } else if (tone === 'rain') {
    base = timeOfDay === 'night' ? '#17232f' : '#223747';
    skyGlow = '#2a5a78';
    skyOpacity = 0.68;
    accentGlow = '#237299';
    accentOpacity = 0.62;
  } else if (tone === 'storm') {
    base = '#23243b';
    skyGlow = '#5a409c';
    skyOpacity = 0.74;
    accentGlow = '#3b4a8c';
    accentOpacity = 0.65;
  } else if (tone === 'snow') {
    base = timeOfDay === 'night' ? '#1a2938' : '#263f54';
    skyGlow = '#488db0';
    skyOpacity = 0.68;
    accentGlow = '#5aa8c9';
    accentOpacity = 0.52;
  }

  // Subtle thermal accent at bottom-left for frost or heat when not overridden by rain/storm
  if (tempC !== undefined && Number.isFinite(tempC)) {
    if (tempC <= 0 && accentOpacity === 0) {
      accentGlow = '#3e8fb5';
      accentOpacity = 0.45;
    } else if (tempC >= 28 && tone === 'clear') {
      accentGlow = '#b5562b';
      accentOpacity = 0.52;
    }
  }

  return { base, skyGlow, skyOpacity, accentGlow, accentOpacity };
}

// ----------------------------------------------------------------------
// MAIN CARD
// ----------------------------------------------------------------------
export class MiniWeatherCard extends LitElement {
  hass!: HomeAssistant;
  config!: MiniWeatherCardConfig;
  private _forecast: ForecastData[] | null = null;
  private _forecastKey = '';
  private _activeMode: 'daily' | 'hourly' = 'daily';
  private _cardHeight = 0;
  private _cardWidth = 0;
  private _resizeObserver?: ResizeObserver;
  private _forecastInterval?: number;
  private _forecastUnsub?: () => void;
  private _forecastRequestToken = 0;
  /** Whether the weather entity was available when the feed was last set up. */
  private _feedEntityReady = false;
  private _entityIds = new Set<string>();
  private _lastValidValues = new Map<string, number>();
  private _lastTimeOfDay: TimeOfDay = 'day';

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
      _forecast: { state: true },
      _activeMode: { state: true },
      _cardWidth: { state: true },
      _cardHeight: { state: true },
    };
  }

  static getConfigElement() {
    return document.createElement("slick-minimal-weather-card-editor");
  }

  static getStubConfig(hass: HomeAssistant): MiniWeatherCardConfig {
    let entity = "";
    if (hass?.states) {
      const weatherEntities = Object.keys(hass.states).filter((id) => id.startsWith("weather."));
      if (weatherEntities.length > 0) entity = weatherEntities[0];
    }
    return {
      type: 'custom:slick-minimal-weather-card',
      entity,
      title: "Wetter",
      mode: "daily",
      show_forecast: true,
      show_details: true,
    };
  }

  getCardSize() {
    return 3;
  }

  /**
   * Sections grid (12 columns). HA multiplies the legacy getLayoutOptions
   * values by 3, so grid_min_columns: 3 would forbid anything below 9 columns.
   * Below ~6 columns the card switches to its small/tiny layouts.
   */
  getGridOptions() {
    return {
      rows: 4,
      columns: 12,
      min_rows: 2,
      min_columns: 3,
    };
  }

  /** Legacy fallback for HA versions without getGridOptions (4-column grid). */
  getLayoutOptions() {
    return {
      grid_rows: 4,
      grid_columns: 6,
      grid_min_rows: 2,
      grid_min_columns: 3,
    };
  }

  private _onVisibilityChange = () => {
    if (document.hidden) {
      this._clearPollTimer();
    } else if (this.isConnected && !this._forecastUnsub && this.hass && this.config) {
      void this._setupForecastFeed();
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

        const prevMode = this._layoutMode(this._cardWidth, this._cardHeight);
        const nextMode = this._layoutMode(nextW, nextH);
        const significantChange =
          this._cardWidth === 0 ||
          prevMode !== nextMode ||
          Math.abs(nextW - this._cardWidth) >= 14 ||
          Math.abs(nextH - this._cardHeight) >= 8;

        if (significantChange) {
          this._cardWidth = nextW;
          this._cardHeight = nextH;
        }
      }
    });
    this._resizeObserver.observe(this);

    if (this.hass && this.config) {
      void this._setupForecastFeed();
    }
  }

  disconnectedCallback() {
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    this._resizeObserver?.disconnect();
    this._resizeObserver = undefined;
    this._teardownForecastFeed();
    super.disconnectedCallback();
  }

  setConfig(config: MiniWeatherCardConfig) {
    if (!config) throw new Error("Invalid configuration");

    const newConfig: MiniWeatherCardConfig = {
      title: "Wetter",
      mode: "daily",
      sun_entity: "sun.sun",
      show_forecast: true,
      show_details: true,
      ...config,
    };

    if (newConfig.mode && !['daily', 'hourly'].includes(newConfig.mode)) {
      throw new Error(`Invalid mode: ${newConfig.mode}. Expected 'daily' or 'hourly'.`);
    }

    const modeChanged = !this.config || this.config.mode !== newConfig.mode;
    const entityChanged = !this.config || this.config.entity !== newConfig.entity;

    this.config = newConfig;
    applyLite(this, newConfig);
    if (modeChanged) {
      this._activeMode = newConfig.mode || 'daily';
    }

    this._entityIds = collectConfigEntityIds(this.config);
    if (this.config.sun_entity) {
      this._entityIds.add(this.config.sun_entity);
    }

    if (entityChanged || modeChanged) {
      this._forecast = null;
      this._forecastKey = '';
      if (this.isConnected && this.hass) {
        void this._setupForecastFeed();
      }
    }
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (!hasRelevantChange(changedProps, this.hass, this._entityIds)) {
      return false;
    }

    // Ignore sun.sun azimuth/elevation micro-updates that do not change the time-of-day bucket
    if (changedProps.size === 1 && changedProps.has('hass')) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (oldHass && this.hass && oldHass.localize === this.hass.localize && oldHass.themes === this.hass.themes) {
        const sunId = this.config?.sun_entity || 'sun.sun';
        let nonSunChanged = false;
        for (const id of this._entityIds) {
          if (id === sunId) continue;
          if (oldHass.states[id] !== this.hass.states[id]) {
            nonSunChanged = true;
            break;
          }
        }
        if (!nonSunChanged) {
          const nextTod = this._resolveTimeOfDay();
          if (nextTod === this._lastTimeOfDay) {
            return false;
          }
        }
      }
    }

    return true;
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    this._lastTimeOfDay = this._resolveTimeOfDay();

    // After a Home Assistant restart the entity is missing or unavailable for a
    // while and the server-side forecast subscription is gone: subscribe again
    // as soon as it is back.
    const entityReady = this._isEntityReady();
    if (!entityReady) {
      this._feedEntityReady = false;
    } else if (!this._feedEntityReady && this.isConnected) {
      void this._setupForecastFeed();
      return;
    }

    const isFirstHass = changedProps.has('hass') && !changedProps.get('hass');
    if ((isFirstHass || changedProps.has('config') || changedProps.has('_activeMode')) && this.isConnected && this.hass && this.config) {
      const expectedKey = `${this.config.entity || ''}:${this._activeMode}`;
      if (this._forecastKey !== expectedKey) {
        void this._setupForecastFeed();
      }
    }
  }

  // ----------------------------------------------------------------------
  // FORECAST FEED (WebSocket push subscription with WS/REST fallback)
  // ----------------------------------------------------------------------

  private _isEntityReady(): boolean {
    const state = this.hass?.states[this.config?.entity || '']?.state;
    return state !== undefined && state !== 'unavailable';
  }

  private _clearPollTimer(): void {
    if (this._forecastInterval !== undefined) {
      window.clearInterval(this._forecastInterval);
      this._forecastInterval = undefined;
    }
  }

  private _teardownForecastFeed(): void {
    this._clearPollTimer();
    if (this._forecastUnsub) {
      try {
        // After a reconnect the server may no longer know this subscription
        void Promise.resolve(this._forecastUnsub() as unknown).catch(() => undefined);
      } catch {
        // ignore unsubscribe errors on closed sockets
      }
      this._forecastUnsub = undefined;
    }
  }

  private async _setupForecastFeed(): Promise<void> {
    this._teardownForecastFeed();

    const entityId = this.config?.entity;
    const mode = this._activeMode || 'daily';
    const key = `${entityId || ''}:${mode}`;
    this._forecastKey = key;
    this._feedEntityReady = this._isEntityReady();

    if (!this.hass || !entityId || this.config?.show_forecast === false) {
      this._forecast = [];
      return;
    }

    const stateObj = this.hass.states[entityId];
    if (!stateObj) {
      this._forecast = [];
      return;
    }

    const requestToken = ++this._forecastRequestToken;

    // 1. Prefer modern Home Assistant WebSocket push subscription (zero polling!)
    const subscribeMessage = this.hass.connection?.subscribeMessage;
    if (typeof subscribeMessage === 'function') {
      try {
        const unsub = await subscribeMessage.call(
          this.hass.connection,
          (event: any) => {
            if (requestToken !== this._forecastRequestToken) return;
            const entries = this._normalizeForecast(event?.forecast);
            if (entries.length > 0 || this._forecast === null) {
              this._forecast = entries;
            }
          },
          {
            type: 'weather/subscribe_forecast',
            forecast_type: mode,
            entity_id: entityId,
          }
        );

        if (requestToken !== this._forecastRequestToken) {
          if (typeof unsub === 'function') unsub();
          return;
        }

        if (typeof unsub === 'function') {
          this._forecastUnsub = unsub;
          return;
        }
      } catch {
        // Integration or older HA version may not support subscribe_forecast; fall through
      }
    }

    // 2. Fallback: one-shot fetch (callWS -> REST callApi -> legacy attribute) + gentle 15m poll
    await this._fetchForecastOnce(entityId, mode, requestToken);
    if (requestToken === this._forecastRequestToken && this.isConnected && !document.hidden) {
      this._clearPollTimer();
      this._forecastInterval = window.setInterval(() => {
        if (!document.hidden && this.config?.entity) {
          void this._fetchForecastOnce(this.config.entity, this._activeMode, this._forecastRequestToken);
        }
      }, FORECAST_FALLBACK_POLL_MS);
    }
  }

  private async _fetchForecastOnce(entityId: string, mode: 'daily' | 'hourly', requestToken: number): Promise<void> {
    if (!this.hass) return;
    const stateObj = this.hass.states[entityId];
    const legacyForecast = mode === 'daily'
      ? this._normalizeForecast(stateObj?.attributes?.forecast)
      : [];

    // Try WebSocket call_service first
    if (typeof this.hass.callWS === 'function') {
      try {
        const wsResp = await this.hass.callWS<any>({
          type: 'call_service',
          domain: 'weather',
          service: 'get_forecasts',
          service_data: { type: mode },
          target: { entity_id: entityId },
          return_response: true,
        });
        if (requestToken !== this._forecastRequestToken) return;
        const parsed = this._normalizeForecast(this._extractForecastResponse(wsResp, entityId));
        if (parsed.length > 0) {
          this._forecast = parsed;
          return;
        }
      } catch {
        // Fall through to REST API
      }
    }

    // Try REST API
    if (typeof this.hass.callApi === 'function') {
      try {
        const response = await this.hass.callApi<any>(
          'POST',
          'services/weather/get_forecasts?return_response',
          { entity_id: entityId, type: mode }
        );
        if (requestToken !== this._forecastRequestToken) return;
        const parsed = this._normalizeForecast(this._extractForecastResponse(response, entityId));
        this._forecast = parsed.length > 0 ? parsed : legacyForecast;
        return;
      } catch (err) {
        console.error('MiniWeatherCard: Forecast fetch failed', err);
      }
    }

    if (requestToken === this._forecastRequestToken) {
      this._forecast = legacyForecast;
    }
  }

  private _toOptionalNumber(value: unknown): number | undefined {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string' && value.trim() !== '') {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) return parsed;
    }
    return undefined;
  }

  private _normalizeForecast(entries: unknown): ForecastData[] {
    if (!Array.isArray(entries)) return [];

    const out: ForecastData[] = [];
    for (const entry of entries) {
      if (!entry || typeof entry !== 'object') continue;
      const item = entry as Record<string, unknown>;
      const datetime = typeof item.datetime === 'string' ? item.datetime : null;
      if (!datetime) continue;

      const normalized: ForecastData = {
        datetime,
        condition: typeof item.condition === 'string' ? item.condition : '',
      };

      const temperature = this._toOptionalNumber(item.temperature);
      const tempMax = this._toOptionalNumber(item.temp_max);
      const tempLow = this._toOptionalNumber(item.templow);
      const tempMin = this._toOptionalNumber(item.temp_min);
      const precipitation = this._toOptionalNumber(item.precipitation);
      const precipProb = this._toOptionalNumber(item.precipitation_probability);
      const windSpeed = this._toOptionalNumber(item.wind_speed);
      const humidity = this._toOptionalNumber(item.humidity);

      if (temperature !== undefined) normalized.temperature = temperature;
      if (tempMax !== undefined) normalized.temp_max = tempMax;
      if (tempLow !== undefined) normalized.templow = tempLow;
      if (tempMin !== undefined) normalized.temp_min = tempMin;
      if (precipitation !== undefined) normalized.precipitation = precipitation;
      if (precipProb !== undefined) normalized.precipitation_probability = precipProb;
      if (windSpeed !== undefined) normalized.wind_speed = windSpeed;
      if (humidity !== undefined) normalized.humidity = humidity;

      out.push(normalized);
    }
    return out;
  }

  private _extractForecastResponse(response: any, entityId: string): unknown {
    if (response?.response?.[entityId]?.forecast) {
      return response.response[entityId].forecast;
    }
    if (response?.service_response?.[entityId]?.forecast) {
      return response.service_response[entityId].forecast;
    }
    if (response?.[entityId]?.forecast) {
      return response[entityId].forecast;
    }
    if (Array.isArray(response)) {
      for (const item of response) {
        if (item?.service_response?.[entityId]?.forecast) {
          return item.service_response[entityId].forecast;
        }
        if (item?.[entityId]?.forecast) {
          return item[entityId].forecast;
        }
      }
    }
    return [];
  }

  // ----------------------------------------------------------------------
  // DATA & METRIC HELPERS
  // ----------------------------------------------------------------------

  private _layoutMode(w: number, h: number): 'tiny' | 'small' | 'large' {
    if (h > 0 && (h < 120 || w < 185)) return 'tiny';
    if (h > 0 && h < 200) return 'small';
    return 'large';
  }

  private _getNumericSensorOrFallback(sensorId: string | undefined, fallback: unknown, cacheKey: string): number | undefined {
    if (sensorId && this.hass?.states?.[sensorId]) {
      const val = this._toOptionalNumber(this.hass.states[sensorId].state);
      if (val !== undefined) {
        this._lastValidValues.set(cacheKey, val);
        return val;
      }
    }
    const fb = this._toOptionalNumber(fallback);
    if (fb !== undefined) {
      this._lastValidValues.set(cacheKey, fb);
      return fb;
    }
    return this._lastValidValues.get(cacheKey);
  }

  private _getCurrentTemperature(): number | undefined {
    const stateObj = this.config?.entity ? this.hass?.states?.[this.config.entity] : undefined;
    return this._getNumericSensorOrFallback(
      this.config?.temp_sensor,
      stateObj?.attributes?.temperature,
      'temp'
    );
  }

  private _isFahrenheit(): boolean {
    const stateObj = this.config?.entity ? this.hass?.states?.[this.config.entity] : undefined;
    const entityUnit = stateObj?.attributes?.temperature_unit;
    const sensorUnit = this.config?.temp_sensor
      ? this.hass?.states?.[this.config.temp_sensor]?.attributes?.unit_of_measurement
      : undefined;
    const sysUnit = this.hass?.config?.unit_system?.temperature;
    const unit = String(sensorUnit || entityUnit || sysUnit || '°C');
    return unit.toUpperCase().includes('F');
  }

  private _toCelsius(value: number | undefined): number | undefined {
    if (value === undefined) return undefined;
    return this._isFahrenheit() ? ((value - 32) * 5) / 9 : value;
  }

  private _resolveTimeOfDay(): TimeOfDay {
    const sunId = this.config?.sun_entity || 'sun.sun';
    const sunEntity = this.hass?.states?.[sunId];
    if (sunEntity?.attributes && typeof sunEntity.attributes.elevation === 'number') {
      return getTimeOfDayFromSun(sunEntity.attributes.elevation, Boolean(sunEntity.attributes.rising));
    }
    return 'day';
  }

  private _getIcon(condition: string): string {
    return CONDITION_ICONS[condition] || 'mdi:weather-cloudy';
  }

  private _localizeCondition(condition: string): string {
    if (!condition) return '';
    if (typeof this.hass?.localize === 'function') {
      const localized = this.hass.localize(`component.weather.entity_component._.state.${condition}`);
      if (localized) return localized;
    }
    const lang = (this.hass?.language || navigator.language || 'de').toLowerCase();
    const table = lang.startsWith('de') ? CONDITION_LABELS_DE : CONDITION_LABELS_EN;
    return table[condition] || condition;
  }

  private _getForecastBounds(entries: ForecastData[]): { min: number; max: number } {
    let min = Infinity;
    let max = -Infinity;

    for (const entry of entries) {
      const high = entry.temperature ?? entry.temp_max;
      const low = entry.templow ?? entry.temp_min;
      if (low !== undefined && low < min) min = low;
      if (high !== undefined && high > max) max = high;
      if (low === undefined && high !== undefined && high < min) min = high;
    }

    if (!Number.isFinite(min)) min = 0;
    if (!Number.isFinite(max)) max = min + 1;
    if (max <= min) max = min + 1;
    return { min, max };
  }

  private _getBarScaleStyles(
    low: number,
    high: number,
    globalMin: number,
    globalMax: number
  ): { windowStyle: string; scaleStyle: string } {
    const safeRange = Math.max(globalMax - globalMin, 0.5);
    const colorMin = this._isFahrenheit() ? 5 : -15;
    const colorMax = this._isFahrenheit() ? 95 : 35;
    const colorRange = colorMax - colorMin;

    const start = Math.min(low, high);
    const end = Math.max(low, high);
    const startPct = Math.min(Math.max(((start - globalMin) / safeRange) * 100, 0), 100);
    const endPct = Math.min(Math.max(((end - globalMin) / safeRange) * 100, startPct), 100);

    const colorStartPct = Math.min(Math.max(((start - colorMin) / colorRange) * 100, 0), 100);
    const colorEndPct = Math.min(Math.max(((end - colorMin) / colorRange) * 100, colorStartPct), 100);
    const colorWidthPct = Math.max(colorEndPct - colorStartPct, 4);
    const scaleWidthPct = (100 / colorWidthPct) * 100;
    const scaleOffsetPct = (colorStartPct / colorWidthPct) * 100;

    return {
      windowStyle: `left:${startPct.toFixed(2)}%;right:${(100 - endPct).toFixed(2)}%`,
      scaleStyle: `width:${scaleWidthPct.toFixed(1)}%;left:-${scaleOffsetPct.toFixed(1)}%`,
    };
  }

  private _isSameLocalDay(date: Date, ref: Date): boolean {
    return (
      date.getFullYear() === ref.getFullYear() &&
      date.getMonth() === ref.getMonth() &&
      date.getDate() === ref.getDate()
    );
  }

  private _formatDayLabel(date: Date, now: Date): string {
    if (Number.isNaN(date.getTime())) return '';
    const lang = (this.hass?.language || navigator.language || 'de').toLowerCase();
    if (this._isSameLocalDay(date, now)) {
      return lang.startsWith('de') ? 'Heute' : 'Today';
    }
    return date.toLocaleDateString(this.hass?.language || navigator.language || 'de-DE', {
      weekday: 'short',
    }).replace(/\.$/, '');
  }

  // ----------------------------------------------------------------------
  // INTERACTIONS
  // ----------------------------------------------------------------------

  private _openMoreInfo(entityId?: string, event?: Event): void {
    event?.stopPropagation();
    const target = entityId || this.config?.entity;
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

  private _toggleMode(event: Event): void {
    event.stopPropagation();
    this._activeMode = this._activeMode === 'daily' ? 'hourly' : 'daily';
  }

  // ----------------------------------------------------------------------
  // RENDERING
  // ----------------------------------------------------------------------

  private _computeMaxForecastRows(layoutMode: 'tiny' | 'small' | 'large'): number {
    if (this.config.show_forecast === false || layoutMode === 'tiny') return 0;
    if (typeof this.config.forecast_rows === 'number' && this.config.forecast_rows >= 0) {
      return Math.floor(this.config.forecast_rows);
    }
    if (this._cardHeight <= 0) return 5;

    const headerEstimate = layoutMode === 'small' ? 88 : 122;
    const available = this._cardHeight - headerEstimate;
    if (available < 34) return 0;
    const rowHeight = layoutMode === 'small' ? 24 : 26;
    return Math.max(0, Math.min(8, Math.floor((available - 12) / rowHeight)));
  }

  private _renderRow(
    entry: ForecastData,
    index: number,
    globalMin: number,
    globalMax: number,
    currentTemp: number | undefined,
    showRainCol: boolean,
    now: Date
  ) {
    const date = new Date(entry.datetime);
    const isHourly = this._activeMode === 'hourly';
    const lang = this.hass?.language || navigator.language || 'de-DE';
    const label = Number.isNaN(date.getTime())
      ? ''
      : isHourly
        ? date.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })
        : this._formatDayLabel(date, now);

    const isToday = !isHourly && index === 0 && !Number.isNaN(date.getTime()) && this._isSameLocalDay(date, now);
    const high = entry.temperature ?? entry.temp_max;
    const low = entry.templow ?? entry.temp_min;
    const precipProb = entry.precipitation_probability;
    const hasRainBadge = showRainCol && precipProb !== undefined && precipProb >= 10;

    if (isHourly) {
      if (high === undefined) return html``;
      const pct = Math.min(Math.max(((high - globalMin) / Math.max(globalMax - globalMin, 0.5)) * 100, 6), 100);
      const barStyles = this._getBarScaleStyles(globalMin, high, globalMin, globalMax);

      return html`
        <div class="forecast-row hourly-row ${showRainCol ? 'with-rain' : ''}">
          <span class="day-name">${label}</span>
          <span class="icon-small"><ha-icon icon="${this._getIcon(entry.condition)}"></ha-icon></span>
          ${showRainCol ? html`
            <span class="rain-prob">${hasRainBadge ? `${Math.round(precipProb!)}%` : ''}</span>
          ` : ''}
          <div class="hourly-bar-wrap">
            <div class="bar-track">
              <div class="bar-fill-window" style="left:0%;right:${(100 - pct).toFixed(2)}%">
                <div class="bar-fill-scale" style="${barStyles.scaleStyle}"></div>
              </div>
            </div>
            <span class="val-high">${Math.round(high)}°</span>
          </div>
        </div>
      `;
    }

    if (high === undefined && low === undefined) return html``;
    const effLow = low ?? high!;
    const effHigh = high ?? low!;
    const barStyles = this._getBarScaleStyles(effLow, effHigh, globalMin, globalMax);
    const safeRange = Math.max(globalMax - globalMin, 0.5);
    const markerPct = isToday && currentTemp !== undefined
      ? Math.min(Math.max(((currentTemp - globalMin) / safeRange) * 100, 2), 98)
      : undefined;

    return html`
      <div class="forecast-row daily-row ${isToday ? 'is-today' : ''} ${showRainCol ? 'with-rain' : ''}">
        <span class="day-name">${label}</span>
        <span class="icon-small"><ha-icon icon="${this._getIcon(entry.condition)}"></ha-icon></span>
        ${showRainCol ? html`
          <span class="rain-prob">${hasRainBadge ? `${Math.round(precipProb!)}%` : ''}</span>
        ` : ''}
        <div class="bars">
          <span class="val-low">${low !== undefined ? `${Math.round(low)}°` : '--'}</span>
          <div class="bar-track">
            <div class="bar-fill-window" style="${barStyles.windowStyle}">
              <div class="bar-fill-scale" style="${barStyles.scaleStyle}"></div>
            </div>
            ${markerPct !== undefined ? html`
              <span class="temp-now-dot" style="left: ${markerPct.toFixed(2)}%;"></span>
            ` : ''}
          </div>
          <span class="val-high">${Math.round(effHigh)}°</span>
        </div>
      </div>
    `;
  }

  render() {
    if (!this.config || !this.hass) return html``;

    const stateObj = this.config.entity ? this.hass.states[this.config.entity] : undefined;
    const condition = stateObj?.state && stateObj.state !== 'unknown' && stateObj.state !== 'unavailable'
      ? stateObj.state
      : '';
    const tone = getWeatherTone(condition);
    const timeOfDay = this._resolveTimeOfDay();
    const currentTemp = this._getCurrentTemperature();
    const surface = getWeatherSurface(timeOfDay, tone, this._toCelsius(currentTemp));

    const layoutMode = this._layoutMode(this._cardWidth, this._cardHeight);
    const isTiny = layoutMode === 'tiny';
    const isSmall = layoutMode === 'small';
    const showDetails = this.config.show_details !== false && !isTiny && (this._cardWidth === 0 || this._cardWidth >= 230);

    const humidity = this._getNumericSensorOrFallback(
      this.config.humidity_sensor,
      stateObj?.attributes?.humidity,
      'humidity'
    );
    const windSpeed = this._getNumericSensorOrFallback(
      this.config.wind_sensor,
      stateObj?.attributes?.wind_speed,
      'wind'
    );
    const windUnit = (this.config.wind_sensor && this.hass.states[this.config.wind_sensor]?.attributes?.unit_of_measurement)
      || stateObj?.attributes?.wind_speed_unit
      || 'km/h';

    const fullForecast = this._forecast || [];
    const maxRows = this._computeMaxForecastRows(layoutMode);
    const visibleForecast = maxRows > 0 ? fullForecast.slice(0, maxRows) : [];
    const showForecastPanel = this.config.show_forecast !== false && maxRows > 0;
    const forecastBounds = this._getForecastBounds(visibleForecast.length ? visibleForecast : fullForecast);

    // High / Low summary for hero
    let todayHigh: number | undefined;
    let todayLow: number | undefined;
    if (fullForecast.length > 0) {
      if (this._activeMode === 'daily') {
        const first = fullForecast[0];
        todayHigh = first.temperature ?? first.temp_max;
        todayLow = first.templow ?? first.temp_min;
      } else {
        const next24 = fullForecast.slice(0, 8);
        const bounds24 = this._getForecastBounds(next24);
        todayHigh = bounds24.max;
        todayLow = bounds24.min;
      }
    }

    const titleText = this.config.title !== undefined
      ? this.config.title
      : (stateObj?.attributes?.friendly_name || 'Wetter');
    const conditionText = this._localizeCondition(condition);
    const dotColor = CONDITION_DOT_COLORS[tone];
    const currentTempText = currentTemp !== undefined ? `${Math.round(currentTemp)}` : '--';
    const showRainCol = (this._cardWidth === 0 || this._cardWidth >= 240)
      && visibleForecast.some((f) => (f.precipitation_probability ?? 0) >= 10);
    const now = new Date();
    const isDe = (this.hass.language || navigator.language || 'de').toLowerCase().startsWith('de');

    return html`
      <ha-card
        class="weather-card ${layoutMode}"
        role="button"
        tabindex="0"
        aria-label="${titleText || 'Wetter'}"
        @click=${(ev: Event) => this._openMoreInfo(this.config.entity, ev)}
        @keydown=${(ev: KeyboardEvent) => this._handleKeyDown(ev, this.config.entity)}
      >
        ${this.config.lite ? html`
          <div class="bg-layer" style="background-color: ${blendFlat(surface.base, surface.skyGlow, surface.skyOpacity * 0.35)};"></div>
        ` : html`
          <div class="bg-layer" style="background-color: ${surface.base};">
            <div
              class="glow glow-sky"
              style="background-color: ${surface.skyGlow}; opacity: ${surface.skyOpacity};"
            ></div>
            <div
              class="glow glow-accent"
              style="background-color: ${surface.accentGlow}; opacity: ${surface.accentOpacity};"
            ></div>
          </div>
        `}

        <div class="container">
          ${!isTiny && (titleText || showDetails) ? html`
            <div class="top-bar">
              ${titleText ? html`<div class="title">${titleText}</div>` : html`<div></div>`}
              <div class="top-pills">
                ${showDetails && humidity !== undefined ? html`
                  <div
                    class="metric-pill"
                    title="Luftfeuchtigkeit"
                    @click=${(ev: Event) => this._openMoreInfo(this.config.humidity_sensor || this.config.entity, ev)}
                  >
                    <ha-icon icon="mdi:water-percent"></ha-icon>
                    <span>${Math.round(humidity)}%</span>
                  </div>
                ` : ''}
                ${showDetails && windSpeed !== undefined && (this._cardWidth === 0 || this._cardWidth >= 295) ? html`
                  <div
                    class="metric-pill"
                    title="Wind"
                    @click=${(ev: Event) => this._openMoreInfo(this.config.wind_sensor || this.config.entity, ev)}
                  >
                    <ha-icon icon="mdi:weather-windy"></ha-icon>
                    <span>${Math.round(windSpeed)} ${windUnit}</span>
                  </div>
                ` : ''}
                ${showForecastPanel ? html`
                  <button
                    type="button"
                    class="metric-pill mode-btn"
                    title="${this._activeMode === 'daily' ? (isDe ? 'Auf stündlich wechseln' : 'Switch to hourly') : (isDe ? 'Auf täglich wechseln' : 'Switch to daily')}"
                    @click=${(ev: Event) => this._toggleMode(ev)}
                  >
                    ${this._activeMode === 'daily' ? (isDe ? 'Tage' : 'Daily') : '24h'}
                  </button>
                ` : ''}
              </div>
            </div>
          ` : ''}

          <div class="hero">
            <div class="hero-left">
              <div
                class="temp-big ${this.config.temp_sensor ? 'interactive-val' : ''}"
                @click=${(ev: Event) => this.config.temp_sensor ? this._openMoreInfo(this.config.temp_sensor, ev) : undefined}
              >
                ${currentTempText}<span class="temp-unit">°</span>
              </div>

              ${!isTiny ? html`
                <div class="hero-status">
                  ${conditionText ? html`
                    <div class="condition-line">
                      <span class="dot" style="background: ${dotColor};"></span>
                      <span class="condition-text">${conditionText}</span>
                    </div>
                  ` : ''}
                  ${todayHigh !== undefined || todayLow !== undefined ? html`
                    <div class="hl-line">
                      ${todayLow !== undefined ? html`<span>↓ ${Math.round(todayLow)}°</span>` : ''}
                      ${todayHigh !== undefined ? html`<span>↑ ${Math.round(todayHigh)}°</span>` : ''}
                    </div>
                  ` : ''}
                </div>
              ` : ''}
            </div>

            <div class="hero-right">
              <ha-icon icon="${this._getIcon(condition)}" class="main-icon"></ha-icon>
              ${isTiny && (todayHigh !== undefined || todayLow !== undefined) ? html`
                <div class="hl-compact">
                  ${todayLow !== undefined ? `${Math.round(todayLow)}°/` : ''}${todayHigh !== undefined ? `${Math.round(todayHigh)}°` : ''}
                </div>
              ` : ''}
            </div>
          </div>

          ${showForecastPanel ? html`
            <div class="forecast-panel ${isSmall ? 'compact' : ''}">
              ${this._forecast === null ? html`
                <div class="loading">${isDe ? 'Lade Vorhersage…' : 'Loading forecast…'}</div>
              ` : visibleForecast.length === 0 ? html`
                <div class="loading">${isDe ? 'Keine Vorhersage' : 'No forecast'}</div>
              ` : visibleForecast.map((entry, idx) =>
                this._renderRow(entry, idx, forecastBounds.min, forecastBounds.max, currentTemp, showRainCol, now)
              )}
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

      ha-card.weather-card {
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

      ha-card.weather-card:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.8);
        outline-offset: 2px;
      }

      /* Surface & layered radial glow masks (aligned with SimpleClimate & EnergyFlow) */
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
      .glow-sky {
        -webkit-mask-image: radial-gradient(72% 62% at 86% 8%, #000 12%, transparent 100%);
        mask-image: radial-gradient(72% 62% at 86% 8%, #000 12%, transparent 100%);
      }
      .glow-accent {
        -webkit-mask-image: radial-gradient(68% 58% at 14% 96%, #000 10%, transparent 100%);
        mask-image: radial-gradient(68% 58% at 14% 96%, #000 10%, transparent 100%);
      }

      .container {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: clamp(12px, 4.4cqi, 18px);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: clamp(6px, 2.2cqi, 10px);
        min-height: 0;
        overflow: hidden;
      }

      /* Top Header Bar */
      .top-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex: 0 0 auto;
        min-width: 0;
      }
      .title {
        font-size: clamp(0.78rem, 3.8cqi, 1.05rem);
        font-weight: 500;
        opacity: 0.92;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .top-pills {
        display: flex;
        align-items: center;
        gap: 5px;
        margin-left: auto;
        flex: 0 0 auto;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 3px 7px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.24);
        color: rgba(255, 255, 255, 0.92);
        font-size: clamp(0.6rem, 2.4cqi, 0.74rem);
        font-weight: 400;
        line-height: 1.1;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .metric-pill ha-icon {
        --mdc-icon-size: clamp(12px, 3cqi, 14px);
        width: clamp(12px, 3cqi, 14px);
        height: clamp(12px, 3cqi, 14px);
        opacity: 0.82;
      }
      button.mode-btn {
        border: none;
        font-family: inherit;
        cursor: pointer;
        font-weight: 500;
        letter-spacing: 0.02em;
        transition: background-color 0.2s ease;
      }
      button.mode-btn:hover {
        background: rgba(255, 255, 255, 0.16);
      }

      /* Hero Temperature + Condition Row */
      .hero {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: clamp(8px, 3cqi, 14px);
        flex: 0 0 auto;
        min-width: 0;
      }
      .hero-left {
        display: flex;
        align-items: center;
        gap: clamp(8px, 3cqi, 14px);
        min-width: 0;
      }
      .temp-big {
        font-size: clamp(2.1rem, 13cqi, 3.6rem);
        font-weight: 200;
        line-height: 0.96;
        letter-spacing: -0.03em;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
        flex: 0 0 auto;
      }
      .temp-big.interactive-val {
        cursor: pointer;
      }
      .temp-unit {
        font-size: 0.62em;
        font-weight: 200;
        opacity: 0.82;
        vertical-align: top;
      }

      .hero-status {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      }
      .condition-line {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .dot {
        flex: 0 0 auto;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
      }
      .condition-text {
        font-size: clamp(0.72rem, 3.4cqi, 0.95rem);
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hl-line {
        display: flex;
        align-items: center;
        gap: 9px;
        padding-left: 14px;
        font-size: clamp(0.66rem, 2.8cqi, 0.84rem);
        font-weight: 400;
        opacity: 0.82;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }

      .hero-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        flex: 0 0 auto;
      }
      .main-icon {
        --mdc-icon-size: clamp(26px, 9.5cqi, 42px);
        width: clamp(26px, 9.5cqi, 42px);
        height: clamp(26px, 9.5cqi, 42px);
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
        opacity: 0.96;
      }
      .hl-compact {
        margin-top: 2px;
        font-size: clamp(0.62rem, 2.8cqi, 0.78rem);
        opacity: 0.8;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      /* Forecast Glass Panel (matches EnergyFlow / SimpleClimate tiles) */
      .forecast-panel {
        background: rgba(0, 0, 0, 0.22);
        border-radius: 14px;
        padding: 6px clamp(8px, 3.2cqi, 12px);
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        gap: 1px;
        flex: 1 1 auto;
        min-height: 0;
        overflow: hidden;
      }
      .forecast-panel.compact {
        padding: 4px 8px;
        border-radius: 12px;
      }

      .forecast-row {
        display: grid;
        grid-template-columns: minmax(34px, 46px) 24px 1fr;
        align-items: center;
        column-gap: 6px;
        height: 25px;
        font-size: clamp(0.7rem, 3cqi, 0.86rem);
        font-variant-numeric: tabular-nums;
      }
      .forecast-panel.compact .forecast-row {
        height: 23px;
      }
      .forecast-row.with-rain {
        grid-template-columns: minmax(34px, 46px) 22px minmax(26px, 32px) 1fr;
      }

      .day-name {
        font-weight: 400;
        opacity: 0.84;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .forecast-row.is-today .day-name {
        font-weight: 600;
        opacity: 1;
      }

      .icon-small {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .icon-small ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
        opacity: 0.92;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));
      }

      .rain-prob {
        font-size: 0.82em;
        font-weight: 500;
        color: #82c8ff;
        text-align: right;
        white-space: nowrap;
      }

      .bars,
      .hourly-bar-wrap {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
      }

      .val-low {
        opacity: 0.66;
        min-width: 2.25em;
        text-align: right;
        flex: 0 0 auto;
      }
      .val-high {
        font-weight: 500;
        min-width: 2.25em;
        text-align: right;
        flex: 0 0 auto;
      }

      .bar-track {
        flex: 1 1 auto;
        height: 5px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 3px;
        position: relative;
        min-width: 34px;
        overflow: visible;
      }
      .bar-fill-window {
        position: absolute;
        top: 0;
        bottom: 0;
        min-width: 6px;
        border-radius: 3px;
        overflow: hidden;
        transition: left 0.4s ease, right 0.4s ease;
      }
      .bar-fill-scale {
        position: absolute;
        top: 0;
        bottom: 0;
        background: linear-gradient(90deg, #5be3d8 0%, #8fe3b0 42%, #ffd56b 72%, #ff8a7a 100%);
        border-radius: 3px;
        opacity: 0.92;
        transition: width 0.4s ease, left 0.4s ease;
      }
      .temp-now-dot {
        position: absolute;
        top: 50%;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.4);
        transform: translate(-50%, -50%);
        pointer-events: none;
      }

      .loading {
        text-align: center;
        font-size: 0.76rem;
        opacity: 0.65;
        padding: 8px 4px;
      }

      /* Small & Tiny Modes */
      ha-card.small .container {
        padding: 10px 14px;
        gap: 6px;
      }
      ha-card.small .temp-big {
        font-size: clamp(1.8rem, 11cqi, 2.7rem);
      }
      ha-card.tiny .container {
        padding: 10px 12px;
        justify-content: center;
      }
      ha-card.tiny .temp-big {
        font-size: clamp(1.7rem, 15cqi, 2.5rem);
      }
    `, liteStyles];
  }
}

if (!customElements.get("slick-minimal-weather-card")) {
  customElements.define("slick-minimal-weather-card", MiniWeatherCard);
}

class MiniWeatherCardEditor extends LitElement {
  hass!: HomeAssistant;
  _config!: MiniWeatherCardConfig;

  static get properties() {
    return {
      hass: { attribute: false },
      _config: { state: true },
    };
  }

  setConfig(config: MiniWeatherCardConfig) {
    this._config = config;
  }

  _valueChanged(ev: CustomEvent) {
    if (!this._config) return;
    const newConfig = { ...this._config, ...ev.detail.value };
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: newConfig },
      bubbles: true,
      composed: true,
    }));
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const schema = [
      { name: "entity", label: "Wetter-Entität", selector: { entity: { domain: "weather" } } },
      { name: "title", label: "Titel", selector: { text: {} } },
      { name: "lite", label: "Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)", selector: { boolean: {} } },
      {
        name: "mode",
        label: "Vorhersage-Modus",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "daily", label: "Täglich" },
              { value: "hourly", label: "Stündlich" },
            ],
          },
        },
      },
      { name: "show_forecast", label: "Vorhersage anzeigen", selector: { boolean: {} } },
      { name: "show_details", label: "Details (Luftfeuchte / Wind) anzeigen", selector: { boolean: {} } },
      { name: "temp_sensor", label: "Temperatur-Override (Sensor, optional)", selector: { entity: { domain: "sensor" } } },
      { name: "humidity_sensor", label: "Luftfeuchte-Override (Sensor, optional)", selector: { entity: { domain: "sensor" } } },
      { name: "wind_sensor", label: "Wind-Override (Sensor, optional)", selector: { entity: { domain: "sensor" } } },
      { name: "sun_entity", label: "Sonnen-Entität (für Tageszeit-Farben)", selector: { entity: { domain: "sun" } } },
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

if (!customElements.get("slick-minimal-weather-card-editor")) {
  customElements.define("slick-minimal-weather-card-editor", MiniWeatherCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "slick-minimal-weather-card",
  name: "Slick Minimal Weather",
  preview: true,
  description: "Minimalist weather card with ambient sun/weather surfaces and daily/hourly forecast.",
});
