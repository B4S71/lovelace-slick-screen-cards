/**
 * Mini Weather Card
 * @version 0.3.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, MiniWeatherCardConfig } from './types';
export declare class MiniWeatherCard extends LitElement {
    hass: HomeAssistant;
    config: MiniWeatherCardConfig;
    private _forecast;
    private _forecastKey;
    private _activeMode;
    private _cardHeight;
    private _cardWidth;
    private _resizeObserver?;
    private _forecastInterval?;
    private _forecastUnsub?;
    private _forecastRequestToken;
    private _entityIds;
    private _lastValidValues;
    private _lastTimeOfDay;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        config: {
            state: boolean;
        };
        _forecast: {
            state: boolean;
        };
        _activeMode: {
            state: boolean;
        };
        _cardWidth: {
            state: boolean;
        };
        _cardHeight: {
            state: boolean;
        };
    };
    static getConfigElement(): HTMLElement;
    static getStubConfig(hass: HomeAssistant): MiniWeatherCardConfig;
    getCardSize(): number;
    getLayoutOptions(): {
        grid_rows: number;
        grid_columns: number;
        grid_min_rows: number;
        grid_min_columns: number;
    };
    private _onVisibilityChange;
    connectedCallback(): void;
    disconnectedCallback(): void;
    setConfig(config: MiniWeatherCardConfig): void;
    protected shouldUpdate(changedProps: PropertyValues): boolean;
    protected updated(changedProps: PropertyValues): void;
    private _clearPollTimer;
    private _teardownForecastFeed;
    private _setupForecastFeed;
    private _fetchForecastOnce;
    private _toOptionalNumber;
    private _normalizeForecast;
    private _extractForecastResponse;
    private _layoutMode;
    private _getNumericSensorOrFallback;
    private _getCurrentTemperature;
    private _isFahrenheit;
    private _toCelsius;
    private _resolveTimeOfDay;
    private _getIcon;
    private _localizeCondition;
    private _getForecastBounds;
    private _getBarScaleStyles;
    private _isSameLocalDay;
    private _formatDayLabel;
    private _openMoreInfo;
    private _handleKeyDown;
    private _toggleMode;
    private _computeMaxForecastRows;
    private _renderRow;
    render(): import("lit").TemplateResult<1>;
    static get styles(): import("lit").CSSResult;
}
//# sourceMappingURL=minimal-weather-card.d.ts.map