/**
 * Person Card
 * @version 0.3.0
 */

import { LitElement, html, css, type PropertyValues } from 'lit';
import type {
  HomeAssistant,
  PersonCardConfig,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';

const CARD_VERSION = "0.3.0";

console.info(
  `%c PERSON-CARD %c ${CARD_VERSION} `,
  'color: white; background: #9c27b0; font-weight: 700;',
  'color: #9c27b0; background: white; font-weight: 700;'
);

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export class PersonCard extends LitElement {
  hass!: HomeAssistant;
  config!: PersonCardConfig;
  private _entityIds = new Set<string>();

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
    };
  }

  static getConfigElement() {
    return document.createElement("slick-person-card-editor");
  }

  static getStubConfig(hass: HomeAssistant): PersonCardConfig {
    let people: string[] = [];
    if (hass?.states) {
      people = Object.keys(hass.states).filter((eid) => eid.startsWith('person.'));
    }

    return {
      type: "custom:slick-person-card",
      people,
      layout: "wrap",
      align: "end",
      size: 38,
      show_status_dot: true,
    };
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return {
      rows: 1,
      columns: 4,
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

  setConfig(config: PersonCardConfig) {
    if (!config) throw new Error("Invalid configuration");

    const newConfig: PersonCardConfig = {
      layout: "wrap",
      align: "end",
      size: 38,
      show_status_dot: true,
      ...config,
    };

    // Migrate 'entity' to 'people' for badge/single compatibility
    if (newConfig.entity && (!newConfig.people || newConfig.people.length === 0)) {
      newConfig.people = [newConfig.entity];
    }

    if (newConfig.layout && !['wrap', 'horizontal'].includes(newConfig.layout)) {
      throw new Error("layout must be wrap or horizontal");
    }
    if (newConfig.align && !['start', 'center', 'end'].includes(newConfig.align)) {
      throw new Error(`Invalid align: ${newConfig.align}`);
    }

    this.config = newConfig;
    this._entityIds = collectConfigEntityIds(this.config);
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return hasRelevantChange(changedProps, this.hass, this._entityIds);
  }

  private _openMoreInfo(entityId: string, event?: Event) {
    event?.stopPropagation();
    this.dispatchEvent(new CustomEvent('hass-more-info', {
      detail: { entityId },
      bubbles: true,
      composed: true,
    }));
  }

  private _handleKeyDown(event: KeyboardEvent, entityId: string) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this._openMoreInfo(entityId, event);
  }

  private _formatStateLabel(state: string): string {
    if (typeof this.hass?.localize === 'function') {
      const loc = this.hass.localize(`component.person.entity_component._.state.${state}`);
      if (loc) return loc;
    }
    const isDe = (this.hass?.language || navigator.language || 'de').toLowerCase().startsWith('de');
    if (state === 'home') return isDe ? 'Zuhause' : 'Home';
    if (state === 'not_home') return isDe ? 'Abwesend' : 'Away';
    return state;
  }

  render() {
    if (!this.config || !this.hass) return html``;

    const people = this.config.people || [];
    if (people.length === 0) return html``;

    const size = Math.max(28, Math.min(64, Number(this.config.size) || 38));
    const isHorizontal = this.config.layout === 'horizontal';
    const align = this.config.align || 'end';
    const showStatusDot = this.config.show_status_dot !== false;

    return html`
      <div
        class="person-container ${isHorizontal ? 'horizontal' : 'wrap'} align-${align}"
        style="--person-size: ${size}px;"
      >
        ${people.map((personId) => {
          const entity = this.hass.states[personId];
          if (!entity) {
            return html`
              <div class="person-badge away missing" title="${personId}" aria-label="${personId}">
                <span class="initials">?</span>
              </div>
            `;
          }

          const state = entity.state || 'unknown';
          const isHome = state === 'home';
          const isInZone = !isHome && !['not_home', 'away', 'unknown', 'unavailable'].includes(state);
          const presenceClass = isHome ? 'home' : isInZone ? 'zone' : 'away';

          const friendlyName = String(entity.attributes?.friendly_name || personId.replace(/^[^.]+\./, ''));
          const entityPicture = typeof entity.attributes?.entity_picture === 'string' && entity.attributes.entity_picture.trim() !== ''
            ? entity.attributes.entity_picture
            : null;
          const stateLabel = this._formatStateLabel(state);
          const tooltip = `${friendlyName} · ${stateLabel}`;

          return html`
            <div
              class="person-badge ${presenceClass}"
              role="button"
              tabindex="0"
              title="${tooltip}"
              aria-label="${tooltip}"
              @click=${(ev: Event) => this._openMoreInfo(personId, ev)}
              @keydown=${(ev: KeyboardEvent) => this._handleKeyDown(ev, personId)}
            >
              <div
                class="avatar ${entityPicture ? 'has-picture' : 'no-picture'}"
                style="${entityPicture ? `background-image: url('${entityPicture}');` : ''}"
              >
                ${!entityPicture ? html`<span class="initials">${getInitials(friendlyName)}</span>` : ''}
              </div>

              ${showStatusDot && (isHome || isInZone) ? html`
                <span class="status-dot ${presenceClass}"></span>
              ` : ''}
            </div>
          `;
        })}
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }

    .person-container {
      display: flex;
      gap: 8px;
      align-items: center;
      height: 100%;
      box-sizing: border-box;
      padding: 6px 8px;
    }
    .person-container.wrap {
      flex-wrap: wrap;
      align-content: center;
    }
    .person-container.horizontal {
      flex-wrap: nowrap;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
    }
    .person-container.horizontal::-webkit-scrollbar {
      display: none;
    }

    .person-container.align-start {
      justify-content: flex-start;
    }
    .person-container.align-center {
      justify-content: center;
    }
    .person-container.align-end {
      justify-content: flex-end;
    }

    .person-badge {
      position: relative;
      width: var(--person-size, 38px);
      height: var(--person-size, 38px);
      border-radius: 50%;
      flex: 0 0 auto;
      cursor: pointer;
      box-sizing: border-box;
      transition: transform 0.18s ease, opacity 0.25s ease;
      user-select: none;
    }
    .person-badge.missing {
      cursor: default;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(31, 46, 59, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: rgba(255, 255, 255, 0.6);
    }
    .person-badge:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.85);
      outline-offset: 2px;
    }
    .person-badge:hover {
      transform: scale(1.05);
    }
    .person-badge:active {
      transform: scale(0.94);
    }

    .avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      box-sizing: border-box;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border: 1.5px solid rgba(255, 255, 255, 0.24);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
      transition: filter 0.3s ease, border-color 0.3s ease, opacity 0.3s ease;
    }

    .avatar.no-picture {
      background: linear-gradient(155deg, #2b4559 0%, #1a2a38 100%);
      color: rgba(255, 255, 255, 0.92);
    }

    .person-badge.home .avatar {
      filter: grayscale(0%);
      border-color: rgba(143, 227, 176, 0.65);
    }

    .person-badge.zone .avatar {
      filter: grayscale(35%) brightness(0.92);
      border-color: rgba(124, 181, 255, 0.55);
    }

    .person-badge.away .avatar {
      filter: grayscale(100%) brightness(0.76);
      border-color: rgba(255, 255, 255, 0.16);
      opacity: 0.78;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
    }

    .initials {
      font-size: calc(var(--person-size, 38px) * 0.36);
      font-weight: 500;
      letter-spacing: 0.02em;
      line-height: 1;
    }

    .status-dot {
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
    .status-dot.home {
      background: #8fe3b0;
    }
    .status-dot.zone {
      background: #7cb5ff;
    }
  `;
}

if (!customElements.get('slick-person-card')) {
  customElements.define('slick-person-card', PersonCard);
}

class PersonCardEditor extends LitElement {
  hass!: HomeAssistant;
  _config!: PersonCardConfig;

  static get properties() {
    return {
      hass: { attribute: false },
      _config: { state: true },
    };
  }

  setConfig(config: PersonCardConfig) {
    const newConfig = { ...config };
    if (newConfig.entity && (!newConfig.people || newConfig.people.length === 0)) {
      newConfig.people = [newConfig.entity];
    }
    this._config = newConfig;
  }

  _valueChanged(ev: CustomEvent) {
    if (!this._config || !this.hass) return;
    const newConfig = { ...this._config, ...ev.detail.value };
    this._config = newConfig;

    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: newConfig },
      bubbles: true,
      composed: true,
    }));
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const schema = [
      {
        name: "people",
        label: "Personen",
        selector: {
          entity: {
            domain: ["person", "device_tracker"],
            multiple: true,
          },
        },
      },
      {
        name: "layout",
        label: "Layout",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "wrap", label: "Mehrzeilig (Wrap)" },
              { value: "horizontal", label: "Horizontal (Scroll)" },
            ],
          },
        },
      },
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
        label: "Größe (px)",
        selector: { number: { mode: "box", min: 28, max: 64 } },
      },
      {
        name: "show_status_dot",
        label: "Status-Punkt anzeigen (Zuhause / Zone)",
        selector: { boolean: {} },
      },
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

if (!customElements.get("slick-person-card-editor")) {
  customElements.define("slick-person-card-editor", PersonCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "slick-person-card",
  name: "Slick Person",
  preview: true,
  description: "Compact circular person presence badges.",
});

window.customBadges = window.customBadges || [];
window.customBadges.push({
  type: "slick-person-card",
  name: "Slick Person Badge",
  description: "Compact circular person presence badges.",
  preview: true,
});
