/**
 * Squircle Clock Card
 * @version 0.4.0
 */

import { LitElement, html, css, svg, type PropertyValues } from 'lit';
import { applyLite, blendFlat, liteStyles } from './lite';
import type {
  HomeAssistant,
  SquircleClockCardConfig,
  SquircleClockTimerConfig,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';

const CARD_VERSION = "0.4.0";

const SVG_NS = 'http://www.w3.org/2000/svg';
const HOUR_MS = 3_600_000;

const DEFAULT_TIMER_COLORS = [
  '#38bdf8', // sky cyan
  '#fb923c', // warm orange
  '#a78bfa', // soft violet
  '#34d399', // emerald mint
  '#f472b6', // rose pink
  '#facc15', // amber yellow
];

interface NormalizedTimer {
  entity: string;
  name?: string;
  color: string;
}

interface ResolvedTimer {
  entity: string;
  name?: string;
  color: string;
  targetMs: number;
  remainingMs: number;
  inLastHour: boolean;
  startAngle: number;
  endAngle: number;
  sweepDeg: number;
}

console.info(
  `%c SQUIRCLE-CLOCK-CARD %c ${CARD_VERSION} `,
  'color: white; background: #795548; font-weight: 700;',
  'color: #795548; background: white; font-weight: 700;'
);

type AmbientPhase = 'day' | 'dawn' | 'dusk' | 'night' | 'neutral';

interface AmbientPalette {
  surface: string;
  primaryGlow: string;
  secondaryGlow: string;
}

const AMBIENT_PALETTES: Record<AmbientPhase, AmbientPalette> = {
  day: {
    surface: '#213544',
    primaryGlow: '#2c6c82',
    secondaryGlow: '#2b5968',
  },
  dawn: {
    surface: '#2d2d42',
    primaryGlow: '#995838',
    secondaryGlow: '#3b4f78',
  },
  dusk: {
    surface: '#2b2940',
    primaryGlow: '#8f4b52',
    secondaryGlow: '#36446e',
  },
  night: {
    surface: '#17212e',
    primaryGlow: '#283d63',
    secondaryGlow: '#1f364d',
  },
  neutral: {
    surface: '#1f2e3b',
    primaryGlow: '#2c5670',
    secondaryGlow: '#264459',
  },
};

interface TimeParts {
  hours24: number;
  minutes: number;
  seconds: number;
  ms: number;
  dayKey: string;
}

interface SchemaItem {
  name: string;
  label: string;
  selector: Record<string, unknown>;
}

const CARD_SCHEMA: SchemaItem[] = [
  {
    name: "display_mode",
    label: "Anzeigemodus",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "digital", label: "Digital (Hybrid)" },
          { value: "analog", label: "Analog (Klassisch)" },
        ],
      },
    },
  },
  {
    name: "lite",
    label: "Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)",
    selector: { boolean: {} },
  },
  {
    name: "font_style",
    label: "Schriftart",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "standard", label: "Standard (Apple)" },
          { value: "thin", label: "Modern & Dünn (iOS)" },
          { value: "retro", label: "Retro Bahnhof (DIN-Style)" },
        ],
      },
    },
  },
  {
    name: "surface_style",
    label: "Oberfläche",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "slick", label: "Slick Ambient (wie Klima & Energie)" },
          { value: "theme", label: "Home Assistant Theme" },
        ],
      },
    },
  },
  {
    name: "time_format",
    label: "Zeitformat (Digital)",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "24h", label: "24 Stunden" },
          { value: "12h", label: "12 Stunden (AM/PM)" },
        ],
      },
    },
  },
  {
    name: "show_seconds",
    label: "Sekunden anzeigen",
    selector: { boolean: {} },
  },
  {
    name: "show_date",
    label: "Datum anzeigen",
    selector: { boolean: {} },
  },
  {
    name: "show_ticks",
    label: "Skala / Ticks am Rand anzeigen",
    selector: { boolean: {} },
  },
  {
    name: "smooth_seconds",
    label: "Fließender Sekundenzeiger (nur Analog, etwas mehr CPU)",
    selector: { boolean: {} },
  },
  {
    name: "timezone",
    label: "Zeitzone (optional, z. B. Europe/Vienna)",
    selector: { text: {} },
  },
  {
    name: "timezone_entity",
    label: "Zeitzonen-Entität (optional)",
    selector: { entity: {} },
  },
  {
    name: "sun_entity",
    label: "Sonnen-Entität für Tag/Nacht-Ton (optional)",
    selector: { entity: { domain: "sun" } },
  },
];

function getAmbientPhaseFromSun(elevation: number, rising: boolean): AmbientPhase {
  if (elevation < -8) return 'night';
  if (elevation < 6) return rising ? 'dawn' : 'dusk';
  return 'day';
}

export class SquircleClockCard extends LitElement {
  hass?: HomeAssistant;
  config!: SquircleClockCardConfig;

  private _width = 0;
  private _height = 0;
  private _borderRadius = 16;
  private _resizeObserver?: ResizeObserver;
  private _tickTimeout?: number;
  private _entityIds = new Set<string>();
  private _normalizedTimers: NormalizedTimer[] = [];
  private _hasLastHourTimer = false;
  private _lastAmbientPhase: AmbientPhase = 'neutral';
  private _lastTimezoneValue?: string;

  // Cached DOM refs for O(1) per-second updates without triggering Lit re-renders
  private _hourHand: SVGLineElement | null = null;
  private _minuteHand: SVGLineElement | null = null;
  private _secondHandGroup: SVGGElement | null = null;
  private _timeDisplay: HTMLElement | null = null;
  private _ampmDisplay: HTMLElement | null = null;
  private _dateDisplay: HTMLElement | null = null;
  private _timerBgLayer: SVGGElement | null = null;
  private _timerFgLayer: SVGGElement | null = null;
  private _ticks: Array<SVGLineElement | null> = [];

  // Cached Intl formatters (avoid re-instantiating every second)
  private _timeFormatterKey = '';
  private _timeFormatter?: Intl.DateTimeFormat;
  private _dateFormatterKey = '';
  private _dateFormatter?: Intl.DateTimeFormat;

