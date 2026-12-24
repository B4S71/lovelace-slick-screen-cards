/**
 * Media Player Card
 * @version 0.4.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, MediaPlayerCardConfig } from './types';
export declare class MediaPlayerCard extends LitElement {
    hass: HomeAssistant;
    config: MediaPlayerCardConfig;
    private _selectedEntity;
    private _entityIds;
    private _artTick;
    private _lastArtPalette;
    private _sourceMenuOpen;
    private _browseOpen;
    private _browseLoading;
    private _browseError;
    private _browseCategories;
    private _browseStack;
    private _browseActiveTabId;
    private _browseFilter;
    private _browseRequestToken;
    private _resizeObserver?;
    private _intersectionObserver?;
    private _isVisible;
    private _width;
    private _height;
    private _progressTimer?;
    private _progressFillEl;
    private _elapsedEl;
    private _remainingEl;
    private _volFillEl;
    private _volPctEl;
    private _scrubbing;
    private _draggingVolume;
    private _localVolume;
    private _volumeLockUntil;
    private _lastVolumeSentAt;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        config: {
            state: boolean;
        };
        _selectedEntity: {
            state: boolean;
        };
        _artTick: {
            state: boolean;
        };
        _sourceMenuOpen: {
            state: boolean;
        };
        _browseOpen: {
            state: boolean;
        };
        _browseLoading: {
            state: boolean;
        };
        _browseError: {
            state: boolean;
        };
        _browseCategories: {
            state: boolean;
        };
        _browseStack: {
            state: boolean;
        };
        _browseActiveTabId: {
            state: boolean;
        };
        _browseFilter: {
            state: boolean;
        };
        _width: {
            state: boolean;
        };
        _height: {
            state: boolean;
        };
    };
    static getConfigElement(): HTMLElement;
    static getStubConfig(hass: HomeAssistant): MediaPlayerCardConfig;
    getCardSize(): number;
    getGridOptions(): {
        rows: number;
        columns: number;
        min_rows: number;
        min_columns: number;
    };
    getLayoutOptions(): {
        grid_rows: number;
        grid_columns: number;
        grid_min_rows: number;
        grid_min_columns: number;
    };
    setConfig(config: MediaPlayerCardConfig): void;
    private _playerListFromConfig;
    private _activeEntityId;
    private _onVisibilityChange;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected shouldUpdate(changedProps: PropertyValues): boolean;
    protected updated(): void;
    private _layoutMode;
    private _computeCurrentPosition;
    private _applyProgressDom;
    private _syncProgressDom;
    private _stopProgressTimer;
    private _scheduleProgressTick;
    private _resolveArtworkUrl;
    private _resolveSurface;
    private _browseMedia;
    private _filterAudioCategories;
    private _localizeCategoryTitle;
    private _toggleBrowse;
    private _openBrowseCategory;
    private _expandBrowseItem;
    private _browseBack;
    private _playBrowseItem;
    private _callMediaService;
    private _openMoreInfo;
    private _handleKeyDown;
    private _togglePlayPause;
    private _cycleRepeat;
    private _toggleShuffle;
    private _togglePower;
    private _selectSource;
    private _toggleGroupMember;
    private _runPreset;
    private _ratioFromPointer;
    private _onProgressDown;
    private _onProgressMove;
    private _onProgressUp;
    private _applyVolumeDom;
    private _syncVolumeDomFromHass;
    private _onVolumeDown;
    private _onVolumeMove;
    private _onVolumeUp;
    private _stepVolume;
    private _sendVolumeThrottled;
    private _stateLabel;
    private _volumeIcon;
    private _renderLibraryDrawer;
    render(): import("lit").TemplateResult<1>;
    static get styles(): import("lit").CSSResult[];
}
//# sourceMappingURL=media-player-card.d.ts.map