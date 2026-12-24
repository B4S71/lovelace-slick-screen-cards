/**
 * Media Player Card
 * @version 0.4.0
 */

import { LitElement, html, css, type PropertyValues } from 'lit';
import { applyLite, liteStyles } from './lite';
import type {
  HomeAssistant,
  HassEntity,
  MediaPlayerCardConfig,
  MediaPresetConfig,
} from './types';
import { collectConfigEntityIds, hasRelevantChange } from './hass-utils';
import { getOrExtractArtPalette, type ArtPalette } from './art-colors';

const CARD_VERSION = "0.4.0";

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
  bgImage: string;
  accent: string;
  dotColor: string;
}

interface BrowseMediaItem {
  title: string;
  media_content_id: string;
  media_content_type: string;
  media_class?: string;
  can_play?: boolean;
  can_expand?: boolean;
  thumbnail?: string | null;
  children?: BrowseMediaItem[];
}

const NON_AUDIO_SOURCE_IDS = new Set([
  'media-source://ai_task',
  'media-source://camera',
  'media-source://image',
  'media-source://image_upload',
  'media-source://tts',
  'media-source://unifiprotect',
]);

const CATEGORY_LABELS_DE: Record<string, string> = {
  playlists: 'Playlists',
  radio: 'Radio',
  albums: 'Alben',
  artists: 'Künstler',
  tracks: 'Titel',
  podcasts: 'Podcasts',
  audiobooks: 'Hörbücher',
};

const CATEGORY_ICONS: Record<string, string> = {
  playlists: 'mdi:playlist-music',
  radio: 'mdi:radio',
  albums: 'mdi:album',
  artists: 'mdi:account-music',
  tracks: 'mdi:music-note',
  podcasts: 'mdi:podcast',
  audiobooks: 'mdi:book-music',
};

function makeGradientImage(glow1: string, glow2: string): string {
  return `radial-gradient(78% 68% at 12% 10%, ${glow1} 0%, transparent 72%), radial-gradient(66% 58% at 92% 92%, ${glow2} 0%, transparent 70%), linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.24))`;
}

const DEFAULT_PLAYING_SURFACE: CardSurface = {
  base: '#19332b',
  bgImage: makeGradientImage('rgba(36, 122, 91, 0.55)', 'rgba(32, 89, 99, 0.36)'),
  accent: '#6be3a8',
  dotColor: '#8fe3b0',
};

const PAUSED_SURFACE: CardSurface = {
  base: '#363e48',
  bgImage: makeGradientImage('rgba(110, 124, 140, 0.38)', 'rgba(72, 82, 94, 0.28)'),
  accent: '#cfd8e3',
  dotColor: '#cfd8e3',
};

const INACTIVE_SURFACE: CardSurface = {
  base: '#1b2128',
  bgImage: makeGradientImage('rgba(54, 66, 80, 0.30)', 'rgba(34, 43, 54, 0.22)'),
  accent: '#7c8b9c',
  dotColor: 'rgba(255, 255, 255, 0.42)',
};

