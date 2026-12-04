/**
 * Notification Badge Card
 * @version 0.4.0
 */

import { LitElement, html, css, type PropertyValues } from 'lit';
import type {
  HomeAssistant,
  HassEntity,
  EntityBadgeConfig,
  NotificationBadgeCardConfig,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';

const CARD_VERSION = "0.4.1";

console.info(
  `%c NOTIFICATION-BADGE-CARD %c ${CARD_VERSION} `,
  'color: white; background: #e91e63; font-weight: 700;',
  'color: #e91e63; background: white; font-weight: 700;'
);

type BadgeTone = 'neutral' | 'good' | 'warn' | 'bad' | 'accent';

interface ArtPalette {
  iconBg: string;
  pillBg: string;
  pillBorder: string;
  dotColor: string;
}

interface RenderedBadge {
  kind: 'calendar' | 'entity';
  entity: string;
  icon: string;
  /** Short uppercase category label (e.g. HAUSTÜR, MUSIK, POST, MÜLL) */
  topLabel: string;
  /** Concise live status text (e.g. Gesperrt, Offen, Entriegelt, Spielt, Bio) */
  statusText: string;
  /** Compact corner pill count (used in icon-only circle mode for calendars) */
  countLabel: string;
  /** Main icon disc color */
  iconBg: string;
  /** Optional custom pill background & border (e.g. album art or media paused/idle grays) */
  pillBg?: string;
  pillBorder?: string;
  /** Semantic status dot color (undefined = no dot) */
  dotColor?: string;
  /** Visual severity tone for pill border & tint */
  tone: BadgeTone;
  active: boolean;
  showPill: boolean;
  title: string;
  entityPicture: string | null;
  tapAction?: Record<string, unknown>;
}

const ART_COLOR_CACHE = new Map<string, ArtPalette | null>();
const ART_COLOR_LISTENERS = new Map<string, Set<() => void>>();
const MAX_ART_CACHE_ENTRIES = 24;

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;
  return [h * 360, s, l];
}

function buildArtPalette(r: number, g: number, b: number): ArtPalette {
  const [hRaw, sRaw] = rgbToHsl(r, g, b);
  const h = Math.round(hRaw);
  const isMono = sRaw < 0.08;
  const iconS = isMono ? 8 : Math.round(Math.min(82, Math.max(46, sRaw * 100 * 1.12)));
  const iconL = isMono ? 44 : 44;
  const pillS = isMono ? 8 : Math.round(Math.min(62, Math.max(28, sRaw * 100 * 0.85)));
  const borderS = isMono ? 12 : Math.round(Math.min(80, Math.max(44, sRaw * 100)));
  const dotS = isMono ? 14 : Math.round(Math.min(88, Math.max(58, sRaw * 100 * 1.15)));

  return {
    iconBg: `hsl(${h}, ${iconS}%, ${iconL}%)`,
    pillBg: `hsla(${h}, ${pillS}%, 19%, 0.88)`,
    pillBorder: `hsla(${h}, ${borderS}%, 62%, 0.56)`,
    dotColor: `hsl(${h}, ${dotS}%, 72%)`,
  };
}

function extractColorFromImage(img: HTMLImageElement): ArtPalette | null {
  const size = 24;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;

  // Quantize into 16x16x16 RGB buckets and prefer saturated mid-tone album colors
  const buckets = new Map<number, { count: number; r: number; g: number; b: number; satSum: number }>();
  let fallbackR = 0;
  let fallbackG = 0;
  let fallbackB = 0;
  let fallbackCount = 0;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    fallbackR += r;
    fallbackG += g;
    fallbackB += b;
    fallbackCount += 1;

    const [, s, l] = rgbToHsl(r, g, b);
    if (l < 0.08 || l > 0.92) continue;

    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const cur = buckets.get(key);
    if (cur) {
      cur.count += 1;
      cur.r += r;
      cur.g += g;
      cur.b += b;
      cur.satSum += s;
    } else {
      buckets.set(key, { count: 1, r, g, b, satSum: s });
    }
  }

  let bestScore = -1;
  let bestBucket: { count: number; r: number; g: number; b: number } | null = null;
  for (const bucket of buckets.values()) {
    const avgSat = bucket.satSum / bucket.count;
    const score = bucket.count * (0.35 + avgSat * 2.4);
    if (score > bestScore) {
      bestScore = score;
      bestBucket = bucket;
    }
  }

  if (bestBucket) {
    return buildArtPalette(
      Math.round(bestBucket.r / bestBucket.count),
      Math.round(bestBucket.g / bestBucket.count),
      Math.round(bestBucket.b / bestBucket.count)
    );
  }
  if (fallbackCount > 0) {
    return buildArtPalette(
      Math.round(fallbackR / fallbackCount),
      Math.round(fallbackG / fallbackCount),
      Math.round(fallbackB / fallbackCount)
    );
  }
  return null;
}

