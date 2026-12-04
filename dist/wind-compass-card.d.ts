/**
 * Wind Compass Card
 * @version 0.3.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, WindCompassCardConfig } from './types';
export declare class WindCompassCard extends LitElement {
    hass: HomeAssistant;
    config: WindCompassCardConfig;
    private _bucketSize;
    private _bucketCount;
    private _historyData;
    private _historyFetchedAt;
    private _historyFetchInFlight;
    private _entityIds;
    private _lastValidValues;
    private _displayAvgDeg;
    private _resizeObserver?;
    private _width;
    private _height;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        config: {
            state: boolean;
        };
        _historyData: {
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
    static getStubConfig(): WindCompassCardConfig;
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
    setConfig(config: WindCompassCardConfig): void;
    private _recalcBuckets;
    private _onVisibilityChange;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected shouldUpdate(changedProps: PropertyValues): boolean;
    protected updated(changedProps: PropertyValues): void;
    private _layoutMode;
    private _readNumeric;
    private _updateUnwrappedAvgDeg;
    private _entryTime;
    private _maybeFetchHistory;
    private _fetchHistory;
    private _processHistoryData;
    private _openMoreInfo;
    private _handleKeyDown;
    private _resolveWindLevel;
    private _windStatusText;
    private _renderTapeItems;
    render(): import("lit").TemplateResult<1>;
    static get styles(): import("lit").CSSResult;
}
//# sourceMappingURL=wind-compass-card.d.ts.map