function surfaceFromArtPalette(palette: ArtPalette): CardSurface {
  return {
    base: palette.surface,
    bgImage: makeGradientImage(palette.primaryGlow, palette.secondaryGlow),
    accent: palette.accent,
    dotColor: palette.dotColor,
  };
}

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
  private _lastArtPalette: ArtPalette | null = null;
  private _sourceMenuOpen = false;

  // Lazy-loaded media library browser (zero work when closed)
  private _browseOpen = false;
  private _browseLoading = false;
  private _browseError = '';
  private _browseCategories: BrowseMediaItem[] = [];
  private _browseStack: BrowseMediaItem[] = [];
  private _browseActiveTabId = '';
  private _browseFilter = '';
  private _browseRequestToken = 0;

  // Responsive & visibility state (stops all timers when hidden inside a closed popup)
  private _resizeObserver?: ResizeObserver;
  private _intersectionObserver?: IntersectionObserver;
  private _isVisible = true;
  private _width = 0;
  private _height = 0;

  // Zero-waste direct DOM refs (O(1) updates with ZERO Lit re-renders during drag/tick)
  private _progressTimer?: number;
  private _progressFillEl: HTMLElement | null = null;
  private _elapsedEl: HTMLElement | null = null;
  private _remainingEl: HTMLElement | null = null;
  private _volFillEl: HTMLElement | null = null;
  private _volPctEl: HTMLElement | null = null;

  // Interactive drag state (non-reactive so pointermove causes 0 Lit re-renders!)
  private _scrubbing = false;
  private _draggingVolume = false;
  private _localVolume = 0;
  private _volumeLockUntil = 0;
  private _lastVolumeSentAt = 0;

  static get properties() {
    return {
      hass: { attribute: false },
      config: { state: true },
      _selectedEntity: { state: true },
      _artTick: { state: true },
      _sourceMenuOpen: { state: true },
      _browseOpen: { state: true },
      _browseLoading: { state: true },
      _browseError: { state: true },
      _browseCategories: { state: true },
      _browseStack: { state: true },
      _browseActiveTabId: { state: true },
      _browseFilter: { state: true },
      _width: { state: true },
      _height: { state: true },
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
    applyLite(this, newConfig);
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
    if (document.hidden || !this._isVisible) {
      this._stopProgressTimer();
    } else if (this.isConnected) {
      this._syncProgressDom();
      this._scheduleProgressTick();
    }
  };

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    if (typeof IntersectionObserver !== 'undefined') {
      this._intersectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((e) => e.isIntersecting && e.intersectionRatio > 0);
          if (visible !== this._isVisible) {
            this._isVisible = visible;
            if (!visible) {
              this._stopProgressTimer();
            } else {
              this._syncProgressDom();
              this._scheduleProgressTick();
            }
          }
        },
        { threshold: 0.01 }
      );
      this._intersectionObserver.observe(this);
    }

    this._resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = Math.round(entry.contentRect.width);
        const nextH = Math.round(entry.contentRect.height);
        if (nextW <= 0 || nextH <= 0) continue;

        const prevMode = this._layoutMode(this._width, this._height);
        const nextMode = this._layoutMode(nextW, nextH);
        if (this._width === 0 || prevMode !== nextMode || Math.abs(nextW - this._width) >= 28) {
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
    this._intersectionObserver?.disconnect();
    this._intersectionObserver = undefined;
    this._resizeObserver?.disconnect();
    this._resizeObserver = undefined;
    super.disconnectedCallback();
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return hasRelevantChange(changedProps, this.hass, this._entityIds);
  }

  protected updated(): void {
    this._progressFillEl = this.renderRoot.querySelector('#progress-fill');
    this._elapsedEl = this.renderRoot.querySelector('#time-elapsed');
    this._remainingEl = this.renderRoot.querySelector('#time-remaining');
    this._volFillEl = this.renderRoot.querySelector('#vol-fill');
    this._volPctEl = this.renderRoot.querySelector('#vol-pct');

    this._syncProgressDom();
    this._syncVolumeDomFromHass();
    this._scheduleProgressTick();
  }

  private _layoutMode(w: number, h: number): 'tiny' | 'small' | 'large' {
    if (h > 0 && (h < 115 || w < 210)) return 'tiny';
    if (h > 0 && h < 200 && !this._browseOpen) return 'small';
    return 'large';
  }

  // --- LIVE PROGRESS TRACKING (O(1) transform: scaleX, zero Lit re-renders) ---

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

  private _applyProgressDom(pos: number, duration: number): void {
    const ratio = duration > 0 ? clamp(pos / duration, 0, 1) : 0;
    if (this._progressFillEl) {
      this._progressFillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (this._elapsedEl) this._elapsedEl.textContent = formatTime(pos);
    if (this._remainingEl) this._remainingEl.textContent = `-${formatTime(Math.max(0, duration - pos))}`;
  }

  private _syncProgressDom(): void {
    if (this._scrubbing) return;
    const stateObj = this.hass?.states?.[this._activeEntityId()];
    const { pos, duration } = this._computeCurrentPosition(stateObj);
    if (duration > 0) {
      this._applyProgressDom(pos, duration);
    }
  }

  private _stopProgressTimer(): void {
    if (this._progressTimer !== undefined) {
      window.clearTimeout(this._progressTimer);
      this._progressTimer = undefined;
    }
  }

  private _scheduleProgressTick(): void {
    this._stopProgressTimer();
    if (
      !this.isConnected ||
      document.hidden ||
      !this._isVisible ||
      this._scrubbing ||
      this.config?.show_progress === false
    ) {
      return;
    }

    const stateObj = this.hass?.states?.[this._activeEntityId()];
    if (!stateObj || stateObj.state !== 'playing') return;

    const duration = Number(stateObj.attributes?.media_duration);
    if (!Number.isFinite(duration) || duration <= 0) return;

    const delayMs = 1000 - (Date.now() % 1000) + 25;
    this._progressTimer = window.setTimeout(() => {
      this._syncProgressDom();
      this._scheduleProgressTick();
    }, Math.max(100, delayMs));
  }

  // --- SURFACE & ARTWORK COLORS (zero flicker/pulse while new cover decodes) ---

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
        this._lastArtPalette = palette;
        return surfaceFromArtPalette(palette);
      }
      // Keep previous extracted palette while new artwork decodes -> zero gray flash/pulse
      if (wantsArt && this._lastArtPalette) {
        return surfaceFromArtPalette(this._lastArtPalette);
      }
      return DEFAULT_PLAYING_SURFACE;
    }

    if (state === 'paused') {
      return PAUSED_SURFACE;
    }

    return INACTIVE_SURFACE;
  }

  // --- NATIVE LIBRARY / PLAYLISTS BROWSER (lazy-loaded on tap) ---

  private async _browseMedia(contentId?: string, contentType?: string): Promise<BrowseMediaItem | null> {
    const entityId = this._activeEntityId();
    if (!this.hass || typeof this.hass.callWS !== 'function' || !entityId) return null;

    const msg: Record<string, unknown> = {
      type: 'media_player/browse_media',
      entity_id: entityId,
    };
    if (contentId !== undefined && contentType !== undefined) {
      msg.media_content_id = contentId;
      msg.media_content_type = contentType;
    }

    return this.hass.callWS<BrowseMediaItem>(msg);
  }

  private _filterAudioCategories(items: BrowseMediaItem[]): BrowseMediaItem[] {
    const musicOnly = items.filter((item) => !NON_AUDIO_SOURCE_IDS.has(item.media_content_id));
    return musicOnly.length > 0 ? musicOnly : items;
  }

  private _localizeCategoryTitle(item: BrowseMediaItem, isDe: boolean): string {
    if (isDe && CATEGORY_LABELS_DE[item.media_content_id]) {
      return CATEGORY_LABELS_DE[item.media_content_id];
    }
    return item.title;
  }

  private async _toggleBrowse(event?: Event): Promise<void> {
    event?.stopPropagation();
    this._sourceMenuOpen = false;

    if (this._browseOpen) {
      this._browseOpen = false;
      this._browseFilter = '';
      return;
    }

    this._browseOpen = true;
    this._browseFilter = '';
    this._browseError = '';

    // Reuse cached categories if already loaded for this entity, otherwise fetch root + Playlists
    if (this._browseCategories.length > 0 && this._browseStack.length > 0) {
      return;
    }

    const token = ++this._browseRequestToken;
    this._browseLoading = true;
    try {
      const root = await this._browseMedia();
      if (token !== this._browseRequestToken) return;

      const cats = this._filterAudioCategories(root?.children || []);
      this._browseCategories = cats;

      // Auto-open "Playlists" (or first expandable music category) so playlists appear in 1 tap!
      const playlistsTab =
        cats.find((c) => c.media_content_id === 'playlists' || /playlist/i.test(c.title)) ||
        cats.find((c) => c.can_expand) ||
        null;

      if (playlistsTab) {
        this._browseActiveTabId = playlistsTab.media_content_id;
        const sub = await this._browseMedia(playlistsTab.media_content_id, playlistsTab.media_content_type);
        if (token !== this._browseRequestToken) return;
        this._browseStack = sub ? [sub] : [root!];
      } else if (root) {
        this._browseStack = [root];
      }
    } catch (err) {
      if (token === this._browseRequestToken) {
        this._browseError = String((err as Error)?.message || 'Bibliothek konnte nicht geladen werden');
      }
    } finally {
      if (token === this._browseRequestToken) {
        this._browseLoading = false;
      }
    }
  }

  private async _openBrowseCategory(cat: BrowseMediaItem, event?: Event): Promise<void> {
    event?.stopPropagation();
    const token = ++this._browseRequestToken;
    this._browseActiveTabId = cat.media_content_id;
    this._browseFilter = '';
    this._browseError = '';
    this._browseLoading = true;

    try {
      const res = await this._browseMedia(cat.media_content_id, cat.media_content_type);
      if (token !== this._browseRequestToken) return;
      if (res) {
        this._browseStack = [res];
      }
    } catch (err) {
      if (token === this._browseRequestToken) {
        this._browseError = String((err as Error)?.message || 'Laden fehlgeschlagen');
      }
    } finally {
      if (token === this._browseRequestToken) {
        this._browseLoading = false;
      }
    }
  }

  private async _expandBrowseItem(item: BrowseMediaItem, event?: Event): Promise<void> {
    event?.stopPropagation();
    const token = ++this._browseRequestToken;
    this._browseFilter = '';
    this._browseError = '';
    this._browseLoading = true;

    try {
      const res = await this._browseMedia(item.media_content_id, item.media_content_type);
      if (token !== this._browseRequestToken) return;
      if (res) {
        this._browseStack = [...this._browseStack, res];
      }
    } catch (err) {
      if (token === this._browseRequestToken) {
        this._browseError = String((err as Error)?.message || 'Ordner konnte nicht geöffnet werden');
      }
    } finally {
      if (token === this._browseRequestToken) {
        this._browseLoading = false;
      }
    }
  }

  private _browseBack(event?: Event): void {
    event?.stopPropagation();
    this._browseFilter = '';
    if (this._browseStack.length > 1) {
      this._browseStack = this._browseStack.slice(0, -1);
    }
  }

  private _playBrowseItem(item: BrowseMediaItem, event?: Event): void {
    event?.stopPropagation();
    this._callMediaService('play_media', {
      media_content_id: item.media_content_id,
      media_content_type: item.media_content_type,
    });
    this._browseOpen = false;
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

  // --- O(1) POINTER SCRUBBING (PROGRESS — zero Lit re-render!) ---

  private _ratioFromPointer(ev: PointerEvent, track: HTMLElement): number {
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return clamp((ev.clientX - rect.left) / rect.width, 0, 1);
  }

  private _onProgressDown(ev: PointerEvent, canSeek: boolean, duration: number): void {
    if (!canSeek || duration <= 0) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    target.setPointerCapture?.(ev.pointerId);
    this._scrubbing = true;
    this._stopProgressTimer();
    const ratio = this._ratioFromPointer(ev, target);
    this._applyProgressDom(ratio * duration, duration);
  }

  private _onProgressMove(ev: PointerEvent, duration: number): void {
    if (!this._scrubbing || duration <= 0) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    const ratio = this._ratioFromPointer(ev, target);
    this._applyProgressDom(ratio * duration, duration);
  }

  private _onProgressUp(ev: PointerEvent, duration: number): void {
    if (!this._scrubbing) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    const ratio = this._ratioFromPointer(ev, target);
    target.releasePointerCapture?.(ev.pointerId);
    this._scrubbing = false;

    if (duration > 0) {
      const seekPosition = ratio * duration;
      this._applyProgressDom(seekPosition, duration);
      this._callMediaService('media_seek', { seek_position: Math.round(seekPosition * 10) / 10 });
    }
    this._scheduleProgressTick();
  }

  // --- O(1) VOLUME BAR (zero Lit re-render during drag + bounce lock!) ---

  private _applyVolumeDom(level: number): void {
    const clamped = clamp(level, 0, 1);
    if (this._volFillEl) {
      this._volFillEl.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }
    if (this._volPctEl) {
      this._volPctEl.textContent = `${Math.round(clamped * 100)}%`;
    }
  }

  private _syncVolumeDomFromHass(): void {
    if (this._draggingVolume || Date.now() < this._volumeLockUntil) return;
    const stateObj = this.hass?.states?.[this._activeEntityId()];
    const rawVol = typeof stateObj?.attributes?.volume_level === 'number'
      ? clamp(stateObj.attributes.volume_level, 0, 1)
      : 0;
    this._localVolume = rawVol;
    this._applyVolumeDom(rawVol);
  }

  private _onVolumeDown(ev: PointerEvent): void {
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    target.setPointerCapture?.(ev.pointerId);
    const val = this._ratioFromPointer(ev, target);
    this._draggingVolume = true;
    this._localVolume = val;
    this._applyVolumeDom(val);
  }

  private _onVolumeMove(ev: PointerEvent): void {
    if (!this._draggingVolume) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    const val = this._ratioFromPointer(ev, target);
    this._localVolume = val;
    this._applyVolumeDom(val);
    this._sendVolumeThrottled(val, false);
  }

  private _onVolumeUp(ev: PointerEvent): void {
    if (!this._draggingVolume) return;
    ev.stopPropagation();
    const target = ev.currentTarget as HTMLElement;
    const val = this._ratioFromPointer(ev, target);
    target.releasePointerCapture?.(ev.pointerId);
    this._draggingVolume = false;
    this._localVolume = val;
    this._volumeLockUntil = Date.now() + 900;
    this._applyVolumeDom(val);
    this._sendVolumeThrottled(val, true);
  }

  private _stepVolume(delta: number, canVolumeSet: boolean, event: Event): void {
    event.stopPropagation();
    if (!canVolumeSet) {
      this._callMediaService(delta > 0 ? 'volume_up' : 'volume_down');
      return;
    }
    const base = Date.now() < this._volumeLockUntil
      ? this._localVolume
      : (typeof this.hass?.states?.[this._activeEntityId()]?.attributes?.volume_level === 'number'
          ? this.hass.states[this._activeEntityId()].attributes.volume_level
          : this._localVolume);
    const next = clamp(Math.round((base + delta) * 20) / 20, 0, 1);
    this._localVolume = next;
    this._volumeLockUntil = Date.now() + 900;
    this._applyVolumeDom(next);
    this._sendVolumeThrottled(next, true);
  }

  private _sendVolumeThrottled(level: number, force: boolean): void {
    const now = Date.now();
    if (!force && now - this._lastVolumeSentAt < 280) return;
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

  // --- LIBRARY BROWSER RENDERER ---

  private _renderLibraryDrawer(isDe: boolean) {
    const currentNode = this._browseStack[this._browseStack.length - 1];
    const rawItems = currentNode?.children || [];
    const filterQ = this._browseFilter.trim().toLowerCase();
    const visibleItems = (filterQ
      ? rawItems.filter((it) => it.title.toLowerCase().includes(filterQ))
      : rawItems
    ).slice(0, 40);

    return html`
      <div class="library-drawer" @click=${(ev: Event) => ev.stopPropagation()}>
        ${this._browseCategories.length > 0 ? html`
          <div class="lib-tabs">
            ${this._browseCategories.slice(0, 7).map((cat) => html`
              <button
                type="button"
                class="lib-tab ${this._browseActiveTabId === cat.media_content_id ? 'active' : ''}"
                @click=${(ev: Event) => this._openBrowseCategory(cat, ev)}
              >
                <ha-icon icon="${CATEGORY_ICONS[cat.media_content_id] || 'mdi:music-box-multiple'}"></ha-icon>
                <span>${this._localizeCategoryTitle(cat, isDe)}</span>
              </button>
            `)}
          </div>
        ` : ''}

        ${this._browseStack.length > 1 || rawItems.length > 8 ? html`
          <div class="lib-bar">
            ${this._browseStack.length > 1 ? html`
              <button type="button" class="lib-back" @click=${(ev: Event) => this._browseBack(ev)}>
                <ha-icon icon="mdi:chevron-left"></ha-icon>
                <span>${currentNode?.title || (isDe ? 'Zurück' : 'Back')}</span>
              </button>
            ` : ''}
            ${rawItems.length > 8 ? html`
              <input
                type="search"
                class="lib-search"
                placeholder="${isDe ? 'Filtern…' : 'Filter…'}"
                .value=${this._browseFilter}
                @input=${(ev: Event) => { this._browseFilter = (ev.target as HTMLInputElement).value; }}
              />
            ` : ''}
          </div>
        ` : ''}

        <div class="lib-list">
          ${this._browseLoading ? html`
            <div class="lib-empty">${isDe ? 'Lade Bibliothek…' : 'Loading library…'}</div>
          ` : this._browseError ? html`
            <div class="lib-empty">${this._browseError}</div>
          ` : visibleItems.length === 0 ? html`
            <div class="lib-empty">${isDe ? 'Keine Einträge gefunden' : 'No items found'}</div>
          ` : visibleItems.map((item) => html`
            <div
              class="lib-item"
              role="button"
              tabindex="0"
              @click=${(ev: Event) => item.can_play ? this._playBrowseItem(item, ev) : this._expandBrowseItem(item, ev)}
              @keydown=${(ev: KeyboardEvent) => this._handleKeyDown(ev, () => item.can_play ? this._playBrowseItem(item) : this._expandBrowseItem(item))}
            >
              <div class="lib-thumb">
                ${item.thumbnail ? html`
                  <img src="${item.thumbnail}" alt="" loading="lazy" />
                ` : html`
                  <ha-icon icon="${item.can_play ? 'mdi:playlist-play' : 'mdi:folder-music'}"></ha-icon>
                `}
              </div>
              <span class="lib-item-title">${item.title}</span>
              ${item.can_play ? html`
                <button
                  type="button"
                  class="lib-action-btn play-mini"
                  title="${isDe ? 'Abspielen' : 'Play'}"
                  @click=${(ev: Event) => this._playBrowseItem(item, ev)}
                >
                  <ha-icon icon="mdi:play"></ha-icon>
                </button>
              ` : ''}
              ${item.can_expand ? html`
                <button
                  type="button"
                  class="lib-action-btn"
                  title="${isDe ? 'Öffnen' : 'Open'}"
                  @click=${(ev: Event) => this._expandBrowseItem(item, ev)}
                >
                  <ha-icon icon="mdi:chevron-right"></ha-icon>
                </button>
              ` : ''}
            </div>
          `)}
        </div>
      </div>
    `;
  }

  // --- MAIN RENDER ---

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
    const progressRatio = duration > 0 ? clamp(pos / duration, 0, 1) : 0;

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
    const canBrowse = Boolean(features & FEATURE.BROWSE_MEDIA) && typeof this.hass.callWS === 'function';
    const canSelectSource = Boolean(features & FEATURE.SELECT_SOURCE) && sourceList.length > 0;

    const rawVol = typeof stateObj?.attributes?.volume_level === 'number'
      ? clamp(stateObj.attributes.volume_level, 0, 1)
      : 0;
    const displayVol = this._draggingVolume || Date.now() < this._volumeLockUntil
      ? this._localVolume
      : rawVol;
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
        style="--media-accent: ${surface.accent}; background-color: ${surface.base}; background-image: ${this.config.lite ? 'none' : surface.bgImage};"
      >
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
                          @click=${(ev: Event) => {
                            ev.stopPropagation();
                            this._selectedEntity = pid;
                            this._sourceMenuOpen = false;
                            this._browseCategories = [];
                            this._browseStack = [];
                            this._browseOpen = false;
                          }}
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
                ${canBrowse ? html`
                  <button
                    type="button"
                    class="metric-pill browse-pill ${this._browseOpen ? 'active' : ''}"
                    title="${isDe ? 'Playlists & Bibliothek' : 'Playlists & Library'}"
                    @click=${(ev: Event) => this._toggleBrowse(ev)}
                  >
                    <ha-icon icon="${this._browseOpen ? 'mdi:close' : 'mdi:playlist-music'}"></ha-icon>
                    <span>${this._browseOpen ? (isDe ? 'Schließen' : 'Close') : 'Playlists'}</span>
                  </button>
                ` : ''}

                ${showSource && !this._browseOpen && (source || canSelectSource) ? html`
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

          <!-- SOURCE PICKER OVERLAY -->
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
              class="artwork ${artUrl ? 'has-art' : 'no-art'}"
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
                  class="play-btn tiny-play ${isPlaying ? 'is-playing' : ''}"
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

          <!-- LAZY-LOADED PLAYLISTS & LIBRARY DRAWER -->
          ${this._browseOpen ? this._renderLibraryDrawer(isDe) : ''}

          <!-- LIVE SEEKABLE PROGRESS BAR (GPU transform: scaleX) -->
          ${showProgress && !this._browseOpen ? html`
            <div class="progress-wrap">
              <div
                class="progress-track ${canSeek ? 'seekable' : ''}"
                @pointerdown=${(ev: PointerEvent) => this._onProgressDown(ev, canSeek, duration)}
                @pointermove=${(ev: PointerEvent) => this._onProgressMove(ev, duration)}
                @pointerup=${(ev: PointerEvent) => this._onProgressUp(ev, duration)}
                @pointercancel=${(ev: PointerEvent) => this._onProgressUp(ev, duration)}
              >
                <div class="progress-rail">
                  <div
                    class="progress-fill"
                    id="progress-fill"
                    style="transform: scaleX(${progressRatio.toFixed(4)});"
                  ></div>
                </div>
              </div>
              <div class="progress-times">
                <span id="time-elapsed">${formatTime(pos)}</span>
                <span id="time-remaining">-${formatTime(Math.max(0, duration - pos))}</span>
              </div>
            </div>
          ` : ''}

          <!-- GLASS CONTROL DECK (Transport + High-Visibility Touch Volume Bar) -->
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
                    class="vol-step-btn ${isMuted ? 'is-muted' : ''}"
                    title="${isMuted ? (isDe ? 'Ton an' : 'Unmute') : (isDe ? 'Stumm' : 'Mute')}"
                    aria-label="Mute"
                    @click=${(ev: Event) => canMute && this._callMediaService('volume_mute', { is_volume_muted: !isMuted }, ev)}
                  >
                    <ha-icon icon="${this._volumeIcon(displayVol, isMuted)}"></ha-icon>
                  </button>

                  <button
                    type="button"
                    class="vol-step-btn"
                    title="${isDe ? 'Leiser (-5 %)' : 'Volume down'}"
                    aria-label="Volume down"
                    @click=${(ev: Event) => this._stepVolume(-0.05, canVolumeSet, ev)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>

                  ${canVolumeSet ? html`
                    <div
                      class="vol-bar ${isMuted ? 'muted' : ''}"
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
                      <div
                        class="vol-bar-fill"
                        id="vol-fill"
                        style="transform: scaleX(${displayVol.toFixed(4)});"
                      ></div>
                      <span class="vol-bar-pct" id="vol-pct">${Math.round(displayVol * 100)}%</span>
                    </div>
                  ` : html`<div class="vol-spacer"></div>`}

                  <button
                    type="button"
                    class="vol-step-btn"
                    title="${isDe ? 'Lauter (+5 %)' : 'Volume up'}"
                    aria-label="Volume up"
                    @click=${(ev: Event) => this._stepVolume(0.05, canVolumeSet, ev)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- OPTIONAL FOOTER: SPEAKER GROUPS & QUICK PRESETS -->
          ${showFooterExtras && !this._browseOpen && stateObj ? html`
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
    return [css`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        isolation: isolate;
      }

      /* Single-layer static gradient background (zero mask-image / GPU compositing overhead) */
      ha-card.media-card {
        display: block;
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
        box-sizing: border-box;
        color: #ffffff;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        border: none;
        container-type: inline-size;
      }

      .container {
        position: relative;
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
        font-size: clamp(0.78rem, 3.2cqi, 1rem);
        font-weight: 500;
        opacity: 0.92;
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
        gap: 6px;
        flex: 0 0 auto;
      }
      .metric-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(0, 0, 0, 0.26);
        color: rgba(255, 255, 255, 0.9);
        font-family: inherit;
        font-size: clamp(0.6rem, 2.1cqi, 0.74rem);
        font-weight: 500;
        white-space: nowrap;
        max-width: 118px;
      }
      .metric-pill span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .metric-pill.clickable,
      .metric-pill.browse-pill {
        cursor: pointer;
      }
      .metric-pill.browse-pill.active {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
      }
      .metric-pill ha-icon {
        --mdc-icon-size: 14px;
        width: 14px;
        height: 14px;
      }
      .media-status {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: clamp(0.64rem, 2.2cqi, 0.8rem);
        font-weight: 500;
        white-space: nowrap;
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
        background: rgba(0, 0, 0, 0.34);
        border: 1px solid rgba(255, 255, 255, 0.14);
        max-height: 88px;
        overflow-y: auto;
      }
      .source-chip {
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.88);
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
        min-height: 46px;
        min-width: 0;
        overflow: hidden;
      }
      .artwork {
        position: relative;
        height: 100%;
        max-height: clamp(46px, 15cqi, 68px);
        width: auto;
        aspect-ratio: 1 / 1;
        border-radius: 12px;
        flex: 0 0 auto;
        overflow: hidden;
        cursor: pointer;
        background: rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.32);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .artwork-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .artwork-placeholder {
        --mdc-icon-size: 26px;
        width: 26px;
        height: 26px;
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
      }
      .track-title {
        font-size: clamp(0.95rem, 4.1cqi, 1.32rem);
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: -0.015em;
        color: rgba(255, 255, 255, 0.98);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .track-sub {
        font-size: clamp(0.7rem, 2.5cqi, 0.86rem);
        font-weight: 300;
        color: rgba(255, 255, 255, 0.78);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Built-in Playlists / Library Drawer */
      .library-drawer {
        display: flex;
        flex-direction: column;
        gap: 6px;
        background: rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 14px;
        padding: 8px;
        flex: 1 1 auto;
        min-height: 140px;
        max-height: 260px;
        overflow: hidden;
      }
      .lib-tabs {
        display: flex;
        gap: 5px;
        overflow-x: auto;
        scrollbar-width: none;
        flex: 0 0 auto;
      }
      .lib-tabs::-webkit-scrollbar { display: none; }
      .lib-tab {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.06);
        color: rgba(255, 255, 255, 0.78);
        font-family: inherit;
        font-size: 0.72rem;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        flex: 0 0 auto;
      }
      .lib-tab.active {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
      }
      .lib-tab ha-icon {
        --mdc-icon-size: 14px;
        width: 14px;
        height: 14px;
      }
      .lib-bar {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 0 0 auto;
      }
      .lib-back {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 4px 8px 4px 4px;
        border-radius: 8px;
        border: none;
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.72rem;
        font-weight: 500;
        cursor: pointer;
        max-width: 55%;
      }
      .lib-back span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .lib-back ha-icon {
        --mdc-icon-size: 16px;
        width: 16px;
        height: 16px;
      }
      .lib-search {
        flex: 1 1 auto;
        min-width: 0;
        padding: 5px 9px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(0, 0, 0, 0.28);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.76rem;
        outline: none;
      }
      .lib-search::placeholder {
        color: rgba(255, 255, 255, 0.48);
      }
      .lib-list {
        display: flex;
        flex-direction: column;
        gap: 3px;
        overflow-y: auto;
        flex: 1 1 auto;
        min-height: 0;
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
      }
      .lib-list::-webkit-scrollbar {
        width: 4px;
      }
      .lib-list::-webkit-scrollbar-track {
        background: transparent;
      }
      .lib-list::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.22);
        border-radius: 2px;
      }
      .lib-item {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 5px 6px;
        border-radius: 10px;
        cursor: pointer;
        background: rgba(255, 255, 255, 0.04);
      }
      .lib-item:active {
        background: rgba(255, 255, 255, 0.14);
      }
      .lib-thumb {
        width: 34px;
        height: 34px;
        border-radius: 7px;
        overflow: hidden;
        flex: 0 0 auto;
        background: rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.65);
      }
      .lib-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .lib-thumb ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
      }
      .lib-item-title {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 0.8rem;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.94);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lib-action-btn {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.9);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex: 0 0 auto;
        padding: 0;
      }
      .lib-action-btn.play-mini {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
      }
      .lib-action-btn ha-icon {
        --mdc-icon-size: 17px;
        width: 17px;
        height: 17px;
      }
      .lib-empty {
        text-align: center;
        font-size: 0.78rem;
        opacity: 0.68;
        padding: 18px 8px;
      }

      /* Live Seekable Progress Bar (GPU scaleX, zero reflow) */
      .progress-wrap {
        display: flex;
        flex-direction: column;
        gap: 3px;
        flex: 0 0 auto;
      }
      .progress-track {
        position: relative;
        height: 14px;
        display: flex;
        align-items: center;
        touch-action: none;
      }
      .progress-track.seekable {
        cursor: pointer;
      }
      .progress-rail {
        width: 100%;
        height: 5px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.16);
        overflow: hidden;
      }
      .progress-fill {
        width: 100%;
        height: 100%;
        background: var(--media-accent, #8fe3b0);
        transform-origin: left center;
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

      /* Glass Control Deck */
      .control-deck {
        display: flex;
        flex-direction: column;
        gap: 7px;
        background: rgba(0, 0, 0, 0.24);
        border-radius: 15px;
        padding: 8px clamp(10px, 3cqi, 14px);
        flex: 0 0 auto;
      }
      .control-deck.compact {
        flex-direction: row;
        align-items: center;
        gap: 8px;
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
        gap: 3px;
      }

      .deck-divider {
        width: 100%;
        height: 1px;
        background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.2) 25%,
          rgba(255, 255, 255, 0.2) 75%,
          rgba(255, 255, 255, 0.03)
        );
      }
      .control-deck.compact .deck-divider {
        width: 1px;
        height: 28px;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.03),
          rgba(255, 255, 255, 0.22) 25%,
          rgba(255, 255, 255, 0.22) 75%,
          rgba(255, 255, 255, 0.03)
        );
      }

      .icon-btn {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: rgba(255, 255, 255, 0.9);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
      }
      .icon-btn:active {
        background: rgba(255, 255, 255, 0.16);
      }
      .icon-btn ha-icon {
        --mdc-icon-size: 22px;
        width: 22px;
        height: 22px;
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
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.16);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        box-shadow: 0 3px 8px rgba(0, 0, 0, 0.26);
      }
      .play-btn.is-playing {
        background: var(--media-accent, #8fe3b0);
        color: #101820;
        border-color: transparent;
      }
      .play-btn ha-icon {
        --mdc-icon-size: 23px;
        width: 23px;
        height: 23px;
      }
      .control-deck.compact .play-btn {
        width: 36px;
        height: 36px;
      }

      /* Wall-Tablet High-Visibility Touch Volume Bar (iOS Control Center style) */
      .volume-row {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 1 1 auto;
        min-width: 0;
      }
      .vol-step-btn {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.9);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex: 0 0 auto;
        padding: 0;
      }
      .vol-step-btn:active {
        background: rgba(255, 255, 255, 0.2);
      }
      .vol-step-btn.is-muted {
        color: #ff8a7a;
        border-color: rgba(255, 138, 122, 0.4);
      }
      .vol-step-btn ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
      }

      .vol-bar {
        position: relative;
        flex: 1 1 auto;
        min-width: 64px;
        height: 32px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.12);
        border: 1px solid rgba(255, 255, 255, 0.12);
        overflow: hidden;
        cursor: pointer;
        touch-action: none;
        display: flex;
        align-items: center;
        justify-content: center;
        user-select: none;
      }
      .vol-bar-fill {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: var(--media-accent, #8fe3b0);
        opacity: 0.78;
        transform-origin: left center;
        pointer-events: none;
      }
      .vol-bar.muted .vol-bar-fill {
        background: rgba(255, 255, 255, 0.3);
        opacity: 0.45;
      }
      .vol-bar-pct {
        position: relative;
        z-index: 1;
        padding: 1px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.3);
        font-size: 0.78rem;
        font-weight: 600;
        color: #ffffff;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }
      .vol-spacer {
        flex: 1 1 auto;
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
        color: rgba(255, 255, 255, 0.84);
        font-family: inherit;
        font-size: clamp(0.6rem, 2cqi, 0.72rem);
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        flex: 0 0 auto;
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
        max-height: 46px;
        border-radius: 10px;
      }
      ha-card.small .track-title {
        font-size: clamp(0.9rem, 4cqi, 1.12rem);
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
    `, liteStyles];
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
      { name: 'lite', label: 'Lite-Modus (einfarbig, ohne Animationen – für schwache Wandtablets)', selector: { boolean: {} } },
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
  description: 'Lightweight Slick media player card with album-art colors, playlists browser, and fast touch volume bar.',
});