const TONE_DOT_COLORS: Record<BadgeTone, string | undefined> = {
  neutral: undefined,
  good: '#8fe3b0',
  warn: '#ffd56b',
  bad: '#ff8a7a',
  accent: '#7cb5ff',
};

/** Parse ISO date / datetime string into local calendar Y/M/D without UTC shift on date-only strings. */
function parseLocalCalendarDate(raw: string): { y: number; m: number; d: number } | null {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (dateOnly) {
    return {
      y: Number(dateOnly[1]),
      m: Number(dateOnly[2]) - 1,
      d: Number(dateOnly[3]),
    };
  }
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return null;
  return {
    y: parsed.getFullYear(),
    m: parsed.getMonth(),
    d: parsed.getDate(),
  };
}

/** DST-safe whole-day difference between today (local) and a target calendar date. */
function getDaysUntil(dateStr: string, now: Date): number | null {
  const target = parseLocalCalendarDate(dateStr);
  if (!target) return null;
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const targetUtc = Date.UTC(target.y, target.m, target.d);
  return Math.round((targetUtc - todayUtc) / 86400000);
}

function shortFriendlyLabel(entityId: string, stateObj?: HassEntity): string {
  const raw = String(stateObj?.attributes?.friendly_name || entityId.replace(/^[^.]+\./, '').replace(/_/g, ' ')).trim();
  if (!raw) return '';
  const firstPart = raw.split(/\s*[-–·:]\s*/)[0].trim();
  return firstPart.length > 14 ? `${firstPart.slice(0, 13)}…` : firstPart;
}

export class NotificationBadgeCard extends LitElement {
  hass!: HomeAssistant;
  config!: NotificationBadgeCardConfig;

