/**
 * Notification Badge Card
 * @version 0.3.0
 */

import { LitElement, html, css, type PropertyValues } from 'lit';
import type {
  HomeAssistant,
  NotificationBadgeCardConfig,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';

const CARD_VERSION = "0.3.0";

console.info(
  `%c NOTIFICATION-BADGE-CARD %c ${CARD_VERSION} `,
  'color: white; background: #e91e63; font-weight: 700;',
  'color: #e91e63; background: white; font-weight: 700;'
);

interface RenderedBadge {
  kind: 'calendar' | 'entity';
  entity: string;
  icon: string;
  label: string;
  color: string;
  active: boolean;
  title: string;
  entityPicture: string | null;
  tapAction?: Record<string, unknown>;
}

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

export class NotificationBadgeCard extends LitElement {
  hass!: HomeAssistant;
  config!: NotificationBadgeCardConfig;

  private _entityIds = new Set<string>();
  private _dayTick = 0;
  private _midnightTimer?: number;

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
      _dayTick: { state: true },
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
    };
  }

  getCardSize(): number {
    return 1;
  }

  getLayoutOptions() {
    return {
      grid_rows: 1,
      grid_columns: 6,
      grid_min_rows: 1,
      grid_min_columns: 2,
    };
  }

  setConfig(config: NotificationBadgeCardConfig) {
    if (!config) throw new Error("Invalid configuration");

    const newConfig: NotificationBadgeCardConfig = {
      align: 'end',
      size: 38,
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

  render() {
    if (!this.config || !this.hass) return html``;

    const now = new Date();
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

        // If an event started earlier but end_time is still today or in the future, treat as ongoing (0 days)
        if (daysUntil < 0 && typeof stateObj.attributes?.end_time === 'string') {
          const endMs = new Date(stateObj.attributes.end_time).getTime();
          if (Number.isFinite(endMs) && endMs > now.getTime()) {
            daysUntil = 0;
          }
        }

        const limit = cal.days ?? 7;
        if (daysUntil >= 0 && daysUntil <= limit) {
          const message = String(stateObj.attributes?.message || '');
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

          calendarBadges.push({
            kind: 'calendar',
            entity: cal.entity,
            icon: cal.icon || 'mdi:calendar',
            label: daysUntil === 0 ? '' : String(daysUntil),
            color: useColor,
            active: true,
            title: message || stateObj.attributes?.friendly_name || cal.entity,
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
          entityBadges.push({
            kind: 'entity',
            entity: ent.entity,
            tapAction: ent.tap_action,
            icon: ent.icon || stateObj.attributes?.icon || 'mdi:alert-circle',
            label: '',
            color: isActive
              ? (ent.color || '#ff9f2e')
              : (ent.inactive_color || 'rgba(30, 42, 54, 0.52)'),
            active: isActive,
            title: stateObj.attributes?.friendly_name || ent.entity,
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

    const size = Math.max(28, Math.min(64, Number(this.config.size) || 38));
    const iconSize = Math.round(size * 0.56);
    const align = this.config.align || 'end';

    return html`
      <div class="badge-container align-${align}" style="--badge-size: ${size}px; --badge-icon-size: ${iconSize}px;">
        ${badges.map((badge) => html`
          <div
            class="badge ${badge.kind} ${badge.active ? 'active' : 'inactive'} ${badge.entityPicture ? 'has-picture' : ''}"
            style="background: ${badge.color};"
            role="button"
            tabindex="0"
            title="${badge.title}"
            aria-label="${badge.title}${badge.label ? ` (${badge.label}d)` : ''}"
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

            ${badge.label ? html`<div class="badge-label">${badge.label}</div>` : ''}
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
      padding: 6px 8px;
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

    .badge {
      position: relative;
      width: var(--badge-size, 38px);
      height: var(--badge-size, 38px);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      cursor: pointer;
      flex: 0 0 auto;
      box-sizing: border-box;
      border: 1px solid rgba(255, 255, 255, 0.22);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);
      transition: transform 0.18s ease, filter 0.18s ease, opacity 0.25s ease, background-color 0.3s ease;
      user-select: none;
    }

    .badge:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.85);
      outline-offset: 2px;
    }

    .badge.inactive {
      border-color: rgba(255, 255, 255, 0.14);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
      color: rgba(255, 255, 255, 0.62);
    }

    .badge.calendar {
      opacity: 0.94;
    }

    .badge.has-picture {
      padding: 0;
      overflow: hidden;
    }

    .badge:hover {
      filter: brightness(1.08);
    }

    .badge:active {
      transform: scale(0.93);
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

    ha-icon {
      --mdc-icon-size: var(--badge-icon-size, 21px);
      width: var(--badge-icon-size, 21px);
      height: var(--badge-icon-size, 21px);
      color: currentColor;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.28));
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
        label: "Badge-Größe (px)",
        selector: { number: { mode: "box", min: 28, max: 64 } },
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
          Kalender-Regeln und Entitäts-Listen lassen sich am flexibelsten im YAML-Editor konfigurieren.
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
  description: "Displays compact header badges for calendar events and active entities.",
});

window.customBadges = window.customBadges || [];
window.customBadges.push({
  type: "slick-notification-badge-card",
  name: "Slick Notification Badge",
  preview: true,
  description: "Displays compact header badges for calendar events and active entities.",
});
