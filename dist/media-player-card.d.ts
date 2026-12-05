/**
 * Media Player Card
 * @version 0.3.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, MediaPlayerCardConfig } from './types';
export declare class MediaPlayerCard extends LitElement {
    hass: HomeAssistant;
    config: MediaPlayerCardConfig;
    private _selectedEntity;
    private _entityIds;
    private _artTick;
    private _sourceMenuOpen;
    private _resizeObserver?;
    private _width;
    private _height;
    private _progressTimer?;
    private _progressFillEl;
    private _progressKnobEl;
    private _elapsedEl;
    private _remainingEl;
    private _scrubbing;
    private _scrubPct;
    private _draggingVolume;
    private _dragVolumeVal;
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
        _width: {
            state: boolean;
        };
        _height: {
            state: boolean;
        };
        _scrubbing: {
            state: boolean;
        };
        _scrubPct: {
            state: boolean;
        };
        _draggingVolume: {
            state: boolean;
        };
        _dragVolumeVal: {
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
    private _syncProgressDom;
    private _stopProgressTimer;
    private _scheduleProgressTick;
    private _resolveArtworkUrl;
    private _resolveSurface;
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
    private _pctFromPointer;
    private _onProgressDown;
    private _onProgressMove;
    private _onProgressUp;
    private _onVolumeDown;
    private _onVolumeMove;
    private _onVolumeUp;
    private _sendVolumeThrottled;
    private _stateLabel;
    private _volumeIcon;
    render(): import("lit").TemplateResult<1>;
    static get styles(): import("lit").CSSResult;
}
//# sourceMappingURL=media-player-card.d.ts.map