  private _entityIds = new Set<string>();
  private _dayTick = 0;
  private _artTick = 0;
  private _midnightTimer?: number;

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
      _dayTick: { state: true },
      _artTick: { state: true },
    };
  }

  static getConfigElement() {
    return document.createElement("slick-notification-badge-card-editor");
  }

  static getStubConfig(): NotificationBadgeCardConfig {
    return {
      type: "custom:slick-notification-badge-card",
      calendars: [],
      entities: [],
      align: "end",
      size: 38,
      show_status: true,
    };
  }

  getCardSize(): number {
    return 1;
  }

  getGridOptions() {
    return {
      rows: 1,
      columns: 6,
      min_rows: 1,
      min_columns: 2,
    };
  }

  getLayoutOptions() {
    return {
      grid_rows: 1,
      grid_columns: 2,
      grid_min_rows: 1,
      grid_min_columns: 1,
    };
  }

  setConfig(config: NotificationBadgeCardConfig) {
    if (!config) throw new Error("Invalid configuration");

    const newConfig: NotificationBadgeCardConfig = {
      align: 'end',
      size: 38,
      show_status: true,
      ...config,
    };

    if (newConfig.align && !['start', 'center', 'end'].includes(newConfig.align)) {
      throw new Error(`Invalid align: ${newConfig.align}`);
    }

    this.config = newConfig;
    this._entityIds = collectConfigEntityIds(this.config);
    this._scheduleMidnightRefresh();
  }

  private _onVisibilityChange = () => {
    if (document.hidden) {
      this._clearMidnightTimer();
    } else if (this.isConnected && this.config?.calendars?.length) {
      this._dayTick += 1;
      this._scheduleMidnightRefresh();
    }
  };

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('visibilitychange', this._onVisibilityChange);
    this._scheduleMidnightRefresh();
  }

  disconnectedCallback() {
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    this._clearMidnightTimer();
    super.disconnectedCallback();
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return hasRelevantChange(changedProps, this.hass, this._entityIds);
  }

  private _clearMidnightTimer(): void {
    if (this._midnightTimer !== undefined) {
      window.clearTimeout(this._midnightTimer);
      this._midnightTimer = undefined;
    }
  }

  private _scheduleMidnightRefresh(): void {
    this._clearMidnightTimer();
    if (!this.isConnected || document.hidden || !this.config?.calendars?.length) return;

    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 15, 0);
    const delayMs = Math.max(1000, nextMidnight.getTime() - now.getTime());

    this._midnightTimer = window.setTimeout(() => {
      this._dayTick += 1;
      this._scheduleMidnightRefresh();
    }, delayMs);
  }

  private _handleEntityTap(entityId: string, tapAction?: Record<string, unknown>, event?: Event) {
    event?.stopPropagation();
    if (tapAction) {
      this.dispatchEvent(new CustomEvent('hass-action', {
        detail: { config: { entity: entityId, tap_action: tapAction }, action: 'tap' },
        bubbles: true,
        composed: true,
      }));
      return;
    }
    this.hass.callService('homeassistant', 'turn_off', {
      entity_id: entityId,
    });
  }

  private _handleCalendarTap(entityId: string, event?: Event) {
    event?.stopPropagation();
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true,
    }));
  }

  private _handleBadgeKeyDown(event: KeyboardEvent, badge: RenderedBadge) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (badge.kind === 'calendar') {
      this._handleCalendarTap(badge.entity, event);
    } else {
      this._handleEntityTap(badge.entity, badge.tapAction, event);
    }
  }

  // --- SMART STATUS & DOOR/LOCK RESOLVER ---

  private _resolveDoorLockStatus(
    doorObj: HassEntity | undefined,
    lockObj: HassEntity | undefined,
    isDe: boolean
  ): { statusText: string; tone: BadgeTone; iconOverride?: string; bgOverride?: string } {
    const doorOpen = doorObj?.state === 'on' || lockObj?.state === 'open';
    const doorKnown = doorObj && doorObj.state !== 'unknown' && doorObj.state !== 'unavailable';
    const lockState = lockObj?.state;

    // 1. Door open always has highest visual priority
    if (doorOpen) {
      return {
        statusText: isDe ? 'Offen' : 'Open',
        tone: 'bad',
        bgOverride: '#cf3c32',
      };
    }

    // 2. Lock state (when door is closed or no separate door sensor)
    if (lockState === 'jammed') {
      return {
        statusText: isDe ? 'Blockiert' : 'Jammed',
        tone: 'bad',
        bgOverride: '#cf3c32',
      };
    }
    if (lockState === 'unlocking' || lockState === 'locking') {
      return {
        statusText: lockState === 'locking'
          ? (isDe ? 'Sperrt…' : 'Locking…')
          : (isDe ? 'Öffnet…' : 'Unlocking…'),
        tone: 'warn',
      };
    }
    if (lockState === 'unlocked') {
      return {
        statusText: doorKnown
          ? (isDe ? 'Zu · Entriegelt' : 'Closed · Unlocked')
          : (isDe ? 'Entriegelt' : 'Unlocked'),
        tone: 'warn',
        bgOverride: '#c77d24',
      };
    }
    if (lockState === 'locked') {
      return {
        statusText: isDe ? 'Gesperrt' : 'Locked',
        tone: 'good',
      };
    }

    // 3. Only door sensor available
    if (doorKnown) {
      return {
        statusText: isDe ? 'Geschlossen' : 'Closed',
        tone: 'good',
      };
    }

    return {
      statusText: isDe ? 'Unbekannt' : 'Unknown',
      tone: 'neutral',
    };
  }

  private _ensureArtColor(url: string): ArtPalette | null {
    if (ART_COLOR_CACHE.has(url)) {
      return ART_COLOR_CACHE.get(url) ?? null;
    }

    const notify = () => {
      if (this.isConnected) {
        this._artTick += 1;
      }
    };

    const existingListeners = ART_COLOR_LISTENERS.get(url);
    if (existingListeners) {
      existingListeners.add(notify);
      return null;
    }

    const listeners = new Set<() => void>([notify]);
    ART_COLOR_LISTENERS.set(url, listeners);

    const img = new Image();
    if (!url.startsWith('/') && !url.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }

    const finish = (palette: ArtPalette | null) => {
      const pending = ART_COLOR_LISTENERS.get(url);
      ART_COLOR_LISTENERS.delete(url);
      if (ART_COLOR_CACHE.size >= MAX_ART_CACHE_ENTRIES) {
        const oldestKey = ART_COLOR_CACHE.keys().next().value;
        if (oldestKey !== undefined) ART_COLOR_CACHE.delete(oldestKey);
      }
      ART_COLOR_CACHE.set(url, palette);
      if (palette && pending) {
        pending.forEach((cb) => cb());
      }
    };

    img.onload = () => {
      try {
        finish(extractColorFromImage(img));
      } catch {
        // Cross-origin canvas taint fallback
        finish(null);
      }
    };
    img.onerror = () => finish(null);
    img.src = url;
    return null;
  }

  private _resolveEntityMeta(
    ent: EntityBadgeConfig,
    stateObj: HassEntity,
    isActive: boolean,
    isDe: boolean
  ): {
    topLabel: string;
    statusText: string;
    tone: BadgeTone;
    iconBg: string;
    pillBg?: string;
    pillBorder?: string;
    dotColorOverride?: string;
  } {
    const domain = ent.entity.split('.')[0];
    const defaultActiveBg = ent.color || '#ff9f2e';
    const defaultInactiveBg = ent.inactive_color || 'rgba(42, 58, 74, 0.72)';
    const baseIconBg = isActive ? defaultActiveBg : defaultInactiveBg;

    // A) Combined Front-Door / Lock+Contact status (e.g. Doorbell + lock.haustuere + binary_sensor.haustuere_door_sensor)
    const doorObj = ent.door_entity
      ? this.hass.states[ent.door_entity]
      : (domain === 'binary_sensor' && stateObj.attributes?.device_class === 'door' ? stateObj : undefined);
    const lockObj = ent.lock_entity
      ? this.hass.states[ent.lock_entity]
      : (domain === 'lock' ? stateObj : undefined);

    if (doorObj || lockObj) {
      const doorRes = this._resolveDoorLockStatus(doorObj, lockObj, isDe);
      const topLabel = ent.label
        || (domain === 'event' ? (isDe ? 'Haustür' : 'Front door') : shortFriendlyLabel(ent.entity, lockObj || doorObj || stateObj));
      return {
        topLabel,
        statusText: doorRes.statusText,
        tone: doorRes.tone,
        iconBg: doorRes.bgOverride || (ent.color || defaultActiveBg),
      };
    }

    // B) Optional secondary status_entity
    const statusObj = ent.status_entity ? this.hass.states[ent.status_entity] : stateObj;
    const statusDomain = (ent.status_entity || ent.entity).split('.')[0];
    const rawState = statusObj?.state || 'unknown';

    // C) Media Player: Now-Playing album-cover color | light gray paused | dark gray inactive
    if (statusDomain === 'media_player') {
      const topLabel = ent.label || (isDe ? 'Musik' : 'Media');
      const mediaTitle = typeof statusObj?.attributes?.media_title === 'string'
        ? statusObj.attributes.media_title.trim()
        : '';

      if (rawState === 'playing') {
        // Prefer HA's same-origin proxy (`entity_picture_local`) so canvas pixel sampling avoids CORS
        const artUrl =
          (typeof statusObj?.attributes?.entity_picture_local === 'string' && statusObj.attributes.entity_picture_local.trim()) ||
          (typeof statusObj?.attributes?.entity_picture === 'string' && statusObj.attributes.entity_picture.trim()) ||
          '';
        const artPalette = ent.use_art_colors !== false && artUrl ? this._ensureArtColor(artUrl) : null;

        return {
          topLabel,
          statusText: mediaTitle || (isDe ? 'Spielt' : 'Playing'),
          tone: 'good',
          iconBg: artPalette?.iconBg || defaultActiveBg,
          pillBg: artPalette?.pillBg,
          pillBorder: artPalette?.pillBorder,
          dotColorOverride: artPalette?.dotColor,
        };
      }

      if (rawState === 'paused') {
        return {
          topLabel,
          statusText: isDe ? 'Pausiert' : 'Paused',
          tone: 'neutral',
          iconBg: '#8e98a4',
          pillBg: 'rgba(116, 126, 138, 0.38)',
          pillBorder: 'rgba(210, 220, 232, 0.44)',
          dotColorOverride: '#cfd8e3',
        };
      }

      return {
        topLabel,
        statusText: rawState === 'off' ? (isDe ? 'Aus' : 'Off') : (isDe ? 'Bereit' : 'Idle'),
        tone: 'neutral',
        iconBg: '#343a42',
        pillBg: 'rgba(34, 38, 44, 0.72)',
        pillBorder: 'rgba(255, 255, 255, 0.12)',
      };
    }

    // D) Doorbell / Event entity without door/lock link
    if (statusDomain === 'event') {
      const topLabel = ent.label || (isDe ? 'Klingel' : 'Doorbell');
      const ts = new Date(rawState);
      if (!Number.isNaN(ts.getTime())) {
        const diffMin = Math.floor((Date.now() - ts.getTime()) / 60000);
        const timeStr = ts.toLocaleTimeString(this.hass.language || 'de-DE', { hour: '2-digit', minute: '2-digit' });
        return {
          topLabel,
          statusText: diffMin < 2 ? (isDe ? 'Klingelt!' : 'Ringing!') : timeStr,
          tone: diffMin < 2 ? 'warn' : 'accent',
          iconBg: ent.color || defaultActiveBg,
        };
      }
      return {
        topLabel,
        statusText: isDe ? 'Live' : 'Live',
        tone: 'accent',
        iconBg: ent.color || defaultActiveBg,
      };
    }

    // E) Input Boolean / Mailbox / Alert Switches
    if (statusDomain === 'input_boolean' || statusDomain === 'switch') {
      const isMail = ent.entity.includes('mail') || ent.entity.includes('post') || ent.icon === 'mdi:mailbox';
      const topLabel = ent.label || (isMail ? (isDe ? 'Post' : 'Mail') : shortFriendlyLabel(ent.entity, stateObj));
      return {
        topLabel,
        statusText: isActive
          ? (isMail ? (isDe ? 'Neue Post' : 'New mail') : (isDe ? 'Aktiv' : 'On'))
          : (isDe ? 'Aus' : 'Off'),
        tone: isActive ? 'warn' : 'neutral',
        iconBg: baseIconBg,
      };
    }

    // F) Binary Sensor
    if (statusDomain === 'binary_sensor') {
      const dc = String(statusObj?.attributes?.device_class || '');
      const topLabel = ent.label || shortFriendlyLabel(ent.entity, stateObj);
      let statusText: string;
      if (dc === 'window' || dc === 'opening' || dc === 'garage_door') {
        statusText = isActive ? (isDe ? 'Offen' : 'Open') : (isDe ? 'Zu' : 'Closed');
      } else if (dc === 'motion' || dc === 'occupancy' || dc === 'presence') {
        statusText = isActive ? (isDe ? 'Erkannt' : 'Detected') : (isDe ? 'Frei' : 'Clear');
      } else {
        statusText = isActive ? (isDe ? 'Aktiv' : 'On') : (isDe ? 'OK' : 'Off');
      }
      return {
        topLabel,
        statusText,
        tone: isActive ? 'warn' : 'good',
        iconBg: baseIconBg,
      };
    }

    // G) Generic Sensor / Fallback
    const unit = statusObj?.attributes?.unit_of_measurement;
    const localized = typeof this.hass?.localize === 'function'
      ? this.hass.localize(`component.${statusDomain}.entity_component._.state.${rawState}`)
      : '';
    const statusText = unit
      ? `${rawState} ${unit}`
      : (localized || (isActive ? (isDe ? 'Aktiv' : 'Active') : rawState));

    return {
      topLabel: ent.label || shortFriendlyLabel(ent.entity, stateObj),
      statusText,
      tone: isActive ? 'accent' : 'neutral',
      iconBg: baseIconBg,
    };
  }

  render() {
    if (!this.config || !this.hass) return html``;

    const now = new Date();
    const isDe = (this.hass.language || navigator.language || 'de').toLowerCase().startsWith('de');
    const cardShowStatus = this.config.show_status !== false;
    const calendarBadges: RenderedBadge[] = [];
    const entityBadges: RenderedBadge[] = [];

    // Process Calendars
    if (Array.isArray(this.config.calendars)) {
      for (const cal of this.config.calendars) {
        const stateObj = this.hass.states[cal.entity];
        if (!stateObj) continue;

        const startTime = stateObj.attributes?.start_time;
        if (typeof startTime !== 'string' || !startTime) continue;

        let daysUntil = getDaysUntil(startTime, now);
        if (daysUntil === null) continue;

        if (daysUntil < 0 && typeof stateObj.attributes?.end_time === 'string') {
          const endMs = new Date(stateObj.attributes.end_time).getTime();
          if (Number.isFinite(endMs) && endMs > now.getTime()) {
            daysUntil = 0;
          }
        }

        const limit = cal.days ?? 7;
        if (daysUntil >= 0 && daysUntil <= limit) {
          const message = String(stateObj.attributes?.message || '').trim();
          const messageLower = message.toLowerCase();
          let useColor = cal.color || 'var(--primary-color, #2c6c82)';

          if (Array.isArray(cal.rules)) {
            for (const rule of cal.rules) {
              if (rule?.pattern && messageLower.includes(String(rule.pattern).toLowerCase())) {
                useColor = rule.color;
                break;
              }
            }
          }

          const daySuffix = daysUntil === 0
            ? (isDe ? 'Heute' : 'Today')
            : daysUntil === 1
              ? (isDe ? 'Morgen' : 'Tomorrow')
              : (isDe ? `in ${daysUntil}T` : `in ${daysUntil}d`);
          const topLabel = cal.label || (cal.icon === 'mdi:trash-can' ? (isDe ? 'Müll' : 'Trash') : shortFriendlyLabel(cal.entity, stateObj));
          const statusText = message ? (daysUntil === 0 ? message : `${message} · ${daysUntil}${isDe ? 'T' : 'd'}`) : daySuffix;

          calendarBadges.push({
            kind: 'calendar',
            entity: cal.entity,
            icon: cal.icon || 'mdi:calendar',
            topLabel,
            statusText,
            countLabel: daysUntil === 0 ? '' : String(daysUntil),
            iconBg: useColor,
            dotColor: undefined,
            tone: 'accent',
            active: true,
            showPill: cal.show_status ?? cardShowStatus,
            title: `${message || topLabel} (${daySuffix})`,
            entityPicture: null,
          });
        }
      }
    }

    // Process Entities
    if (Array.isArray(this.config.entities)) {
      for (const ent of this.config.entities) {
        const stateObj = this.hass.states[ent.entity];
        if (!stateObj) continue;

        const activeStates = ent.active_states ?? ['on', 'active', 'home'];
        const isActive = activeStates.includes(stateObj.state);
        if (isActive || ent.always_show) {
          const pic = stateObj.attributes?.entity_picture;
          const isPicture = isActive && ent.show_picture !== false && typeof pic === 'string' && pic.trim() !== '';
          const meta = this._resolveEntityMeta(ent, stateObj, isActive, isDe);

          entityBadges.push({
            kind: 'entity',
            entity: ent.entity,
            tapAction: ent.tap_action,
            icon: ent.icon || stateObj.attributes?.icon || 'mdi:alert-circle',
            topLabel: meta.topLabel,
            statusText: meta.statusText,
            countLabel: '',
            iconBg: meta.iconBg,
            pillBg: meta.pillBg,
            pillBorder: meta.pillBorder,
            dotColor: meta.dotColorOverride ?? TONE_DOT_COLORS[meta.tone],
            tone: meta.tone,
            active: isActive || meta.tone !== 'neutral' || Boolean(meta.dotColorOverride),
            showPill: ent.show_status ?? cardShowStatus,
            title: `${meta.topLabel}: ${meta.statusText}`,
            entityPicture: isPicture ? pic : null,
          });
        }
      }
    }

    // Combine: Entities first (Left), then Calendars
    const badges = [...entityBadges, ...calendarBadges];
    if (badges.length === 0) {
      return html``;
    }

    const size = Math.max(30, Math.min(64, Number(this.config.size) || 38));
    const discSize = Math.max(24, size - 8);
    const iconSize = Math.round(discSize * 0.62);
    const circleIconSize = Math.round(size * 0.54);
    const align = this.config.align || 'end';

    return html`
      <div
        class="badge-container align-${align}"
        style="--badge-size: ${size}px; --badge-disc-size: ${discSize}px; --badge-icon-size: ${iconSize}px; --circle-icon-size: ${circleIconSize}px;"
      >
        ${badges.map((badge) => badge.showPill ? html`
          <div
            class="badge pill ${badge.kind} tone-${badge.tone} ${badge.active ? 'active' : 'inactive'}"
            style="${badge.pillBg ? `background: ${badge.pillBg};` : ''}${badge.pillBorder ? `border-color: ${badge.pillBorder};` : ''}"
            role="button"
            tabindex="0"
            title="${badge.title}"
            aria-label="${badge.title}"
            @click=${(ev: Event) => badge.kind === 'calendar'
              ? this._handleCalendarTap(badge.entity, ev)
              : this._handleEntityTap(badge.entity, badge.tapAction, ev)}
            @keydown=${(ev: KeyboardEvent) => this._handleBadgeKeyDown(ev, badge)}
          >
            <div class="icon-disc ${badge.entityPicture ? 'has-picture' : ''}" style="background: ${badge.iconBg};">
              ${badge.entityPicture ? html`
                <div class="badge-icon-img" style="background-image: url('${badge.entityPicture}')"></div>
              ` : html`
                <ha-icon icon="${badge.icon}"></ha-icon>
              `}
            </div>
            <div class="pill-text">
              ${badge.topLabel ? html`<span class="pill-top">${badge.topLabel}</span>` : ''}
              <span class="pill-status">
                ${badge.dotColor ? html`<span class="status-dot" style="background: ${badge.dotColor};"></span>` : ''}
                <span class="pill-status-val">${badge.statusText}</span>
              </span>
            </div>
          </div>
        ` : html`
          <div
            class="badge circle ${badge.kind} tone-${badge.tone} ${badge.active ? 'active' : 'inactive'} ${badge.entityPicture ? 'has-picture' : ''}"
            style="background: ${badge.iconBg};"
            role="button"
            tabindex="0"
            title="${badge.title}"
            aria-label="${badge.title}"
            @click=${(ev: Event) => badge.kind === 'calendar'
              ? this._handleCalendarTap(badge.entity, ev)
              : this._handleEntityTap(badge.entity, badge.tapAction, ev)}
            @keydown=${(ev: KeyboardEvent) => this._handleBadgeKeyDown(ev, badge)}
          >
            ${badge.entityPicture ? html`
              <div class="badge-icon-img" style="background-image: url('${badge.entityPicture}')"></div>
            ` : html`
              <ha-icon icon="${badge.icon}"></ha-icon>
            `}
            ${badge.countLabel ? html`<div class="badge-label">${badge.countLabel}</div>` : ''}
            ${badge.dotColor && !badge.countLabel ? html`<span class="circle-dot" style="background: ${badge.dotColor};"></span>` : ''}
          </div>
        `)}
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }

    .badge-container {
      display: flex;
      flex-wrap: nowrap;
      gap: 8px;
      align-items: center;
      padding: 4px 6px;
      height: 100%;
      box-sizing: border-box;
      overflow: visible;
    }
    .badge-container.align-start {
      justify-content: flex-start;
    }
    .badge-container.align-center {
      justify-content: center;
    }
    .badge-container.align-end {
      justify-content: flex-end;
    }

    /* Shared interactive badge base */
    .badge {
      position: relative;
      display: inline-flex;
      align-items: center;
      color: #ffffff;
      cursor: pointer;
      flex: 0 0 auto;
      box-sizing: border-box;
      user-select: none;
      transition: transform 0.16s ease, filter 0.16s ease, border-color 0.3s ease, background-color 0.3s ease;
    }
    .badge:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.85);
      outline-offset: 2px;
    }
    .badge:hover {
      filter: brightness(1.08);
    }
    .badge:active {
      transform: scale(0.95);
    }

    /* --- STATUS PILL MODE (Default) --- */
    .badge.pill {
      height: var(--badge-size, 38px);
      border-radius: 999px;
      padding: 3px 11px 3px 3px;
      gap: 8px;
      background: rgba(20, 30, 42, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      max-width: 175px;
    }
    .badge.pill.tone-good {
      border-color: rgba(143, 227, 176, 0.34);
    }
    .badge.pill.tone-warn {
      background: rgba(54, 41, 24, 0.86);
      border-color: rgba(255, 213, 107, 0.48);
    }
    .badge.pill.tone-bad {
      background: rgba(74, 28, 32, 0.9);
      border-color: rgba(255, 138, 122, 0.62);
      box-shadow: 0 2px 10px rgba(207, 60, 50, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.16);
    }
    .badge.pill.inactive {
      background: rgba(20, 28, 38, 0.58);
      border-color: rgba(255, 255, 255, 0.11);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
    }

    .icon-disc {
      width: var(--badge-disc-size, 30px);
      height: var(--badge-disc-size, 30px);
      border-radius: 50%;
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
      overflow: hidden;
    }
    .badge.pill.inactive .icon-disc {
      border-color: rgba(255, 255, 255, 0.12);
      color: rgba(255, 255, 255, 0.72);
    }

    .pill-text {
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
      line-height: 1;
      gap: 1px;
    }
    .pill-top {
      font-size: 0.56rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.64);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.28;
    }
    .pill-status {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
      font-size: 0.74rem;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.96);
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }
    .badge.pill.inactive .pill-status {
      color: rgba(255, 255, 255, 0.76);
    }
    .pill-status-val {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .status-dot {
      flex: 0 0 auto;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.28);
    }

    /* --- ICON-ONLY CIRCLE MODE (show_status: false) --- */
    .badge.circle {
      width: var(--badge-size, 38px);
      height: var(--badge-size, 38px);
      border-radius: 50%;
      justify-content: center;
      border: 1px solid rgba(255, 255, 255, 0.22);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }
    .badge.circle.inactive {
      border-color: rgba(255, 255, 255, 0.14);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
      color: rgba(255, 255, 255, 0.68);
    }
    .badge.circle.has-picture {
      padding: 0;
      overflow: hidden;
    }

    .badge-icon-img {
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      border-radius: 50%;
    }

    .badge-label {
      position: absolute;
      top: -3px;
      right: -3px;
      background: #ffffff;
      color: #17212e;
      font-size: 0.66rem;
      font-weight: 700;
      line-height: 1;
      min-width: 16px;
      height: 16px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 4px;
      box-sizing: border-box;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
      font-variant-numeric: tabular-nums;
      z-index: 5;
      pointer-events: none;
    }

    .circle-dot {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      box-sizing: border-box;
      border: 2px solid #121820;
      pointer-events: none;
    }

    /* Dead-center <ha-icon> regardless of HA default inline-block / line-height */
    .icon-disc ha-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: var(--badge-icon-size, 18px);
      width: var(--badge-icon-size, 18px);
      height: var(--badge-icon-size, 18px);
      line-height: 0;
      color: currentColor;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.25));
    }
    .badge.circle ha-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: var(--circle-icon-size, 20px);
      width: var(--circle-icon-size, 20px);
      height: var(--circle-icon-size, 20px);
      line-height: 0;
      color: currentColor;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.25));
    }
  `;
}

