/**
 * Simple Climate Card
 * @version 0.2.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, SimpleClimateCardConfig } from './types';
export declare class SimpleClimateCard extends LitElement {
    hass: HomeAssistant;
    config: SimpleClimateCardConfig;
    private _graphHistory;
    private _graphFetchInFlight;
    private _graphCacheMs;
    private _charts;
    private _chartGraphs;
    private _entityIds;
    /** Room list for "ventilate" is open (tap on the humidity status) */
    private _ventOpen;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        config: {
            state: boolean;
        };
        _ventOpen: {
            state: boolean;
        };
    };
    static getConfigElement(): HTMLElement;
    static getStubConfig(): {
        type: string;
        entity: string;
        name: string;
    };
    getCardSize(): number;
    getLayoutOptions(): {
        grid_rows: number;
        grid_columns: number;
        grid_min_rows: number;
        grid_min_columns: number;
    };
    setConfig(config: SimpleClimateCardConfig): void;
    disconnectedCallback(): void;
    protected shouldUpdate(changedProps: PropertyValues): boolean;
    protected updated(): void;
    private _getChartPalette;
    private _syncCharts;
    private _formatTemperature;
    /** Sensor list used for the house-wide min/max of one measurement. */
    private _resolveMinMaxSources;
    /** Area of an entity, via its own area or its device's area. */
    private _resolveAreaId;
    private _resolveAreaName;
    private _isGerman;
    private _numericState;
    private _number;
    private _renderStatus;
    /** Temperature sensor on the device that also measures this humidity. */
    private _pairedTemperature;
    /** Temperature the corrected humidities refer to: the big reading of the card. */
    private _referenceTemperature;
    /** Humidity of one room sensor, converted to the reference temperature if enabled. */
    private _roomHumidity;
    /**
     * Mean over the small room sensors: the state of the helper group when one is
     * configured, otherwise computed from the resolved sensor list.
     */
    private _roomAverage;
    /**
     * Slim scale: highlighted target band, a dot for the room average and a thin
     * tick for the big reading. Without an average the dot shows the reading.
     */
    private _renderScale;
    private _renderTemperatureStatus;
    private _evaluateVentilation;
    private _renderVentilationStatus;
    /**
     * Per-room advice from `ventilation_advice_entities` (input_text, written by the
     * Schimmelwächter blueprint): leading emoji = urgency, "headline – details".
     * Without advice entities the flagged room names are listed instead.
     */
    private _ventilationRows;
    /**
     * Without an explicit list: every input_text whose state starts with an advice
     * level emoji (the Schimmelwächter blueprint writes "🔴 … – …"). New rooms show
     * up on their own; found entities are tracked so the open list stays live.
     */
    private _discoverVentilationAdvice;
    private _renderVentilationPanel;
    /**
     * Stacked gradients, see climate-colors.ts. Each layer is a flat colour behind
     * a fixed mask, so colour and opacity fade smoothly and nothing animates idle.
     */
    private _renderSurface;
    private _renderAirQuality;
    /**
     * Lowest and highest reading across the given sensors. Unavailable / unknown /
     * non-numeric states are skipped. Every inspected sensor is registered for
     * change detection so the sub-status stays live.
     */
    private _collectExtremes;
    private _renderMinMax;
    private _getClimateModeIcon;
    private _getHotWaterModeIcon;
    private _isHotWaterActive;
    private _getClimateActivityIndicator;
    private _renderModeIcon;
    private _getGraphCacheKey;
    private _resolveHeatingGraphSource;
    private _resolveHotWaterGraphSource;
    private _resolveHeatingActivitySource;
    private _resolveHotWaterActivitySource;
    private _isGraphFresh;
    private _entryTime;
    private _ensureGraphHistory;
    /** Step-hold resample onto an evenly spaced time grid so the x axis is linear in time */
    private _resamplePoints;
    private _computeActivityBands;
    private _renderGraphTile;
    render(): import("lit").TemplateResult<1>;
    _renderTargets(stateObj: any, low: number, high: number): import("lit").TemplateResult<1>;
    _renderHotWater(hotWaterStateObj?: any): import("lit").TemplateResult<1>;
    _openMoreInfo(): void;
    _openEntityMoreInfo(entityId?: string, ev?: Event): void;
    static get styles(): import("lit").CSSResult[];
}
//# sourceMappingURL=simple-climate-card.d.ts.map