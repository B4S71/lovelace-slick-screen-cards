/**
 * Energy Flow Card
 * @version 0.3.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, EnergyFlowCardConfig } from './types';
declare module 'chart.js' {
    interface PluginOptionsByType<TType> {
        zeroLine?: {
            enabled?: boolean;
        };
    }
}
export declare class EnergyFlowCard extends LitElement {
    hass: HomeAssistant;
    config: EnergyFlowCardConfig;
    private _graphHistory;
    private _graphFetchInFlight;
    private _graphCacheMs;
    private _charts;
    private _chartGraphs;
    private _entityIds;
    private _solarTodayFromTotalCache;
    private _solarTodayFromTotalFetchInFlight;
    private _solarTodayFromTotalCacheMs;
    private _lastValidStates;
    private _discoveredCapacityEntity;
    private _discoveryAttempted;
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
    };
    static getConfigElement(): HTMLElement;
    static getStubConfig(): {
        type: string;
        title: string;
        solar_entity: string;
        grid_import_entity: string;
        grid_export_entity: string;
        battery_entity: string;
        battery_soc_entity: string;
        home_entity: string;
    };
    getCardSize(): number;
    getLayoutOptions(): {
        grid_rows: number;
        grid_columns: number;
        grid_min_rows: number;
        grid_min_columns: number;
    };
    setConfig(config: EnergyFlowCardConfig): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected shouldUpdate(changedProps: PropertyValues): boolean;
    protected updated(): void;
    private _layoutMode;
    private _convertPowerToWatts;
    private _convertEnergyToKwh;
    private _getState;
    private _getPowerInWatts;
    private _numericState;
    private _getEntityEnergyInKwh;
    private _formatEnergy;
    private _formatPowerParts;
    private _formatPower;
    private _formatDuration;
    private _resolveBatteryCapacityKwh;
    private _isSolarTodayFromTotalFresh;
    private _ensureSolarTodayFromTotal;
    private _getSolarEnergyNumbers;
    private _getNumericAttribute;
    private _getGraphCacheKey;
    private _isGraphFresh;
    private _entryTime;
    /** Step-hold resample onto an evenly spaced time grid so the 24h x-axis is linear in time */
    private _resamplePoints;
    private _smoothSeries;
    private _getChartPalette;
    private _syncPowerCharts;
    private _ensureGraphHistory;
    private _renderPowerChart;
    private _openEntityMoreInfo;
    private _handleEntityKeyDown;
    private _getGridDetailEntity;
    private _getBatteryDetailEntity;
    private _clamp;
    private _getLogarithmicPowerRatio;
    private _getFlowMode;
    private _getFlowStatusText;
    private _renderSurface;
    private _renderValueBig;
    render(): import("lit").TemplateResult<1>;
    static get styles(): import("lit").CSSResult[];
}
export declare class EnergyFlowCardEditor extends LitElement {
    hass: HomeAssistant;
    _config: EnergyFlowCardConfig;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        _config: {
            state: boolean;
        };
    };
    setConfig(config: EnergyFlowCardConfig): void;
    _valueChanged(ev: CustomEvent): void;
    render(): import("lit").TemplateResult<1>;
}
//# sourceMappingURL=energy-flow-card.d.ts.map