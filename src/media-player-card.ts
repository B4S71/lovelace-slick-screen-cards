/**
 * Media Player Card
 * @version 0.3.0
 */

import { LitElement, html, css, type PropertyValues } from 'lit';
import type {
  HomeAssistant,
  HassEntity,
  MediaPlayerCardConfig,
  MediaPresetConfig,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';
import { getOrExtractArtPalette, type ArtPalette } from './art-colors';

const CARD_VERSION = "0.3.0";

console.info(
  `%c MEDIA-PLAYER-CARD %c ${CARD_VERSION} `,
  'color: white; background: #1db954; font-weight: 700;',
  'color: #1db954; background: white; font-weight: 700;'
);

// Home Assistant MediaPlayerEntityFeature bitmask
const FEATURE = {
  PAUSE: 1,
  SEEK: 2,
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  PREVIOUS_TRACK: 16,
  NEXT_TRACK: 32,
  TURN_ON: 128,
  TURN_OFF: 256,
  PLAY_MEDIA: 512,
  VOLUME_STEP: 1024,
  SELECT_SOURCE: 2048,
  STOP: 4096,
  PLAY: 16384,
  SHUFFLE_SET: 32768,
  BROWSE_MEDIA: 131072,
  REPEAT_SET: 262144,
  GROUPING: 524288,
} as const;

interface CardSurface {
  base: string;
  primaryGlow: string;
  primaryOpacity: number;
  secondaryGlow: string;
  secondaryOpacity: number;
  accent: string;
  dotColor: string;
}

const DEFAULT_PLAYING_SURFACE: CardSurface = {
  base: '#19332b',
  primaryGlow: '#247a5b',
  primaryOpacity: 0.78,
  secondaryGlow: '#205963',
  secondaryOpacity: 0.55,
  accent: '#6be3a8',
  dotColor: '#8fe3b0',
};

const PENDING_ART_SURFACE: CardSurface = {
  base: '#1f2630',
  primaryGlow: '#324052',
  primaryOpacity: 0.65,
  secondaryGlow: '#273342',
  secondaryOpacity: 0.45,
  accent: '#cfd8e3',
  dotColor: '#cfd8e3',
};

const PAUSED_SURFACE: CardSurface = {
  base: '#333a43',
  primaryGlow: '#596575',
  primaryOpacity: 0.64,
  secondaryGlow: '#434d5b',
  secondaryOpacity: 0.45,
  accent: '#cfd8e3',
  dotColor: '#cfd8e3',
};

const INACTIVE_SURFACE: CardSurface = {
  base: '#1b2128',
  primaryGlow: '#2d3744',
  primaryOpacity: 0.52,
  secondaryGlow: '#222b36',
  secondaryOpacity: 0.36,
  accent: '#7c8b9c',
  dotColor: 'rgba(255, 255, 255, 0.42)',
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export class MediaPlayerCard extends LitElement {
  hass!: HomeAssistant;
  config!: MediaPlayerCardConfig;

  private _selectedEntity = '';
  private _entityIds = new Set<string>();
  private _artTick = 0;
  private _sourceMenuOpen = false;

  // Responsive layout state
  private _resizeObserver?: ResizeObserver;
  private _width = 0;
  private _height = 0;

  // Zero-waste 1 Hz progress timer (mutates cached DOM refs directly without Lit re-renders)
  private _progressTimer?: number;
  private _progressFillEl: HTMLElement | null = null;
  private _progressKnobEl: HTMLElement | null = null;
  private _elapsedEl: HTMLElement | null = null;
  private _remainingEl: HTMLElement | null = null;

  // Interactive drag states
  private _scrubbing = false;
  private _scrubPct = 0;
  private _draggingVolume = false;
  private _dragVolumeVal = 0;
  private _lastVolumeSentAt = 0;

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
      _selectedEntity: { state: true },
      _artTick: { state: true },
      _sourceMenuOpen: { state: true },
      _width: { state: true },
      _height: { state: true },
      _scrubbing: { state: true },
      _scrubPct: { state: true },
      _draggingVolume: { state: true },
      _dragVolumeVal: { state: true },
    };
  }

  static getConfigElement() {
    return document.createElement('slick-media-player-card-editor');
  }

  static getStubConfig(hass: HomeAssistant): MediaPlayerCardConfig {
    let entity = '';
    if (hass?.states) {
      const players = Object.keys(hass.states).filter((id) => id.startsWith('media_player.'));
      entity = players.find((id) => hass.states[id].state === 'playing')
        || players.find((id) => hass.states[id].state !== 'unavailable')
        || players[0]
        || '';
    }
    return {
      type: 'custom:slick-media-player-card',
      entity,
      use_art_colors: true,
      show_progress: true,
      show_volume: true,
      show_controls: true,
      show_source: true,
    };
  }

  getCardSize(): number {
    return 4;
  }

  getGridOptions() {
    return {
      rows: 4,
      columns: 12,
      min_rows: 2,
      min_columns: 4,
    };
  }

  getLayoutOptions() {
    return {
      grid_rows: 4,
      grid_columns: 4,
      grid_min_rows: 2,
      grid_min_columns: 2,
    };
  }

  setConfig(config: MediaPlayerCardConfig) {
    if (!config || (!config.entity && !(Array.isArray(config.entities) && config.entities.length > 0))) {
      throw new Error('You need to define a media_player entity');
    }

    const primary = config.entity || config.entities?.[0] || '';
    const newConfig: MediaPlayerCardConfig = {
      use_art_colors: true,
      show_progress: true,
      show_volume: true,
      show_controls: true,
      show_source: true,
      ...config,
      entity: primary,
    };

    const allPlayers = this._playerListFromConfig(newConfig);
    if (!this._selectedEntity || !allPlayers.includes(this._selectedEntity)) {
      this._selectedEntity = primary;
    }

    this.config = newConfig;
    this._entityIds = collectConfigEntityIds(this.config);
  }

  private _playerListFromConfig(cfg: MediaPlayerCardConfig): string[] {
    const set = new Set<string>();
    if (cfg.entity) set.add(cfg.entity);
    if (Array.isArray(cfg.entities)) {
      for (const id of cfg.entities) {
        if (typeof id === 'string' && id.includes('.')) set.add(id);
      }
    }
    return [...set];
  }

  private _activeEntityId(): string {
    return this._selectedEntity || this.config?.entity || '';
  }

  private _onVisibilityChange = () => {
    if (document.hidden) {
      this._stopProgressTimer();
    } else if (this.isConnected) {
      this._syncProgressDom();
      this._scheduleProgressTick();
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
        if (this._width === 0 || prevMode !== nextMode || Math.abs(nextW - this._width) >= 24) {
          this._width = nextW;
          this._height = nextH;
        }
      }
    });
    this._resizeObserver.observe(this);
  }

  disconnectedCallback() {
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    this._stopProgressTimer();
    this._resizeObserver?.disconnect();
    this._resizeObserver = undefined;
    super.disconnectedCallback();
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return hasRelevantChange(changedProps, this.hass, this._entityIds);
  }

  protected updated(): void {
    this._progressFillEl = this.renderRoot.querySelector('#progress-fill');
    this._progressKnobEl = this.renderRoot.querySelector('#progress-knob');
    this._elapsedEl = this.renderRoot.querySelector('#time-elapsed');
    this._remainingEl = this.renderRoot.querySelector('#time-remaining');

    this._syncProgressDom();
    this._scheduleProgressTick();
  }

  private _layoutMode(w: number, h: number): 'tiny' | 'small' | 'large' {
    if (h > 0 && (h < 115 || w < 210)) return 'tiny';
    if (h > 0 && h < 210) return 'small';
    return 'large';
  }

  // --- LIVE PROGRESS TRACKING (O(1) DOM mutation, zero Lit re-render per second) ---

  private _computeCurrentPosition(stateObj?: HassEntity): { pos: number; duration: number } {
    if (!stateObj?.attributes) return { pos: 0, duration: 0 };
    const duration = Number(stateObj.attributes.media_duration);
    if (!Number.isFinite(duration) || duration <= 0) return { pos: 0, duration: 0 };

    const rawPos = Number(stateObj.attributes.media_position);
    let pos = Number.isFinite(rawPos) ? rawPos : 0;

    if (stateObj.state === 'playing' && typeof stateObj.attributes.media_position_updated_at === 'string') {
      const updatedMs = Date.parse(stateObj.attributes.media_position_updated_at);
      if (Number.isFinite(updatedMs)) {
        pos += Math.max(0, (Date.now() - updatedMs) / 1000);
      }
    }
    return { pos: clamp(pos, 0, duration), duration };
  }

  private _syncProgressDom(): void {
    if (this._scrubbing) return;
    const stateObj = this.hass?.states?.[this._activeEntityId()];
    const { pos, duration } = this._computeCurrentPosition(stateObj);
    if (duration <= 0) return;

    const pct = clamp((pos / duration) * 100, 0, 100);
    if (this._progressFillEl) this._progressFillEl.style.width = `${pct.toFixed(2)}%`;
    if (this._progressKnobEl) this._progressKnobEl.style.left = `${pct.toFixed(2)}%`;
    if (this._elapsedEl) this._elapsedEl.textContent = formatTime(pos);
    if (this._remainingEl) this._remainingEl.textContent = `-${formatTime(Math.max(0, duration - pos))}`;
  }

  private _stopProgressTimer(): void {
    if (this._progressTimer !== undefined) {
      window.clearTimeout(this._progressTimer);
      this._progressTimer = undefined;
    }
  }

  private _scheduleProgressTick(): void {
    this._stopProgressTimer();
    if (!this.isConnected || document.hidden || this._scrubbing || this.config?.show_progress === false) return;

    const stateObj = this.hass?.states?.[this._activeEntityId()];
    if (!stateObj || stateObj.state !== 'playing') return;

    const duration = Number(stateObj.attributes?.media_duration);
    if (!Number.isFinite(duration) || duration <= 0) return;

    const delayMs = 1000 - (Date.now() % 1000) + 20;
    this._progressTimer = window.setTimeout(() => {
      this._syncProgressDom();
      this._scheduleProgressTick();
    }, Math.max(80, delayMs));
  }

  // --- SURFACE & ARTWORK COLORS ---

  private _resolveArtworkUrl(stateObj?: HassEntity): string {
    const local = stateObj?.attributes?.entity_picture_local;
    if (typeof local === 'string' && local.trim() !== '') return local.trim();
    const remote = stateObj?.attributes?.entity_picture;
    if (typeof remote === 'string' && remote.trim() !== '') return remote.trim();
    return '';
  }

  private _resolveSurface(state: string, artUrl: string): CardSurface {
    if (state === 'playing' || state === 'buffering') {
      const wantsArt = this.config.use_art_colors !== false && Boolean(artUrl);
      const palette: ArtPalette | null = wantsArt
        ? getOrExtractArtPalette(artUrl, () => {
            if (this.isConnected) this._artTick += 1;
          })
        : null;

      if (palette) {
        return {
          base: palette.surface,
          primaryGlow: palette.primaryGlow,
          primaryOpacity: 0.82,
          secondaryGlow: palette.secondaryGlow,
          secondaryOpacity: 0.56,
          accent: palette.accent,
          dotColor: palette.dotColor,
        };
      }
      return wantsArt ? PENDING_ART_SURFACE : DEFAULT_PLAYING_SURFACE;
    }

    if (state === 'paused') {
      return PAUSED_SURFACE;
    }

    return INACTIVE_SURFACE;
  }

  // --- SERVICE CALLS & INTERACTIONS ---

  private _callMediaService(service: string, data: Record<string, unknown> = {}, event?: Event): void {
    event?.stopPropagation();
    const entityId = this._activeEntityId();
    if (!this.hass || !entityId) return;
    void this.hass.callService('media_player', service, {
      entity_id: entityId,
      ...data,
    });
  }

  private _openMoreInfo(entityId?: string, event?: Event): void {
    event?.stopPropagation();
    const target = entityId || this._activeEntityId();
    if (!target) return;
    this.dispatchEvent(new CustomEvent('hass-more-info', {
      bubbles: true,
      composed: true,
      detail: { entityId: target },
    }));
  }

  private _handleKeyDown(event: KeyboardEvent, fn: () => void): void {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    fn();
  }

  private _togglePlayPause(stateObj: HassEntity, event?: Event): void {
    event?.stopPropagation();
    const features = Number(stateObj.attributes?.supported_features) || 0;
    if (stateObj.state === 'playing') {
      if (features & FEATURE.PAUSE) {
        this._callMediaService('media_pause');
      } else if (features & FEATURE.STOP) {
        this._callMediaService('media_stop');
      } else {
        this._callMediaService('media_play_pause');
      }
    } else {
      if (features & FEATURE.PLAY) {
        this._callMediaService('media_play');
      } else {
        this._callMediaService('media_play_pause');
      }
    }
  }

  private _cycleRepeat(stateObj: HassEntity, event?: Event): void {
    event?.stopPropagation();
    const cur = String(stateObj.attributes?.repeat || 'off');
    const next = cur === 'off' ? 'all' : cur === 'all' ? 'one' : 'off';
    this._callMediaService('repeat_set', { repeat: next });
  }

  private _toggleShuffle(stateObj: HassEntity, event?: Event): void {
    event?.stopPropagation();
    const cur = Boolean(stateObj.attributes?.shuffle);
    this._callMediaService('shuffle_set', { shuffle: !cur });
  }

  private _togglePower(stateObj: HassEntity, event?: Event): void {
    event?.stopPropagation();
    const isOff = stateObj.state === 'off' || stateObj.state === 'standby';
    this._callMediaService(isOff ? 'turn_on' : 'turn_off');
  }

  private _selectSource(source: string, event: Event): void {
    event.stopPropagation();
    this._sourceMenuOpen = false;
    this._callMediaService('select_source', { source });
  }

  private _toggleGroupMember(memberId: string, stateObj: HassEntity, event: Event): void {
    event.stopPropagation();
    const activeId = this._activeEntityId();
    if (!activeId || memberId === activeId) return;
    const members: string[] = Array.isArray(stateObj.attributes?.group_members)
      ? stateObj.attributes.group_members
      : [];
    const isGrouped = members.includes(memberId);

    if (isGrouped) {
      void this.hass.callService('media_player', 'unjoin', { entity_id: memberId });
    } else {
      void this.hass.callService('media_player', 'join', {
        entity_id: activeId,
        group_members: [memberId],
      });
    }
  }

  private _runPreset(preset: MediaPresetConfig, event: Event): void {
    event.stopPropagation();
    if (!this.hass) return;
    if (preset.service) {
      const [domain, service] = preset.service.split('.');
      if (domain && service) {
        void this.hass.callService(domain, service, {
          entity_id: this._activeEntityId(),
          ...(preset.service_data || {}),
        });
      }
      return;
    }
    if (preset.media_content_id) {
      this._callMediaService('play_media', {
        media_content_id: preset.media_content_id,
        media_content_type: preset.media_content_type || 'music',
      });
    }
  }

  // --- POINTER SCRUBBING (PROGRESS) ---

  private _pctFromPointer(ev: PointerEvent, track: HTMLElement): number {
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return clamp(((ev.clientX - rect.left) / rect.width) * 100, 0, 100);
  }

  private _onProgressDown(ev: PointerEvent, canSeek: boolean): void {
    if (!canSeek) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    target.setPointerCapture?.(ev.pointerId);
    this._scrubbing = true;
    this._stopProgressTimer();
    this._scrubPct = this._pctFromPointer(ev, target);
  }

  private _onProgressMove(ev: PointerEvent): void {
    if (!this._scrubbing) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    this._scrubPct = this._pctFromPointer(ev, target);
  }

  private _onProgressUp(ev: PointerEvent, duration: number): void {
    if (!this._scrubbing) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    const pct = this._pctFromPointer(ev, target);
    target.releasePointerCapture?.(ev.pointerId);
    this._scrubbing = false;
    this._scrubPct = pct;

    if (duration > 0) {
      const seekPosition = (pct / 100) * duration;
      this._callMediaService('media_seek', { seek_position: Math.round(seekPosition * 10) / 10 });
    }
    this._scheduleProgressTick();
  }

  // --- POINTER DRAGGING (VOLUME) ---

  private _onVolumeDown(ev: PointerEvent): void {
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    target.setPointerCapture?.(ev.pointerId);
    const val = this._pctFromPointer(ev, target) / 100;
    this._draggingVolume = true;
    this._dragVolumeVal = val;
    this._sendVolumeThrottled(val, true);
  }

  private _onVolumeMove(ev: PointerEvent): void {
    if (!this._draggingVolume) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    const val = this._pctFromPointer(ev, target) / 100;
    this._dragVolumeVal = val;
    this._sendVolumeThrottled(val, false);
  }

  private _onVolumeUp(ev: PointerEvent): void {
    if (!this._draggingVolume) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    const val = this._pctFromPointer(ev, target) / 100;
    target.releasePointerCapture?.(ev.pointerId);
    this._draggingVolume = false;
    this._dragVolumeVal = val;
    this._sendVolumeThrottled(val, true);
  }

  private _sendVolumeThrottled(level: number, force: boolean): void {
    const now = Date.now();
    if (!force && now - this._lastVolumeSentAt < 120) return;
    this._lastVolumeSentAt = now;
    this._callMediaService('volume_set', { volume_level: Math.round(clamp(level, 0, 1) * 100) / 100 });
  }

  // --- TEXT & ICON HELPERS ---

  private _stateLabel(state: string, isDe: boolean): string {
    switch (state) {
      case 'playing': return isDe ? 'Spielt' : 'Playing';
      case 'paused': return isDe ? 'Pausiert' : 'Paused';
      case 'buffering': return isDe ? 'Lädt…' : 'Buffering…';
      case 'off': return isDe ? 'Aus' : 'Off';
      case 'standby': return isDe ? 'Standby' : 'Standby';
      case 'unavailable': return isDe ? 'Nicht verfügbar' : 'Unavailable';
      case 'idle':
      default:
        return isDe ? 'Bereit' : 'Idle';
    }
  }

  private _volumeIcon(vol: number, muted: boolean): string {
    if (muted || vol <= 0.001) return 'mdi:volume-off';
    if (vol < 0.35) return 'mdi:volume-low';
    if (vol < 0.7) return 'mdi:volume-medium';
    return 'mdi:volume-high';
  }

  // --- RENDER ---

  render() {
    if (!this.config || !this.hass) return html``;

    const activeId = this._activeEntityId();
    const stateObj = activeId ? this.hass.states[activeId] : undefined;
    const isDe = (this.hass.language || navigator.language || 'de').toLowerCase().startsWith('de');

    const state = stateObj?.state || 'unavailable';
    const isPlaying = state === 'playing';
    const isPaused = state === 'paused';
    const isBuffering = state === 'buffering';
    const isActiveMedia = isPlaying || isPaused || isBuffering;
    const features = Number(stateObj?.attributes?.supported_features) || 0;

    const artUrl = this._resolveArtworkUrl(stateObj);
    const surface = this._resolveSurface(state, artUrl);

    const playerList = this._playerListFromConfig(this.config);
    const title = this.config.name
      || String(stateObj?.attributes?.friendly_name || activeId.replace(/^media_player\./, '').replace(/_/g, ' '));
    const mediaTitle = typeof stateObj?.attributes?.media_title === 'string'
      ? stateObj.attributes.media_title.trim()
      : '';
    const mediaArtist = typeof stateObj?.attributes?.media_artist === 'string'
      ? stateObj.attributes.media_artist.trim()
      : '';
    const mediaAlbum = typeof stateObj?.attributes?.media_album_name === 'string'
      ? stateObj.attributes.media_album_name.trim()
      : '';
    const source = typeof stateObj?.attributes?.source === 'string'
      ? stateObj.attributes.source.trim()
      : (typeof stateObj?.attributes?.app_name === 'string' ? stateObj.attributes.app_name.trim() : '');
    const sourceList: string[] = Array.isArray(stateObj?.attributes?.source_list)
      ? stateObj.attributes.source_list.filter((s: unknown): s is string => typeof s === 'string' && s.trim() !== '')
      : [];

    const { pos, duration } = this._computeCurrentPosition(stateObj);
    const displayPos = this._scrubbing ? (this._scrubPct / 100) * duration : pos;
    const progressPct = this._scrubbing
      ? this._scrubPct
      : (duration > 0 ? clamp((pos / duration) * 100, 0, 100) : 0);

    const canSeek = Boolean(features & FEATURE.SEEK) && duration > 0;
    const canPrev = Boolean(features & FEATURE.PREVIOUS_TRACK);
    const canNext = Boolean(features & FEATURE.NEXT_TRACK);
    const canPlayPause = Boolean(features & (FEATURE.PLAY | FEATURE.PAUSE | FEATURE.STOP));
    const canShuffle = Boolean(features & FEATURE.SHUFFLE_SET);
    const canRepeat = Boolean(features & FEATURE.REPEAT_SET);
    const canVolumeSet = Boolean(features & FEATURE.VOLUME_SET);
    const canVolumeStep = Boolean(features & FEATURE.VOLUME_STEP);
    const canMute = Boolean(features & FEATURE.VOLUME_MUTE);
    const canPower = Boolean(features & (FEATURE.TURN_ON | FEATURE.TURN_OFF));
    const canSelectSource = Boolean(features & FEATURE.SELECT_SOURCE) && sourceList.length > 0;

    const rawVol = typeof stateObj?.attributes?.volume_level === 'number'
      ? clamp(stateObj.attributes.volume_level, 0, 1)
      : 0;
    const displayVol = this._draggingVolume ? this._dragVolumeVal : rawVol;
    const isMuted = Boolean(stateObj?.attributes?.is_volume_muted);
    const isShuffle = Boolean(stateObj?.attributes?.shuffle);
    const repeatMode = String(stateObj?.attributes?.repeat || 'off');

    const layoutMode = this._layoutMode(this._width, this._height);
    const isTiny = layoutMode === 'tiny';
    const isSmall = layoutMode === 'small';
    const showProgress = this.config.show_progress !== false && duration > 0 && !isTiny;
    const showControls = this.config.show_controls !== false && !isTiny;
    const showVolume = this.config.show_volume !== false && (canVolumeSet || canVolumeStep) && !isTiny;
    const showSource = this.config.show_source !== false && (Boolean(source) || canSelectSource);

    const groupEntities = (this.config.group_entities || []).filter((id) => id !== activeId && Boolean(this.hass.states[id]));
    const activeGroupMembers: string[] = Array.isArray(stateObj?.attributes?.group_members)
      ? stateObj.attributes.group_members
      : [];
    const presets = Array.isArray(this.config.presets) ? this.config.presets : [];
    const showFooterExtras = !isTiny && !isSmall && (groupEntities.length > 0 || presets.length > 0);

    const primaryHeadline = mediaTitle || (isActiveMedia ? title : this._stateLabel(state, isDe));
    const secondarySubtitle = mediaTitle
      ? [mediaArtist, !isTiny && !isSmall ? mediaAlbum : ''].filter(Boolean).join(' · ')
      : (isActiveMedia ? '' : title);

    return html`
      <ha-card
        class="media-card ${layoutMode} state-${isPlaying ? 'playing' : isPaused ? 'paused' : 'inactive'}"
        style="--media-accent: ${surface.accent};"
      >
        <div class="bg-layer" style="background-color: ${surface.base};">
          <div
            class="glow glow-primary"
            style="background-color: ${surface.primaryGlow}; opacity: ${surface.primaryOpacity};"
          ></div>
          <div
            class="glow glow-secondary"
            style="background-color: ${surface.secondaryGlow}; opacity: ${surface.secondaryOpacity};"
          ></div>
        </div>

        <div class="container">
          <!-- TOP HEADER BAR -->
          ${!isTiny ? html`
            <div class="header">
              <div class="header-left">
                ${playerList.length > 1 ? html`
                  <div class="player-switcher">
                    ${playerList.map((pid) => {
                      const pObj = this.hass.states[pid];
                      const pPlaying = pObj?.state === 'playing';
                      const pName = String(pObj?.attributes?.friendly_name || pid.replace(/^media_player\./, ''));
                      return html`
                        <button
                          type="button"
                          class="player-pill ${pid === activeId ? 'selected' : ''}"
                          @click=${(ev: Event) => { ev.stopPropagation(); this._selectedEntity = pid; this._sourceMenuOpen = false; }}
                        >
                          ${pPlaying ? html`<span class="mini-live-dot"></span>` : ''}
                          <span>${pName}</span>
                        </button>
                      `;
                    })}
                  </div>
                ` : html`
                  <div
                    class="title interactive"
                    role="button"
                    tabindex="0"
                    @click=${(ev: Event) => this._openMoreInfo(activeId, ev)}
                    @keydown=${(ev: KeyboardEvent) => this._handleKeyDown(ev, () => this._openMoreInfo(activeId))}
                  >
                    ${title}
                  </div>
                `}
              </div>

              <div class="header-right">
                ${showSource && (source || canSelectSource) ? html`
                  <button
                    type="button"
                    class="metric-pill ${canSelectSource ? 'clickable' : ''}"
                    title="${isDe ? 'Quelle wählen' : 'Select source'}"
                    @click=${(ev: Event) => {
                      ev.stopPropagation();
                      if (canSelectSource) this._sourceMenuOpen = !this._sourceMenuOpen;
                    }}
                  >
                    <ha-icon icon="mdi:cast-audio"></ha-icon>
                    <span>${source || (isDe ? 'Quelle' : 'Source')}</span>
                  </button>
                ` : ''}

                <div class="media-status">
                  <span class="dot" style="background: ${surface.dotColor};"></span>
                  <span>${this._stateLabel(state, isDe)}</span>
                </div>

                ${canPower ? html`
                  <button
                    type="button"
                    class="icon-btn power-btn ${state === 'off' ? 'is-off' : ''}"
                    title="${state === 'off' ? (isDe ? 'Einschalten' : 'Turn on') : (isDe ? 'Ausschalten' : 'Turn off')}"
                    aria-label="${state === 'off' ? 'Turn on' : 'Turn off'}"
                    @click=${(ev: Event) => stateObj && this._togglePower(stateObj, ev)}
                  >
                    <ha-icon icon="mdi:power"></ha-icon>
                  </button>
                ` : ''}
              </div>
            </div>
          ` : ''}

          <!-- SOURCE PICKER OVERLAY (on tap of source pill) -->
          ${this._sourceMenuOpen && canSelectSource ? html`
            <div class="source-drawer" @click=${(ev: Event) => ev.stopPropagation()}>
              ${sourceList.map((src) => html`
                <button
                  type="button"
                  class="source-chip ${src === source ? 'active' : ''}"
                  @click=${(ev: Event) => this._selectSource(src, ev)}
                >
                  ${src}
                </button>
              `)}
            </div>
          ` : ''}

          <!-- HERO NOW-PLAYING ROW -->
          <div class="hero">
            <div
              class="artwork ${artUrl ? 'has-art' : 'no-art'} ${isPlaying ? 'playing' : ''}"
              role="button"
              tabindex="0"
              aria-label="${primaryHeadline}"
              @click=${(ev: Event) => this._openMoreInfo(activeId, ev)}
              @keydown=${(ev: KeyboardEvent) => this._handleKeyDown(ev, () => this._openMoreInfo(activeId))}
            >
              ${artUrl ? html`
                <img class="artwork-img" src="${artUrl}" alt="" loading="lazy" />
              ` : html`
                <ha-icon icon="mdi:music-note" class="artwork-placeholder"></ha-icon>
              `}
            </div>

            <div
              class="track-info"
              role="button"
              tabindex="0"
              @click=${(ev: Event) => this._openMoreInfo(activeId, ev)}
              @keydown=${(ev: KeyboardEvent) => this._handleKeyDown(ev, () => this._openMoreInfo(activeId))}
            >
              <div class="track-title">${primaryHeadline}</div>
              ${secondarySubtitle ? html`<div class="track-sub">${secondarySubtitle}</div>` : ''}
            </div>

            ${isTiny && stateObj && canPlayPause ? html`
              <div class="tiny-actions">
                <button
                  type="button"
                  class="play-btn tiny-play"
                  aria-label="${isPlaying ? 'Pause' : 'Play'}"
                  @click=${(ev: Event) => this._togglePlayPause(stateObj, ev)}
                >
                  <ha-icon icon="${isPlaying ? 'mdi:pause' : 'mdi:play'}"></ha-icon>
                </button>
                ${canNext ? html`
                  <button
                    type="button"
                    class="icon-btn"
                    aria-label="Next"
                    @click=${(ev: Event) => this._callMediaService('media_next_track', {}, ev)}
                  >
                    <ha-icon icon="mdi:skip-next"></ha-icon>
                  </button>
                ` : ''}
              </div>
            ` : ''}
          </div>

          <!-- LIVE SEEKABLE PROGRESS BAR -->
          ${showProgress ? html`
            <div class="progress-wrap">
              <div
                class="progress-track ${canSeek ? 'seekable' : ''}"
                @pointerdown=${(ev: PointerEvent) => this._onProgressDown(ev, canSeek)}
                @pointermove=${(ev: PointerEvent) => this._onProgressMove(ev)}
                @pointerup=${(ev: PointerEvent) => this._onProgressUp(ev, duration)}
                @pointercancel=${(ev: PointerEvent) => this._onProgressUp(ev, duration)}
              >
                <div class="progress-rail">
                  <div class="progress-fill" id="progress-fill" style="width: ${progressPct.toFixed(2)}%;"></div>
                </div>
                ${canSeek ? html`
                  <div class="progress-knob ${this._scrubbing ? 'active' : ''}" id="progress-knob" style="left: ${progressPct.toFixed(2)}%;"></div>
                ` : ''}
              </div>
              <div class="progress-times">
                <span id="time-elapsed">${formatTime(displayPos)}</span>
                <span id="time-remaining">-${formatTime(Math.max(0, duration - displayPos))}</span>
              </div>
            </div>
          ` : ''}

          <!-- GLASS CONTROL DECK (Transport + Volume) -->
          ${(showControls || showVolume) && stateObj ? html`
            <div class="control-deck ${isSmall ? 'compact' : ''}">
              ${showControls ? html`
                <div class="transport-row">
                  ${canShuffle && !isSmall ? html`
                    <button
                      type="button"
                      class="icon-btn sub-btn ${isShuffle ? 'is-active' : ''}"
                      title="Shuffle"
                      aria-label="Shuffle"
                      @click=${(ev: Event) => this._toggleShuffle(stateObj, ev)}
                    >
                      <ha-icon icon="${isShuffle ? 'mdi:shuffle-variant' : 'mdi:shuffle-disabled'}"></ha-icon>
                    </button>
                  ` : ''}

                  ${canPrev ? html`
                    <button
                      type="button"
                      class="icon-btn"
                      title="${isDe ? 'Zurück' : 'Previous'}"
                      aria-label="Previous"
                      @click=${(ev: Event) => this._callMediaService('media_previous_track', {}, ev)}
                    >
                      <ha-icon icon="mdi:skip-previous"></ha-icon>
                    </button>
                  ` : ''}

                  ${canPlayPause ? html`
                    <button
                      type="button"
                      class="play-btn ${isPlaying ? 'is-playing' : ''}"
                      title="${isPlaying ? 'Pause' : 'Play'}"
                      aria-label="${isPlaying ? 'Pause' : 'Play'}"
                      @click=${(ev: Event) => this._togglePlayPause(stateObj, ev)}
                    >
                      <ha-icon icon="${isPlaying ? 'mdi:pause' : 'mdi:play'}"></ha-icon>
                    </button>
                  ` : ''}

                  ${canNext ? html`
                    <button
                      type="button"
                      class="icon-btn"
                      title="${isDe ? 'Weiter' : 'Next'}"
                      aria-label="Next"
                      @click=${(ev: Event) => this._callMediaService('media_next_track', {}, ev)}
                    >
                      <ha-icon icon="mdi:skip-next"></ha-icon>
                    </button>
                  ` : ''}

                  ${canRepeat && !isSmall ? html`
                    <button
                      type="button"
                      class="icon-btn sub-btn ${repeatMode !== 'off' ? 'is-active' : ''}"
                      title="Repeat"
                      aria-label="Repeat"
                      @click=${(ev: Event) => this._cycleRepeat(stateObj, ev)}
                    >
                      <ha-icon icon="${repeatMode === 'one' ? 'mdi:repeat-once' : repeatMode === 'all' ? 'mdi:repeat' : 'mdi:repeat-off'}"></ha-icon>
                    </button>
                  ` : ''}
                </div>
              ` : ''}

              ${showControls && showVolume ? html`<div class="deck-divider"></div>` : ''}

              ${showVolume ? html`
                <div class="volume-row">
                  <button
                    type="button"
                    class="icon-btn vol-btn ${isMuted ? 'is-muted' : ''}"
                    title="${isMuted ? (isDe ? 'Ton an' : 'Unmute') : (isDe ? 'Stumm' : 'Mute')}"
                    aria-label="Mute"
                    @click=${(ev: Event) => canMute && this._callMediaService('volume_mute', { is_volume_muted: !isMuted }, ev)}
                  >
                    <ha-icon icon="${this._volumeIcon(displayVol, isMuted)}"></ha-icon>
                  </button>

                  ${canVolumeSet ? html`
                    <div
                      class="vol-track"
                      role="slider"
                      aria-label="Volume"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow="${Math.round(displayVol * 100)}"
                      @pointerdown=${(ev: PointerEvent) => this._onVolumeDown(ev)}
                      @pointermove=${(ev: PointerEvent) => this._onVolumeMove(ev)}
                      @pointerup=${(ev: PointerEvent) => this._onVolumeUp(ev)}
                      @pointercancel=${(ev: PointerEvent) => this._onVolumeUp(ev)}
                    >
                      <div class="vol-rail">
                        <div class="vol-fill ${isMuted ? 'muted' : ''}" style="width: ${(displayVol * 100).toFixed(1)}%;"></div>
                      </div>
                      <div class="vol-knob ${this._draggingVolume ? 'active' : ''}" style="left: ${(displayVol * 100).toFixed(1)}%;"></div>
                    </div>
                    <span class="vol-pct">${Math.round(displayVol * 100)}%</span>
                  ` : html`
                    <div class="vol-steps">
                      <button type="button" class="icon-btn" aria-label="Volume down" @click=${(ev: Event) => this._callMediaService('volume_down', {}, ev)}>
                        <ha-icon icon="mdi:minus"></ha-icon>
                      </button>
                      <button type="button" class="icon-btn" aria-label="Volume up" @click=${(ev: Event) => this._callMediaService('volume_up', {}, ev)}>
                        <ha-icon icon="mdi:plus"></ha-icon>
                      </button>
                    </div>
                  `}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- OPTIONAL FOOTER: SPEAKER GROUPS & QUICK PRESETS -->
          ${showFooterExtras && stateObj ? html`
            <div class="extras-row">
              ${groupEntities.map((gid) => {
                const gObj = this.hass.states[gid];
                const gName = String(gObj?.attributes?.friendly_name || gid.replace(/^media_player\./, ''));
                const isJoined = activeGroupMembers.includes(gid);
                return html`
                  <button
                    type="button"
                    class="extra-chip ${isJoined ? 'joined' : ''}"
                    @click=${(ev: Event) => this._toggleGroupMember(gid, stateObj, ev)}
                  >
                    <ha-icon icon="${isJoined ? 'mdi:speaker-multiple' : 'mdi:speaker'}"></ha-icon>
                    <span>${gName}</span>
                  </button>
                `;
              })}
              ${presets.map((preset) => html`
                <button
                  type="button"
                  class="extra-chip preset-chip"
                  @click=${(ev: Event) => this._runPreset(preset, ev)}
                >
                  ${preset.icon ? html`<ha-icon icon="${preset.icon}"></ha-icon>` : ''}
                  <span>${preset.name}</span>
                </button>
              `)}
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

      ha-card.media-card {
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
        container-type: inline-size;
      }

      /* Surface & layered radial glow masks (aligned with Slick suite) */
      .bg-layer {
        position: absolute;
        inset: 0;
        z-index: 0;
        transition: background-color 0.65s ease;
      }
      .bg-layer::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.24));
      }
      .glow {
        position: absolute;
        inset: 0;
        transition: background-color 0.65s ease, opacity 0.65s ease;
      }
      .glow-primary {
        -webkit-mask-image: radial-gradient(74% 66% at 14% 12%, #000 12%, transparent 100%);
        mask-image: radial-gradient(74% 66% at 14% 12%, #000 12%, transparent 100%);
      }
      .glow-secondary {
        -webkit-mask-image: radial-gradient(70% 60% at 90% 92%, #000 10%, transparent 100%);
        mask-image: radial-gradient(70% 60% at 90% 92%, #000 10%, transparent 100%);
      }

      .container {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: clamp(10px, 3.4cqi, 16px);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: clamp(6px, 1.8cqi, 10px);
        min-height: 0;
        overflow: hidden;
      }

      /* Dead-center <ha-icon> everywhere */
      ha-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        flex: 0 0 auto;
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
      .header-left {
        min-width: 0;
        flex: 1 1 auto;
      }
      .title {
        font-size: clamp(0.78rem, 3.2cqi, 1.02rem);
        font-weight: 500;
        opacity: 0.92;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .title.interactive {
        cursor: pointer;
      }
      .player-switcher {
        display: flex;
        align-items: center;
        gap: 5px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .player-switcher::-webkit-scrollbar { display: none; }
      .player-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(0, 0, 0, 0.22);
        color: rgba(255, 255, 255, 0.72);
        font-family: inherit;
        font-size: clamp(0.6rem, 2cqi, 0.74rem);
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }
      .player-pill.selected {
        background: rgba(255, 255, 255, 0.16);
        border-color: rgba(255, 255, 255, 0.34);
        color: #ffffff;
      }
      .mini-live-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--media-accent, #8fe3b0);
      }

      .header-right {
        display: flex;
        align-items: center;
        gap: 7px;
        flex: 0 0 auto;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        border: none;
        background: rgba(0, 0, 0, 0.24);
        color: rgba(255, 255, 255, 0.88);
        font-family: inherit;
        font-size: clamp(0.58rem, 2cqi, 0.72rem);
        font-weight: 400;
        white-space: nowrap;
        max-width: 110px;
      }
      .metric-pill span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .metric-pill.clickable {
        cursor: pointer;
      }
      .metric-pill.clickable:hover {
        background: rgba(255, 255, 255, 0.16);
      }
      .metric-pill ha-icon {
        --mdc-icon-size: 13px;
        width: 13px;
        height: 13px;
        opacity: 0.8;
      }
      .media-status {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: clamp(0.64rem, 2.2cqi, 0.8rem);
        font-weight: 500;
        white-space: nowrap;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.22);
        flex: 0 0 auto;
      }

      /* Source Drawer */
      .source-drawer {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 8px;
        border-radius: 12px;
        background: rgba(0, 0, 0, 0.36);
        border: 1px solid rgba(255, 255, 255, 0.14);
        max-height: 88px;
        overflow-y: auto;
      }
      .source-chip {
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.86);
        font-family: inherit;
        font-size: 0.72rem;
        cursor: pointer;
      }
      .source-chip.active {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
        font-weight: 600;
      }

      /* Hero Row */
      .hero {
        display: flex;
        align-items: center;
        gap: clamp(10px, 3cqi, 14px);
        flex: 1 1 auto;
        min-height: 0;
        min-width: 0;
        overflow: hidden;
      }
      .artwork {
        position: relative;
        height: 100%;
        max-height: clamp(48px, 16cqi, 70px);
        width: auto;
        aspect-ratio: 1 / 1;
        border-radius: 13px;
        flex: 0 0 auto;
        overflow: hidden;
        cursor: pointer;
        background: rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.34);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.25s ease, box-shadow 0.3s ease;
      }
      .artwork.playing {
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42);
      }
      .artwork-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .artwork-placeholder {
        --mdc-icon-size: clamp(22px, 7cqi, 32px);
        width: clamp(22px, 7cqi, 32px);
        height: clamp(22px, 7cqi, 32px);
        opacity: 0.55;
      }

      .track-info {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 3px;
        cursor: pointer;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.32);
      }
      .track-title {
        font-size: clamp(0.95rem, 4.2cqi, 1.34rem);
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: -0.015em;
        color: rgba(255, 255, 255, 0.98);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .track-sub {
        font-size: clamp(0.7rem, 2.6cqi, 0.88rem);
        font-weight: 300;
        color: rgba(255, 255, 255, 0.78);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Live Seekable Progress Bar */
      .progress-wrap {
        display: flex;
        flex-direction: column;
        gap: 2px;
        flex: 0 0 auto;
      }
      .progress-track {
        position: relative;
        height: 12px;
        display: flex;
        align-items: center;
        touch-action: none;
      }
      .progress-track.seekable {
        cursor: pointer;
      }
      .progress-rail {
        width: 100%;
        height: 4px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.18);
        overflow: hidden;
      }
      .progress-fill {
        height: 100%;
        background: var(--media-accent, #8fe3b0);
        border-radius: 2px;
        will-change: width;
      }
      .progress-knob {
        position: absolute;
        top: 50%;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        transform: translate(-50%, -50%) scale(0.85);
        transition: transform 0.15s ease;
        pointer-events: none;
      }
      .progress-track:hover .progress-knob,
      .progress-knob.active {
        transform: translate(-50%, -50%) scale(1.15);
      }
      .progress-times {
        display: flex;
        justify-content: space-between;
        font-size: clamp(0.58rem, 2cqi, 0.7rem);
        font-weight: 400;
        opacity: 0.72;
        font-variant-numeric: tabular-nums;
        line-height: 1;
      }

      /* Translucent Glass Control Deck (matches SimpleClimate / EnergyFlow tiles) */
      .control-deck {
        display: flex;
        flex-direction: column;
        gap: 6px;
        background: rgba(0, 0, 0, 0.24);
        border-radius: 15px;
        padding: 7px clamp(10px, 3cqi, 14px);
        flex: 0 0 auto;
      }
      .control-deck.compact {
        flex-direction: row;
        align-items: center;
        gap: 10px;
        padding: 6px 10px;
        border-radius: 14px;
      }

      .transport-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }
      .control-deck.compact .transport-row {
        flex: 0 0 auto;
        gap: 4px;
      }

      .deck-divider {
        width: 100%;
        height: 1px;
        background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.22) 25%,
          rgba(255, 255, 255, 0.22) 75%,
          rgba(255, 255, 255, 0.03)
        );
      }
      .control-deck.compact .deck-divider {
        width: 1px;
        height: 26px;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.24) 25%,
          rgba(255, 255, 255, 0.24) 75%,
          rgba(255, 255, 255, 0.03)
        );
      }

      .icon-btn {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: rgba(255, 255, 255, 0.88);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        transition: background-color 0.16s ease, color 0.16s ease, transform 0.14s ease;
      }
      .icon-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        color: #ffffff;
      }
      .icon-btn:active {
        transform: scale(0.92);
      }
      .icon-btn ha-icon {
        --mdc-icon-size: 21px;
        width: 21px;
        height: 21px;
      }
      .icon-btn.sub-btn {
        color: rgba(255, 255, 255, 0.56);
      }
      .icon-btn.sub-btn ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
      }
      .icon-btn.sub-btn.is-active {
        color: var(--media-accent, #8fe3b0);
      }
      .icon-btn.power-btn {
        width: 26px;
        height: 26px;
        background: rgba(0, 0, 0, 0.24);
      }
      .icon-btn.power-btn ha-icon {
        --mdc-icon-size: 15px;
        width: 15px;
        height: 15px;
      }
      .icon-btn.power-btn.is-off {
        color: rgba(255, 255, 255, 0.45);
      }

      .play-btn {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.16);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.28);
        transition: transform 0.15s ease, background-color 0.35s ease, filter 0.16s ease;
      }
      .play-btn.is-playing {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
      }
      .play-btn:hover {
        filter: brightness(1.08);
      }
      .play-btn:active {
        transform: scale(0.92);
      }
      .play-btn ha-icon {
        --mdc-icon-size: 22px;
        width: 22px;
        height: 22px;
      }
      .control-deck.compact .play-btn {
        width: 36px;
        height: 36px;
      }
      .control-deck.compact .play-btn ha-icon {
        --mdc-icon-size: 21px;
        width: 21px;
        height: 21px;
      }

      /* Volume Row */
      .volume-row {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1 1 auto;
        min-width: 0;
      }
      .vol-btn {
        width: 28px;
        height: 28px;
        flex: 0 0 auto;
      }
      .vol-btn ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
      }
      .vol-btn.is-muted {
        color: #ff8a7a;
      }
      .vol-track {
        position: relative;
        flex: 1 1 auto;
        height: 20px;
        display: flex;
        align-items: center;
        cursor: pointer;
        touch-action: none;
        min-width: 48px;
      }
      .vol-rail {
        width: 100%;
        height: 5px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.16);
        overflow: hidden;
      }
      .vol-fill {
        height: 100%;
        border-radius: 3px;
        background: var(--media-accent, #8fe3b0);
      }
      .vol-fill.muted {
        background: rgba(255, 255, 255, 0.32);
      }
      .vol-knob {
        position: absolute;
        top: 50%;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        transform: translate(-50%, -50%);
        transition: transform 0.14s ease;
        pointer-events: none;
      }
      .vol-knob.active {
        transform: translate(-50%, -50%) scale(1.22);
      }
      .vol-pct {
        flex: 0 0 auto;
        min-width: 2.6em;
        text-align: right;
        font-size: clamp(0.64rem, 2.2cqi, 0.76rem);
        font-weight: 500;
        opacity: 0.8;
        font-variant-numeric: tabular-nums;
      }
      .vol-steps {
        display: inline-flex;
        gap: 4px;
        margin-left: auto;
      }

      /* Extras Footer (Speaker Groups & Presets) */
      .extras-row {
        display: flex;
        flex-wrap: nowrap;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
        flex: 0 0 auto;
      }
      .extras-row::-webkit-scrollbar { display: none; }
      .extra-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(0, 0, 0, 0.24);
        color: rgba(255, 255, 255, 0.82);
        font-family: inherit;
        font-size: clamp(0.6rem, 2cqi, 0.72rem);
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        flex: 0 0 auto;
        transition: background-color 0.2s ease, border-color 0.2s ease;
      }
      .extra-chip:hover {
        background: rgba(255, 255, 255, 0.14);
      }
      .extra-chip.joined {
        background: rgba(255, 255, 255, 0.18);
        border-color: var(--media-accent, #8fe3b0);
        color: #ffffff;
      }
      .extra-chip ha-icon {
        --mdc-icon-size: 14px;
        width: 14px;
        height: 14px;
      }

      /* Small & Tiny Modes */
      ha-card.small .container {
        padding: 10px 14px;
        gap: 6px;
      }
      ha-card.small .artwork {
        max-height: 48px;
        border-radius: 11px;
      }
      ha-card.small .track-title {
        font-size: clamp(0.9rem, 4cqi, 1.15rem);
        -webkit-line-clamp: 1;
      }

      ha-card.tiny .container {
        padding: 8px 12px;
        justify-content: center;
      }
      ha-card.tiny .artwork {
        max-height: 44px;
        border-radius: 10px;
      }
      ha-card.tiny .track-title {
        font-size: 0.92rem;
        -webkit-line-clamp: 1;
      }
      ha-card.tiny .track-sub {
        font-size: 0.72rem;
      }
      .tiny-actions {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        flex: 0 0 auto;
      }
      .play-btn.tiny-play {
        width: 34px;
        height: 34px;
      }
      .play-btn.tiny-play ha-icon {
        --mdc-icon-size: 19px;
        width: 19px;
        height: 19px;
      }
    `;
  }
}

if (!customElements.get('slick-media-player-card')) {
  customElements.define('slick-media-player-card', MediaPlayerCard);
}

class MediaPlayerCardEditor extends LitElement {
  hass!: HomeAssistant;
  _config!: MediaPlayerCardConfig;

  static get properties() {
    return {
      hass: { attribute: false },
      _config: { state: true },
    };
  }

  setConfig(config: MediaPlayerCardConfig) {
    this._config = config;
  }

  _valueChanged(ev: CustomEvent) {
    if (!this._config || !this.hass) return;
    const newConfig = { ...this._config, ...ev.detail.value };
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: newConfig },
      bubbles: true,
      composed: true,
    }));
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const schema = [
      { name: 'entity', label: 'Media-Player Entität', selector: { entity: { domain: 'media_player' } } },
      { name: 'name', label: 'Titel (optional)', selector: { text: {} } },
      { name: 'entities', label: 'Weitere Player zum Umschalten (optional)', selector: { entity: { domain: 'media_player', multiple: true } } },
      { name: 'group_entities', label: 'Lautsprecher-Gruppe (optional)', selector: { entity: { domain: 'media_player', multiple: true } } },
      { name: 'use_art_colors', label: 'Farben aus Album-Cover ableiten', selector: { boolean: {} } },
      { name: 'show_progress', label: 'Fortschrittsbalken anzeigen', selector: { boolean: {} } },
      { name: 'show_controls', label: 'Wiedergabe-Steuerung anzeigen', selector: { boolean: {} } },
      { name: 'show_volume', label: 'Lautstärkeregler anzeigen', selector: { boolean: {} } },
      { name: 'show_source', label: 'Quellen-Auswahl anzeigen', selector: { boolean: {} } },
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

if (!customElements.get('slick-media-player-card-editor')) {
  customElements.define('slick-media-player-card-editor', MediaPlayerCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'slick-media-player-card',
  name: 'Slick Media Player',
  preview: true,
  description: 'Slick media player card with album-art ambient colors, live seek bar, volume slider, and speaker grouping.',
});