  // Last rendered tick values to skip redundant DOM mutations
  private _lastMinKey = '';
  private _lastDayKey = '';
  private _lastSecond = -1;
  private _lastHourAngle = -999;
  private _lastMinAngle = -999;
  private _lastSecAngle = -999;
  private _lastTimerKey = '';

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
      _width: { state: true },
      _height: { state: true },
    };
  }

  static getConfigElement() {
    return document.createElement("slick-squircle-clock-editor");
  }

  static getStubConfig(): SquircleClockCardConfig {
    return {
      type: "custom:slick-squircle-clock-card",
      display_mode: "digital",
      font_style: "standard",
      surface_style: "slick",
      show_seconds: true,
      show_date: true,
      show_ticks: true,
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

  setConfig(config: SquircleClockCardConfig) {
    if (!config) throw new Error("Invalid configuration");

    const newConfig: SquircleClockCardConfig = {
      display_mode: 'digital',
      font_style: 'standard',
      surface_style: 'slick',
      time_format: '24h',
      show_seconds: true,
      show_date: true,
      show_ticks: true,
      smooth_seconds: false,
      sun_entity: 'sun.sun',
      ...config,
    };

    if (newConfig.display_mode && !['analog', 'digital'].includes(newConfig.display_mode)) {
      throw new Error(`Invalid display_mode: ${newConfig.display_mode}`);
    }
    if (newConfig.font_style && !['standard', 'thin', 'retro'].includes(newConfig.font_style)) {
      throw new Error(`Invalid font_style: ${newConfig.font_style}`);
    }
    if (newConfig.surface_style && !['slick', 'theme'].includes(newConfig.surface_style)) {
      throw new Error(`Invalid surface_style: ${newConfig.surface_style}`);
    }
    if (newConfig.time_format && !['24h', '12h'].includes(newConfig.time_format)) {
      throw new Error(`Invalid time_format: ${newConfig.time_format}`);
    }

    this.config = newConfig;
    applyLite(this, this.config);
    this._normalizedTimers = (newConfig.timers || [])
      .map((item, idx) => {
        if (typeof item === 'string') {
          const entity = item.trim();
          return entity
            ? { entity, color: DEFAULT_TIMER_COLORS[idx % DEFAULT_TIMER_COLORS.length] }
            : undefined;
        }
        if (item && typeof item === 'object' && typeof item.entity === 'string') {
          const entity = item.entity.trim();
          if (!entity) return undefined;
          return {
            entity,
            name: item.name,
            color: item.color?.trim() || DEFAULT_TIMER_COLORS[idx % DEFAULT_TIMER_COLORS.length],
          };
        }
        return undefined;
      })
      .filter((t): t is NormalizedTimer => Boolean(t));

    this._entityIds = collectConfigEntityIds(this.config);
    if (this.config.surface_style !== 'theme' && this.config.sun_entity) {
      this._entityIds.add(this.config.sun_entity);
    }

    this._resetTickCache();
    this._scheduleNextTick(true);
  }

  private _onVisibilityChange = () => {
    if (document.hidden) {
      this._stopClock();
    } else {
      this._tickNow(true);
      this._scheduleNextTick(false);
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

        if (Math.abs(nextW - this._width) >= 2 || Math.abs(nextH - this._height) >= 2) {
          this._width = nextW;
          this._height = nextH;
          this._measureBorderRadius(nextW, nextH);
        }
      }
    });
    this._resizeObserver.observe(this);

    if (!document.hidden) {
      this._scheduleNextTick(true);
    }
  }

  disconnectedCallback() {
    this._stopClock();
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    this._resizeObserver?.disconnect();
    this._resizeObserver = undefined;
    super.disconnectedCallback();
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (!hasRelevantChange(changedProps, this.hass, this._entityIds)) {
      return false;
    }

    // Even when a tracked entity (e.g. sun.sun or a timer) changes, skip full
    // Lit re-rendering if neither the resolved timezone nor ambient phase changed;
    // for timer entity changes, update the SVG timer layers directly in-place.
    if (changedProps.size === 1 && changedProps.has('hass')) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (oldHass && this.hass && oldHass.localize === this.hass.localize && oldHass.themes === this.hass.themes) {
        const nextTz = this._resolveTimezone();
        const nextPhase = this._computeAmbientPhase();
        const tzChanged = nextTz !== this._lastTimezoneValue;
        const phaseChanged = nextPhase !== this._lastAmbientPhase;
        const timerChanged = this._normalizedTimers.some(
          (t) => oldHass.states[t.entity] !== this.hass?.states[t.entity]
        );
        if (timerChanged && this._timerBgLayer && this._timerFgLayer) {
          this._updateTimers(new Date(), nextTz, true);
          this._scheduleNextTick(false);
        }
        if (!tzChanged && !phaseChanged && !(timerChanged && (!this._timerBgLayer || !this._timerFgLayer))) {
          return false;
        }
      }
    }

    return true;
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);

    if (this._width === 0 || this._height === 0) {
      const rect = this.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        this._width = Math.round(rect.width);
        this._height = Math.round(rect.height);
        this._measureBorderRadius(this._width, this._height);
      }
    }

    this._lastTimezoneValue = this._resolveTimezone();
    this._lastAmbientPhase = this._computeAmbientPhase();

    this._cacheDomRefs();
    this._resetTickCache();
    this._tickNow(true);

    if (changedProps.has('config') && !document.hidden) {
      this._scheduleNextTick(false);
    }
  }

  private _measureBorderRadius(w: number, h: number): void {
    const minDim = Math.min(w, h);
    const cardEl = this.renderRoot.querySelector('ha-card') as HTMLElement | null;
    const style = window.getComputedStyle(cardEl || this);
    const rawRadius = style.borderTopLeftRadius || '';
    let rVal = parseFloat(rawRadius);
    if (rawRadius.includes('%') && Number.isFinite(rVal)) {
      rVal = (minDim * rVal) / 100;
    }
    this._borderRadius = Number.isFinite(rVal) && rVal > 0
      ? Math.min(rVal, minDim / 2)
      : Math.min(20, minDim * 0.14);
  }

  private _cacheDomRefs(): void {
    const root = this.renderRoot;
    this._hourHand = root.querySelector('#hour-hand');
    this._minuteHand = root.querySelector('#minute-hand');
    this._secondHandGroup = root.querySelector('#second-hand-group');
    this._timeDisplay = root.querySelector('#time-display');
    this._ampmDisplay = root.querySelector('#ampm-display');
    this._dateDisplay = root.querySelector('#date-display');
    this._timerBgLayer = root.querySelector('#timer-bg-layer');
    this._timerFgLayer = root.querySelector('#timer-fg-layer');

    this._ticks = [];
    if (this.config?.display_mode === 'digital' && this.config?.show_ticks !== false) {
      for (let i = 0; i < 60; i++) {
        this._ticks.push(root.querySelector(`#tick-${i}`));
      }
    }
  }

  private _resetTickCache(): void {
    this._lastMinKey = '';
    this._lastDayKey = '';
    this._lastSecond = -1;
    this._lastHourAngle = -999;
    this._lastMinAngle = -999;
    this._lastSecAngle = -999;
    this._lastTimerKey = '';
  }

  private _resolveTimezone(): string | undefined {
    let tz = this.config?.timezone?.trim() || undefined;
    if (this.config?.timezone_entity && this.hass) {
      const entity = this.hass.states[this.config.timezone_entity];
      const state = entity?.state?.trim();
      if (state && state !== 'unknown' && state !== 'unavailable') {
        tz = state;
      }
    }
    return tz;
  }

  private _formatTimezoneBadge(tz?: string): string {
    if (!tz) return '';
    const segments = tz.split('/');
    const city = segments[segments.length - 1] || tz;
    return city.replace(/_/g, ' ');
  }

  private _resolveLocale(): string {
    return this.hass?.language || this.hass?.selectedLanguage || navigator.language || 'de-DE';
  }

  private _computeAmbientPhase(): AmbientPhase {
    if (this.config?.surface_style === 'theme') return 'neutral';
    const sunId = this.config?.sun_entity;
    if (!sunId || !this.hass?.states?.[sunId]) return 'neutral';
    const attrs = this.hass.states[sunId].attributes;
    const elevation = typeof attrs?.elevation === 'number' ? attrs.elevation : undefined;
    if (elevation === undefined) return 'neutral';
    return getAmbientPhaseFromSun(elevation, Boolean(attrs?.rising));
  }

  private _getTimeParts(now: Date, timeZone?: string): TimeParts {
    const key = timeZone || '__local__';
    if (this._timeFormatterKey !== key || !this._timeFormatter) {
      this._timeFormatterKey = key;
      try {
        this._timeFormatter = new Intl.DateTimeFormat('en-US', {
          ...(timeZone ? { timeZone } : {}),
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
      } catch {
        // Fallback to local timezone if configured IANA zone is invalid
        this._timeFormatter = new Intl.DateTimeFormat('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
      }
    }

    const parts = this._timeFormatter.formatToParts(now);
    let year = '';
    let month = '';
    let day = '';
    let hours24 = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    for (const part of parts) {
      switch (part.type) {
        case 'year': year = part.value; break;
        case 'month': month = part.value; break;
        case 'day': day = part.value; break;
        case 'hour': hours24 = Number(part.value) % 24; break;
        case 'minute': minutes = Number(part.value); break;
        case 'second': seconds = Number(part.value); break;
      }
    }

    return {
      hours24,
      minutes,
      seconds,
      ms: now.getMilliseconds(),
      dayKey: `${year}-${month}-${day}`,
    };
  }

  private _formatDateText(now: Date, timeZone: string | undefined, compact: boolean): string {
    const locale = this._resolveLocale();
    const key = `${locale}|${timeZone || '__local__'}|${compact ? 'c' : 'f'}`;
    if (this._dateFormatterKey !== key || !this._dateFormatter) {
      this._dateFormatterKey = key;
      const opts: Intl.DateTimeFormatOptions = compact
        ? { weekday: 'short', day: 'numeric' }
        : { weekday: 'short', day: 'numeric', month: 'short' };
      try {
        this._dateFormatter = new Intl.DateTimeFormat(locale, {
          ...opts,
          ...(timeZone ? { timeZone } : {}),
        });
      } catch {
        this._dateFormatter = new Intl.DateTimeFormat(locale, opts);
      }
    }
    return this._dateFormatter.format(now);
  }

  private _stopClock(): void {
    if (this._tickTimeout !== undefined) {
      window.clearTimeout(this._tickTimeout);
      this._tickTimeout = undefined;
    }
  }

  private _scheduleNextTick(immediate: boolean): void {
    this._stopClock();
    if (!this.isConnected || document.hidden) return;

    if (immediate) {
      this._tickNow(false);
    }

    const now = Date.now();
    const showSeconds = this.config?.show_seconds !== false;
    const isAnalog = this.config?.display_mode === 'analog';
    const smooth = isAnalog && showSeconds && Boolean(this.config?.smooth_seconds);

    let delayMs: number;
    if (smooth) {
      // 10 Hz sweeping motion — smooth to the eye while 6x lighter than 60fps rAF
      delayMs = 100 - (now % 100);
    } else if (showSeconds) {
      // Crisp 1 Hz aligned just past the full second boundary
      delayMs = 1000 - (now % 1000) + 15;
    } else if (this._hasLastHourTimer) {
      // Keep active last-hour countdown arcs moving smoothly even when seconds are hidden
      delayMs = 2000 - (now % 2000) + 20;
    } else {
      // Minute-aligned wakeup when seconds are disabled (1 wakeup/min)
      delayMs = 60000 - (now % 60000) + 40;
    }

    this._tickTimeout = window.setTimeout(() => {
      this._tickNow(false);
      this._scheduleNextTick(false);
    }, Math.max(25, delayMs));
  }

  private _tickNow(force: boolean): void {
    if (!this.config) return;

    const now = new Date();
    const tz = this._resolveTimezone();
    const parts = this._getTimeParts(now, tz);

    if (this.config.display_mode === 'analog') {
      this._updateAnalog(parts, now, tz, force);
    } else {
      this._updateDigital(parts, now, tz, force);
    }

    this._updateTimers(now, tz, force);
  }

  // --- TIMER RESOLUTION & RENDERING ---

  private _parseDurationMs(raw: string, unit?: string, deviceClass?: string): number | undefined {
    const trimmed = raw.trim();
    if (!trimmed) return undefined;

    // HH:MM:SS or MM:SS format
    if (trimmed.includes(':')) {
      const segs = trimmed.split(':').map((s) => Number(s));
      if (segs.some((n) => !Number.isFinite(n) || n < 0)) return undefined;
      if (segs.length === 3) {
        return (segs[0] * 3600 + segs[1] * 60 + segs[2]) * 1000;
      }
      if (segs.length === 2) {
        return (segs[0] * 60 + segs[1]) * 1000;
      }
      return undefined;
    }

    const num = Number(trimmed);
    if (!Number.isFinite(num) || num <= 0) return undefined;

    const u = (unit || '').trim().toLowerCase();
    if (u === 'ms' || u === 'millisecond' || u === 'milliseconds') return num;
    if (u === 's' || u === 'sec' || u === 'secs' || u === 'second' || u === 'seconds') return num * 1000;
    if (u === 'min' || u === 'mins' || u === 'm' || u === 'minute' || u === 'minutes') return num * 60_000;
    if (u === 'h' || u === 'hr' || u === 'hrs' || u === 'hour' || u === 'hours') return num * 3_600_000;
    if (deviceClass === 'duration') return num * 1000;

    return undefined;
  }

  private _resolveTimerTargetMs(entityId: string, nowMs: number): number | undefined {
    const stateObj = this.hass?.states?.[entityId];
    if (!stateObj) return undefined;

    const rawState = String(stateObj.state ?? '').trim();
    const lowerState = rawState.toLowerCase();
    if (!rawState || ['unavailable', 'unknown', 'none', 'off', 'idle', 'paused'].includes(lowerState)) {
      return undefined;
    }

    const attrs = stateObj.attributes || {};

    // 1. Native Home Assistant timer.* entities
    if (entityId.startsWith('timer.')) {
      if (lowerState !== 'active') return undefined;
      if (typeof attrs.finishes_at === 'string') {
        const parsed = Date.parse(attrs.finishes_at);
        if (Number.isFinite(parsed) && parsed > nowMs) return parsed;
      }
      if (typeof attrs.remaining === 'string') {
        const durMs = this._parseDurationMs(attrs.remaining);
        const baseMs = Date.parse(stateObj.last_changed || stateObj.last_updated || '') || nowMs;
        if (durMs && baseMs + durMs > nowMs) return baseMs + durMs;
      }
      return undefined;
    }

    // 2. Explicit finishes_at attribute if provided
    if (typeof attrs.finishes_at === 'string') {
      const parsed = Date.parse(attrs.finishes_at);
      if (Number.isFinite(parsed) && parsed > nowMs) return parsed;
    }

    // 3. Timestamp sensors (e.g. Alexa next_timer, alarms, reminders)
    const deviceClass = String(attrs.device_class || '').toLowerCase();
    if (deviceClass === 'timestamp' || /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(rawState)) {
      const parsed = Date.parse(rawState);
      if (Number.isFinite(parsed) && parsed > nowMs) return parsed;
      return undefined;
    }

    // 4. Duration sensors (e.g. Home Connect oven/hob remaining time)
    const durMs = this._parseDurationMs(rawState, attrs.unit_of_measurement, deviceClass);
    if (durMs !== undefined && durMs > 0) {
      const updatedMs = Date.parse(stateObj.last_updated || stateObj.last_changed || '');
      const baseMs = Number.isFinite(updatedMs) ? updatedMs : nowMs;
      const targetMs = baseMs + durMs;
      if (targetMs > nowMs) return targetMs;
    }

    return undefined;
  }

  private _collectActiveTimers(now: Date, tz: string | undefined): ResolvedTimer[] {
    if (!this._normalizedTimers.length || !this.hass) return [];

    const nowMs = now.getTime();
    const nowParts = this._getTimeParts(now, tz);
    const nowMinAngle = (nowParts.minutes + (nowParts.seconds + nowParts.ms / 1000) / 60) * 6;
    const active: ResolvedTimer[] = [];

    for (const cfg of this._normalizedTimers) {
      const targetMs = this._resolveTimerTargetMs(cfg.entity, nowMs);
      if (targetMs === undefined) continue;

      const remainingMs = targetMs - nowMs;
      if (remainingMs <= 0) continue;

      const inLastHour = remainingMs <= HOUR_MS;
      if (inLastHour) {
        const sweepDeg = Math.min(360, (remainingMs / HOUR_MS) * 360);
        const endAngle = (nowMinAngle + sweepDeg) % 360;
        active.push({
          entity: cfg.entity,
          name: cfg.name,
          color: cfg.color,
          targetMs,
          remainingMs,
          inLastHour: true,
          startAngle: nowMinAngle,
          endAngle,
          sweepDeg,
        });
      } else {
        const targetParts = this._getTimeParts(new Date(targetMs), tz);
        const targetHourAngle = ((targetParts.hours24 % 12) + targetParts.minutes / 60) * 30;
        active.push({
          entity: cfg.entity,
          name: cfg.name,
          color: cfg.color,
          targetMs,
          remainingMs,
          inLastHour: false,
          startAngle: targetHourAngle,
          endAngle: targetHourAngle,
          sweepDeg: 0,
        });
      }
    }

    return active;
  }

  private _buildSquircleSectorPath(
    startDeg: number,
    sweepDeg: number,
    w: number,
    h: number,
    radius: number,
    inset: number
  ): string {
    const cx = w / 2;
    const cy = h / 2;
    const clampedSweep = Math.max(0.5, Math.min(360, sweepDeg));
    const steps = Math.max(4, Math.ceil(clampedSweep / 2.5));
    const parts: string[] = [`M ${cx.toFixed(2)} ${cy.toFixed(2)}`];

    for (let i = 0; i <= steps; i++) {
      const angle = startDeg + (clampedSweep * i) / steps;
      const p = this._getPointOnRoundedRect(angle, w, h, radius, inset);
      parts.push(`L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`);
    }

    parts.push('Z');
    return parts.join(' ');
  }

  private _buildSquircleBandPath(
    startDeg: number,
    sweepDeg: number,
    w: number,
    h: number,
    radius: number,
    outerInset: number,
    innerInset: number
  ): string {
    const clampedSweep = Math.max(0.5, Math.min(360, sweepDeg));
    const steps = Math.max(4, Math.ceil(clampedSweep / 2.5));
    const parts: string[] = [];

    for (let i = 0; i <= steps; i++) {
      const angle = startDeg + (clampedSweep * i) / steps;
      const p = this._getPointOnRoundedRect(angle, w, h, radius, outerInset);
      parts.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`);
    }

    for (let i = steps; i >= 0; i--) {
      const angle = startDeg + (clampedSweep * i) / steps;
      const p = this._getPointOnRoundedRect(angle, w, h, radius, innerInset);
      parts.push(`L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`);
    }

    parts.push('Z');
    return parts.join(' ');
  }

  private _updateTimers(now: Date, tz: string | undefined, force: boolean): void {
    if (!this._timerBgLayer || !this._timerFgLayer) {
      this._hasLastHourTimer = false;
      return;
    }

    const active = this._collectActiveTimers(now, tz);
    this._hasLastHourTimer = active.some((t) => t.inLastHour);

    const w = this._width || 220;
    const h = this._height || 220;
    const minDim = Math.min(w, h);
    const radius = this._borderRadius || Math.min(20, minDim * 0.14);

    // Compact signature to skip DOM rebuild when geometry has not meaningfully moved
    const key = `${w}x${h}:${active
      .map((t) => `${t.entity}|${t.color}|${t.inLastHour ? 1 : 0}|${t.startAngle.toFixed(1)}|${t.endAngle.toFixed(1)}|${t.sweepDeg.toFixed(1)}`)
      .join(';')}`;

    if (!force && key === this._lastTimerKey) return;
    this._lastTimerKey = key;

    this._timerBgLayer.replaceChildren();
    this._timerFgLayer.replaceChildren();

    if (!active.length) return;

    const isAnalog = this.config.display_mode === 'analog';
    const outerInset = Math.max(5, Math.round(minDim * 0.032));
    const hourLength = isAnalog
      ? Math.max(9, Math.round(minDim * 0.068))
      : Math.max(7, Math.round(minDim * 0.048));
    const stripeOuter = Math.max(2, outerInset - 1.5);
    const stripeInner = outerInset + hourLength + Math.max(2, Math.round(minDim * 0.012));
    const stripeWidth = Math.max(3, Math.min(5, minDim * 0.018));

    const bandBaseInset = stripeInner + Math.max(2, Math.round(minDim * 0.01));
    const bandThickness = Math.max(4, Math.min(7, Math.round(minDim * 0.025)));
    const bandGap = 2;

    // Render longer last-hour timers first so shorter (more urgent) ones sit cleanly on top
    const lastHourTimers = active
      .filter((t) => t.inLastHour)
      .sort((a, b) => b.remainingMs - a.remainingMs);
    const sectorOpacity = lastHourTimers.length > 1 ? 0.12 : 0.18;

    lastHourTimers.forEach((timer, idx) => {
      // 1. Shrinking translucent sector filling the interior clockwise to the finish mark
      const sectorPath = document.createElementNS(SVG_NS, 'path');
      sectorPath.setAttribute(
        'd',
        this._buildSquircleSectorPath(timer.startAngle, timer.sweepDeg, w, h, radius, bandBaseInset)
      );
      sectorPath.setAttribute('fill', timer.color);
      sectorPath.setAttribute('fill-opacity', String(sectorOpacity));
      this._timerBgLayer!.appendChild(sectorPath);

      // 2. Crisp concentric inner ring band along the squircle perimeter
      const trackOuter = bandBaseInset + idx * (bandThickness + bandGap);
      const trackInner = trackOuter + bandThickness;
      if (trackInner < minDim * 0.44) {
        const bandPath = document.createElementNS(SVG_NS, 'path');
        bandPath.setAttribute(
          'd',
          this._buildSquircleBandPath(timer.startAngle, timer.sweepDeg, w, h, radius, trackOuter, trackInner)
        );
        bandPath.setAttribute('fill', timer.color);
        bandPath.setAttribute('fill-opacity', '0.88');
        this._timerBgLayer!.appendChild(bandPath);
      }
    });

    // 3. Colored target stripe on the perimeter for every active timer
    //    (> 1h: hour position only; <= 1h: target minute position)
    for (const timer of active) {
      const pOuter = this._getPointOnRoundedRect(timer.endAngle, w, h, radius, stripeOuter);
      const pInner = this._getPointOnRoundedRect(timer.endAngle, w, h, radius, stripeInner);
      const line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('class', 'timer-marker');
      line.setAttribute('x1', pInner.x.toFixed(2));
      line.setAttribute('y1', pInner.y.toFixed(2));
      line.setAttribute('x2', pOuter.x.toFixed(2));
      line.setAttribute('y2', pOuter.y.toFixed(2));
      line.setAttribute('stroke', timer.color);
      line.setAttribute('stroke-width', stripeWidth.toFixed(1));
      line.setAttribute('stroke-linecap', 'round');
      if (!this.config.lite) line.style.filter = `drop-shadow(0 0 3px ${timer.color})`;
      this._timerFgLayer.appendChild(line);
    }
  }

  private _updateAnalog(parts: TimeParts, now: Date, tz: string | undefined, force: boolean): void {
    const w = this._width || 220;
    const h = this._height || 220;
    const cx = w / 2;
    const cy = h / 2;

    const showSeconds = this.config.show_seconds !== false;
    const smooth = showSeconds && Boolean(this.config.smooth_seconds);
    const s = smooth ? parts.seconds + parts.ms / 1000 : parts.seconds;
    const m = parts.minutes + s / 60;
    const hr = (parts.hours24 % 12) + m / 60;

    const secAngle = Math.round(s * 6 * 10) / 10;
    const minAngle = Math.round(m * 6 * 10) / 10;
    const hourAngle = Math.round(hr * 30 * 10) / 10;

    if (this._secondHandGroup && showSeconds && (force || secAngle !== this._lastSecAngle)) {
      this._secondHandGroup.setAttribute('transform', `rotate(${secAngle} ${cx} ${cy})`);
      this._lastSecAngle = secAngle;
    }
    if (this._minuteHand && (force || minAngle !== this._lastMinAngle)) {
      this._minuteHand.setAttribute('transform', `rotate(${minAngle} ${cx} ${cy})`);
      this._lastMinAngle = minAngle;
    }
    if (this._hourHand && (force || hourAngle !== this._lastHourAngle)) {
      this._hourHand.setAttribute('transform', `rotate(${hourAngle} ${cx} ${cy})`);
      this._lastHourAngle = hourAngle;
    }

    if (this._dateDisplay && (force || this._lastDayKey !== parts.dayKey)) {
      this._dateDisplay.textContent = this._formatDateText(now, tz, true);
      this._lastDayKey = parts.dayKey;
    }
  }

  private _updateDigital(parts: TimeParts, now: Date, tz: string | undefined, force: boolean): void {
    const minKey = `${parts.hours24}:${parts.minutes}`;
    if (this._timeDisplay && (force || this._lastMinKey !== minKey)) {
      const is12h = this.config.time_format === '12h';
      const displayHour = is12h ? (parts.hours24 % 12 || 12) : parts.hours24;
      const hoursStr = is12h ? String(displayHour) : String(displayHour).padStart(2, '0');
      const minutesStr = String(parts.minutes).padStart(2, '0');
      this._timeDisplay.textContent = `${hoursStr}:${minutesStr}`;
      if (this._ampmDisplay && is12h) {
        this._ampmDisplay.textContent = parts.hours24 >= 12 ? 'PM' : 'AM';
      }
      this._lastMinKey = minKey;
    }

    if (this._dateDisplay && (force || this._lastDayKey !== parts.dayKey)) {
      const minDim = Math.min(this._width || 220, this._height || 220);
      this._dateDisplay.textContent = this._formatDateText(now, tz, minDim < 165);
      this._lastDayKey = parts.dayKey;
    }

    const showSeconds = this.config.show_seconds !== false;
    if (showSeconds && this._ticks.length === 60 && (force || this._lastSecond !== parts.seconds)) {
      const prev = this._lastSecond;
      if (prev >= 0) {
        this._ticks[prev]?.classList.remove('active-tick');
        this._ticks[(prev + 59) % 60]?.classList.remove('trail-1');
        this._ticks[(prev + 58) % 60]?.classList.remove('trail-2');
      }
      const cur = parts.seconds % 60;
      this._ticks[cur]?.classList.add('active-tick');
      this._ticks[(cur + 59) % 60]?.classList.add('trail-1');
      this._ticks[(cur + 58) % 60]?.classList.add('trail-2');
      this._lastSecond = cur;
    }
  }

  // --- SQUIRCLE PERIMETER GEOMETRY (singularity-free) ---

  private _getPointOnRoundedRect(
    angleDeg: number,
    w: number,
    h: number,
    radius: number,
    inset: number
  ): { x: number; y: number } {
    const angleRad = (angleDeg - 90) * (Math.PI / 180);
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);
    const absCos = Math.abs(cos);
    const absSin = Math.abs(sin);

    const halfW = Math.max(0.5, (w - 2 * inset) / 2);
    const halfH = Math.max(0.5, (h - 2 * inset) / 2);
    const r = Math.min(Math.max(0, radius - inset), halfW, halfH);

    const tx = absCos > 1e-9 ? halfW / absCos : Infinity;
    const ty = absSin > 1e-9 ? halfH / absSin : Infinity;
    const t = Math.min(tx, ty);

    let x = cos * t;
    let y = sin * t;

    const innerW = Math.max(0, halfW - r);
    const innerH = Math.max(0, halfH - r);

    if (Math.abs(x) > innerW && Math.abs(y) > innerH) {
      const dx = Math.abs(x) - innerW;
      const dy = Math.abs(y) - innerH;
      const dist = Math.hypot(dx, dy);
      if (dist > 1e-9) {
        x = (innerW + (dx / dist) * r) * Math.sign(x);
        y = (innerH + (dy / dist) * r) * Math.sign(y);
      }
    }

    return { x: w / 2 + x, y: h / 2 + y };
  }

  private _renderTicks(w: number, h: number, radius: number, minDim: number, isAnalog: boolean) {
    if (this.config.show_ticks === false) return svg``;

    const isRetro = this.config.font_style === 'retro';
    const isThin = this.config.font_style === 'thin';
    const outerInset = Math.max(5, Math.round(minDim * 0.032));
    const hourLength = isAnalog
      ? Math.max(9, Math.round(minDim * 0.068))
      : Math.max(7, Math.round(minDim * 0.048));
    const minLength = isAnalog
      ? Math.max(5, Math.round(minDim * 0.036))
      : Math.max(4, Math.round(minDim * 0.028));

    const lines = [];
    for (let i = 0; i < 60; i++) {
      const isHour = i % 5 === 0;
      const angle = i * 6;
      const p2 = this._getPointOnRoundedRect(angle, w, h, radius, outerInset);
      const p1 = this._getPointOnRoundedRect(angle, w, h, radius, outerInset + (isHour ? hourLength : minLength));

      let sw = isHour ? (isAnalog ? 2.6 : 2.1) : 1.3;
      if (isRetro) sw = isHour ? 4 : 1.8;
      if (isThin) sw = isHour ? 1.8 : 1.1;

      const tickClass = isHour ? 'tick hour-tick' : 'tick minute-tick';
      lines.push(svg`
        <line
          id="${isAnalog ? `atick-${i}` : `tick-${i}`}"
          class="${tickClass}"
          x1="${p1.x.toFixed(2)}"
          y1="${p1.y.toFixed(2)}"
          x2="${p2.x.toFixed(2)}"
          y2="${p2.y.toFixed(2)}"
          stroke-width="${sw}"
        />
      `);
    }
    return lines;
  }

  private _renderAnalogDial(w: number, h: number, radius: number, minDim: number) {
    const cx = w / 2;
    const cy = h / 2;
    const isRetro = this.config.font_style === 'retro';
    const isThin = this.config.font_style === 'thin';
    const showNumerals = minDim >= 115;
    const showSeconds = this.config.show_seconds !== false;
    const showDate = this.config.show_date !== false && minDim >= 150;

    const numInset = Math.max(24, minDim * 0.195);
    const n12 = this._getPointOnRoundedRect(0, w, h, radius, numInset);
    const n3 = this._getPointOnRoundedRect(90, w, h, radius, numInset);
    const n6 = this._getPointOnRoundedRect(180, w, h, radius, numInset);
    const n9 = this._getPointOnRoundedRect(270, w, h, radius, numInset);
    const numFontSize = Math.max(11, Math.min(22, minDim * 0.092));

    const hourLen = minDim * 0.255;
    const minLen = minDim * 0.365;
    const secLen = minDim * 0.405;
    const secTail = minDim * 0.085;
    const handStrokeHour = Math.max(3, Math.min(6.5, minDim * (isRetro ? 0.032 : isThin ? 0.018 : 0.026)));
    const handStrokeMin = Math.max(2.2, Math.min(4.8, minDim * (isRetro ? 0.023 : isThin ? 0.014 : 0.019)));
    const centerR = Math.max(3, Math.min(5, minDim * 0.02));

    return html`
      <svg class="clock-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <g id="timer-bg-layer" class="timer-bg-layer"></g>
        ${this._renderTicks(w, h, radius, minDim, true)}
        <g id="timer-fg-layer" class="timer-fg-layer"></g>

        ${showNumerals ? svg`
          <text class="analog-num" style="font-size: ${numFontSize}px" x="${n12.x.toFixed(1)}" y="${n12.y.toFixed(1)}">12</text>
          <text class="analog-num" style="font-size: ${numFontSize}px" x="${n3.x.toFixed(1)}" y="${n3.y.toFixed(1)}">3</text>
          ${!showDate ? svg`
            <text class="analog-num" style="font-size: ${numFontSize}px" x="${n6.x.toFixed(1)}" y="${n6.y.toFixed(1)}">6</text>
          ` : ''}
          <text class="analog-num" style="font-size: ${numFontSize}px" x="${n9.x.toFixed(1)}" y="${n9.y.toFixed(1)}">9</text>
        ` : ''}

        <line
          id="hour-hand"
          class="hand hour-hand"
          x1="${cx}"
          y1="${cy}"
          x2="${cx}"
          y2="${(cy - hourLen).toFixed(2)}"
          stroke-width="${handStrokeHour.toFixed(1)}"
        />
        <line
          id="minute-hand"
          class="hand minute-hand"
          x1="${cx}"
          y1="${cy}"
          x2="${cx}"
          y2="${(cy - minLen).toFixed(2)}"
          stroke-width="${handStrokeMin.toFixed(1)}"
        />

        ${showSeconds ? svg`
          <g id="second-hand-group" class="second-hand-group">
            <line
              class="second-hand"
              x1="${cx}"
              y1="${(cy + secTail).toFixed(2)}"
              x2="${cx}"
              y2="${(cy - secLen).toFixed(2)}"
              stroke-width="${isRetro ? '2.2' : '1.8'}"
            />
            ${isRetro ? svg`
              <circle class="second-lollipop" cx="${cx}" cy="${(cy - secLen * 0.78).toFixed(2)}" r="${Math.max(3, minDim * 0.022).toFixed(1)}" />
            ` : ''}
          </g>
        ` : ''}

        <circle class="center-cap-outer" cx="${cx}" cy="${cy}" r="${(centerR + 1.2).toFixed(1)}" />
        <circle class="center-cap-inner" cx="${cx}" cy="${cy}" r="${(centerR * 0.55).toFixed(1)}" />
      </svg>

      ${showDate ? html`
        <div class="analog-date-pill" id="date-display" style="font-size: ${Math.max(9.5, Math.min(13, minDim * 0.056))}px"></div>
      ` : ''}
    `;
  }

  private _renderDigitalDial(w: number, h: number, radius: number, minDim: number) {
    const showDate = this.config.show_date !== false && minDim >= 84;
    const is12h = this.config.time_format === '12h';
    const tz = this._resolveTimezone();
    const tzBadge = this._formatTimezoneBadge(tz);
    const isWide = w > h * 1.45;
    const timeSize = isWide
      ? Math.min(h * 0.44, w * 0.24)
      : minDim * (is12h ? 0.235 : 0.26);
    const dateSize = Math.max(10, Math.min(16, minDim * 0.072));

    const showSvg = this.config.show_ticks !== false || this._normalizedTimers.length > 0;

    return html`
      ${showSvg ? html`
        <svg class="clock-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
          <g id="timer-bg-layer" class="timer-bg-layer"></g>
          ${this._renderTicks(w, h, radius, minDim, false)}
          <g id="timer-fg-layer" class="timer-fg-layer"></g>
        </svg>
      ` : ''}

      <div class="digital-container">
        ${tzBadge && minDim >= 120 ? html`
          <div class="tz-pill">${tzBadge}</div>
        ` : ''}

        <div class="time-row">
          <span class="time-big" id="time-display" style="font-size: ${Math.max(18, timeSize).toFixed(1)}px">--:--</span>
          ${is12h ? html`
            <span class="ampm" id="ampm-display" style="font-size: ${Math.max(10, timeSize * 0.28).toFixed(1)}px"></span>
          ` : ''}
        </div>

        ${showDate ? html`
          <div class="date-rule"></div>
          <div class="date-small" id="date-display" style="font-size: ${dateSize.toFixed(1)}px"></div>
        ` : ''}
      </div>
    `;
  }

  render() {
    if (!this.config) return html``;

    const w = this._width || 220;
    const h = this._height || 220;
    const minDim = Math.min(w, h);
    const radius = this._borderRadius || Math.min(20, minDim * 0.14);
    const isAnalog = this.config.display_mode === 'analog';
    const isSlick = this.config.surface_style !== 'theme';
    const fontStyle = this.config.font_style || 'standard';
    const phase = this._computeAmbientPhase();
    const palette = AMBIENT_PALETTES[phase];

    return html`
      <ha-card class="clock-card ${isSlick ? 'surface-slick' : 'surface-theme'} font-${fontStyle}">
        ${isSlick ? html`
          ${this.config.lite ? html`
            <div class="bg-layer" style="background-color: ${blendFlat(palette.surface, palette.primaryGlow, 0.3)};"></div>
          ` : html`
            <div class="bg-layer" style="background-color: ${palette.surface};">
              <div class="glow glow-primary" style="background-color: ${palette.primaryGlow};"></div>
              <div class="glow glow-secondary" style="background-color: ${palette.secondaryGlow};"></div>
            </div>
          `}
        ` : ''}

        <div class="content-layer">
          ${isAnalog
            ? this._renderAnalogDial(w, h, radius, minDim)
            : this._renderDigitalDial(w, h, radius, minDim)}
        </div>
      </ha-card>
    `;
  }

  static get styles() {
    return [css`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        isolation: isolate;
      }

      ha-card.clock-card {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        box-sizing: border-box;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        container-type: inline-size;
      }

      ha-card.surface-slick {
        background: transparent;
        color: #ffffff;
        --clock-fg: rgba(255, 255, 255, 0.96);
        --clock-muted: rgba(255, 255, 255, 0.72);
        --clock-tick-hour: rgba(255, 255, 255, 0.56);
        --clock-tick-min: rgba(255, 255, 255, 0.2);
        --clock-accent: #ff9f2e;
        --clock-accent-soft: rgba(255, 159, 46, 0.58);
        --clock-accent-faint: rgba(255, 159, 46, 0.28);
        --clock-pill-bg: rgba(0, 0, 0, 0.24);
      }

      ha-card.surface-theme {
        background: var(--ha-card-background, var(--card-background-color, white));
        color: var(--primary-text-color);
        --clock-fg: var(--primary-text-color);
        --clock-muted: var(--secondary-text-color);
        --clock-tick-hour: var(--primary-text-color);
        --clock-tick-min: var(--secondary-text-color);
        --clock-accent: #ff9500;
        --clock-accent-soft: rgba(255, 149, 0, 0.55);
        --clock-accent-faint: rgba(255, 149, 0, 0.25);
        --clock-pill-bg: rgba(127, 127, 127, 0.14);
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
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.2));
      }
      .glow {
        position: absolute;
        inset: 0;
        transition: background-color 1s ease, opacity 1s ease;
      }
      .glow-primary {
        opacity: 0.7;
        -webkit-mask-image: radial-gradient(75% 70% at 18% 8%, #000 10%, transparent 100%);
        mask-image: radial-gradient(75% 70% at 18% 8%, #000 10%, transparent 100%);
      }
      .glow-secondary {
        opacity: 0.5;
        -webkit-mask-image: radial-gradient(70% 65% at 88% 92%, #000 10%, transparent 100%);
        mask-image: radial-gradient(70% 65% at 88% 92%, #000 10%, transparent 100%);
      }

      .content-layer {
        position: relative;
        z-index: 1;
        width: 100%;
        height: 100%;
      }

      .clock-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }

      /* Perimeter Ticks */
      .tick {
        stroke-linecap: round;
      }
      .hour-tick {
        stroke: var(--clock-tick-hour);
      }
      .minute-tick {
        stroke: var(--clock-tick-min);
        stroke-opacity: 0.72;
      }
      ha-card.surface-theme .minute-tick {
        stroke-opacity: 0.35;
      }

      /* Digital active second tick + subtle 2-step trail */
      .tick.active-tick {
        stroke: var(--clock-accent);
        stroke-opacity: 1;
        stroke-width: 3.4px;
      }
      .tick.trail-1 {
        stroke: var(--clock-accent-soft);
        stroke-opacity: 1;
        stroke-width: 2.2px;
      }
      .tick.trail-2 {
        stroke: var(--clock-accent-faint);
        stroke-opacity: 1;
      }

      /* Font styles */
      .font-standard {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        --time-weight: 500;
        --analog-num-weight: 600;
        --time-tracking: -0.02em;
      }
      .font-thin {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        --time-weight: 200;
        --analog-num-weight: 300;
        --time-tracking: -0.03em;
      }
      .font-retro {
        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        --time-weight: 700;
        --analog-num-weight: 700;
        --time-tracking: 0.01em;
      }

      /* Analog Elements */
      text.analog-num {
        fill: var(--clock-fg);
        opacity: 0.88;
        font-weight: var(--analog-num-weight);
        text-anchor: middle;
        dominant-baseline: central;
        user-select: none;
      }
      .hand {
        stroke: var(--clock-fg);
        stroke-linecap: round;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.32));
      }
      .minute-hand {
        opacity: 0.94;
      }
      .second-hand {
        stroke: var(--clock-accent);
        stroke-linecap: round;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
      }
      .second-lollipop {
        fill: var(--clock-accent);
      }
      .center-cap-outer {
        fill: var(--clock-accent);
      }
      .center-cap-inner {
        fill: var(--clock-fg);
      }

      .analog-date-pill {
        position: absolute;
        left: 50%;
        bottom: 16%;
        transform: translateX(-50%);
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--clock-pill-bg);
        color: var(--clock-muted);
        font-weight: 500;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        white-space: nowrap;
        pointer-events: none;
        user-select: none;
        font-variant-numeric: tabular-nums;
      }

      /* Digital Layout */
      .digital-container {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 16%;
        box-sizing: border-box;
        text-align: center;
        color: var(--clock-fg);
        pointer-events: none;
        user-select: none;
      }

      .tz-pill {
        margin-bottom: clamp(3px, 1.8cqi, 7px);
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--clock-pill-bg);
        color: var(--clock-muted);
        font-size: clamp(0.54rem, 3.2cqi, 0.72rem);
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        white-space: nowrap;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .time-row {
        display: inline-flex;
        align-items: baseline;
        justify-content: center;
        gap: 4px;
      }

      .time-big {
        font-weight: var(--time-weight);
        line-height: 1;
        letter-spacing: var(--time-tracking);
        font-variant-numeric: tabular-nums;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
        white-space: nowrap;
      }

      ha-card.surface-theme .time-big {
        text-shadow: none;
      }

      .ampm {
        font-weight: 500;
        color: var(--clock-muted);
        letter-spacing: 0.04em;
        white-space: nowrap;
      }

      .date-rule {
        width: clamp(28px, 24cqi, 56px);
        height: 1px;
        margin: clamp(5px, 2.2cqi, 9px) 0 clamp(4px, 1.8cqi, 7px);
        background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0.02),
          rgba(255, 255, 255, 0.28) 30%,
          rgba(255, 255, 255, 0.28) 70%,
          rgba(255, 255, 255, 0.02)
        );
      }

      ha-card.surface-theme .date-rule {
        background: linear-gradient(
          to right,
          transparent,
          var(--divider-color, rgba(127, 127, 127, 0.35)) 30%,
          var(--divider-color, rgba(127, 127, 127, 0.35)) 70%,
          transparent
        );
      }

      .date-small {
        color: var(--clock-muted);
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
    `, liteStyles];
  }
}

const TIMER_ENTITY_SCHEMA: SchemaItem[] = [
  {
    name: "entity",
    label: "Entität",
    selector: { entity: { domain: ["sensor", "timer"] } },
  },
];

// --- EDITOR (LIT) ---
class SquircleClockEditor extends LitElement {
  hass!: HomeAssistant;
  _config!: SquircleClockCardConfig;

  static get properties() {
    return {
      hass: { attribute: false },
      _config: { state: true },
    };
  }

  setConfig(config: SquircleClockCardConfig) {
    this._config = config;
  }

  private _emitConfig(newConfig: SquircleClockCardConfig) {
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: newConfig },
      bubbles: true,
      composed: true,
    }));
  }

  _valueChanged(ev: CustomEvent) {
    if (!this._config || !this.hass) return;
    const newConfig = { ...this._config, ...ev.detail.value };
    this._emitConfig(newConfig);
  }

  private _getTimerList(): SquircleClockTimerConfig[] {
    return (this._config?.timers || []).map((item, idx) => {
      if (typeof item === 'string') {
        return { entity: item, color: DEFAULT_TIMER_COLORS[idx % DEFAULT_TIMER_COLORS.length] };
      }
      return {
        entity: item.entity || '',
        name: item.name,
        color: item.color || DEFAULT_TIMER_COLORS[idx % DEFAULT_TIMER_COLORS.length],
      };
    });
  }

  private _updateTimer(index: number, patch: Partial<SquircleClockTimerConfig>) {
    const list = this._getTimerList();
    list[index] = { ...list[index], ...patch };
    this._emitConfig({ ...this._config, timers: list });
  }

  private _addTimer() {
    const list = this._getTimerList();
    list.push({
      entity: '',
      color: DEFAULT_TIMER_COLORS[list.length % DEFAULT_TIMER_COLORS.length],
    });
    this._emitConfig({ ...this._config, timers: list });
  }

  private _removeTimer(index: number) {
    const list = this._getTimerList();
    list.splice(index, 1);
    const nextConfig: SquircleClockCardConfig = { ...this._config };
    if (list.length) {
      nextConfig.timers = list;
    } else {
      delete nextConfig.timers;
    }
    this._emitConfig(nextConfig);
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const timers = this._getTimerList();

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${CARD_SCHEMA}
        .computeLabel=${(s: SchemaItem) => s.label || s.name}
        @value-changed=${this._valueChanged}
      ></ha-form>

      <div class="timers-section">
        <div class="timers-header">
          <div class="timers-title">Timer-Geräte</div>
          <button type="button" class="add-btn" @click=${this._addTimer}>+ Timer hinzufügen</button>
        </div>
        <div class="timers-hint">
          Unterstützt Timestamp-Sensoren (z. B. Alexa), Restzeit-Sensoren (z. B. Backrohr/Kochfeld) und HA-Timer.
        </div>
        ${timers.map(
          (timer, idx) => html`
            <div class="timer-row">
              <input
                type="color"
                class="color-input"
                .value=${timer.color || DEFAULT_TIMER_COLORS[idx % DEFAULT_TIMER_COLORS.length]}
                title="Farbe"
                @change=${(e: Event) =>
                  this._updateTimer(idx, { color: (e.target as HTMLInputElement).value })}
              />
              <ha-form
                class="entity-selector"
                .hass=${this.hass}
                .data=${{ entity: timer.entity }}
                .schema=${TIMER_ENTITY_SCHEMA}
                .computeLabel=${(s: SchemaItem) => s.label || s.name}
                @value-changed=${(e: CustomEvent) =>
                  this._updateTimer(idx, { entity: e.detail.value?.entity || '' })}
              ></ha-form>
              <button
                type="button"
                class="remove-btn"
                title="Entfernen"
                @click=${() => this._removeTimer(idx)}
              >✕</button>
            </div>
          `
        )}
      </div>
    `;
  }

  static get styles() {
    return css`
      .timers-section {
        margin-top: 16px;
        padding-top: 14px;
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      }
      .timers-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 4px;
      }
      .timers-title {
        font-size: 14px;
        font-weight: 500;
        color: var(--primary-text-color);
      }
      .timers-hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 10px;
      }
      .timer-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
      }
      .color-input {
        width: 34px;
        height: 34px;
        padding: 2px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
        border-radius: 6px;
        background: transparent;
        cursor: pointer;
        flex: 0 0 auto;
      }
      .entity-selector {
        flex: 1 1 auto;
        min-width: 0;
      }
      .add-btn,
      .remove-btn {
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
        border-radius: 6px;
        background: transparent;
        color: var(--primary-text-color);
        cursor: pointer;
        font-size: 12px;
        padding: 6px 10px;
      }
      .remove-btn {
        padding: 6px 8px;
        flex: 0 0 auto;
      }
      .add-btn:hover,
      .remove-btn:hover {
        background: rgba(127, 127, 127, 0.12);
      }
    `;
  }
}

if (!customElements.get('slick-squircle-clock-card')) {
  customElements.define('slick-squircle-clock-card', SquircleClockCard);
}
if (!customElements.get('slick-squircle-clock-editor')) {
  customElements.define('slick-squircle-clock-editor', SquircleClockEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "slick-squircle-clock-card",
  name: "Slick Squircle Clock",
  preview: true,
  description: "A customizable clock card with analog and digital modes."
});