export class NotificationBadgeCardEditor extends LitElement {
  hass!: HomeAssistant;
  _config!: NotificationBadgeCardConfig;

  static get properties() {
    return {
      hass: { attribute: false },
      _config: { state: true },
    };
  }

  setConfig(config: NotificationBadgeCardConfig) {
    this._config = config;
  }

  _valueChanged(ev: CustomEvent) {
    if (!this._config) return;
    const config = { ...this._config, ...ev.detail.value };
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config },
      bubbles: true,
      composed: true,
    }));
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const schema = [
      { name: "show_status", label: "Status-Text im Badge anzeigen (Pill-Modus)", selector: { boolean: {} } },
      {
        name: "align",
        label: "Ausrichtung",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "end", label: "Rechtsbündig (Standard)" },
              { value: "center", label: "Zentriert" },
              { value: "start", label: "Linksbündig" },
            ],
          },
        },
      },
      {
        name: "size",
        label: "Badge-Höhe (px)",
        selector: { number: { mode: "box", min: 30, max: 64 } },
      },
    ];

    return html`
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${schema}
          .computeLabel=${(s: any) => s.label || s.name}
          @value-changed=${this._valueChanged}
        ></ha-form>
        <p style="margin: 0; font-size: 0.85em; opacity: 0.72;">
          Kalender-Regeln, Entitäts-Listen sowie kombinierte Tür-/Schloss-Entitäten (<code>lock_entity</code>, <code>door_entity</code>) lassen sich im YAML-Editor konfigurieren.
        </p>
      </div>
    `;
  }
}

if (!customElements.get('slick-notification-badge-card')) {
  customElements.define('slick-notification-badge-card', NotificationBadgeCard);
}
if (!customElements.get('slick-notification-badge-card-editor')) {
  customElements.define('slick-notification-badge-card-editor', NotificationBadgeCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "slick-notification-badge-card",
  name: "Slick Notification Badge",
  preview: true,
  description: "Displays compact header status pills for calendar events, door/lock status, and active entities.",
});

window.customBadges = window.customBadges || [];
window.customBadges.push({
  type: "slick-notification-badge-card",
  name: "Slick Notification Badge",
  preview: true,
  description: "Displays compact header status pills for calendar events, door/lock status, and active entities.",
});
