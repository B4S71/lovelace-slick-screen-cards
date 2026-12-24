/**
 * Squircle Clock Card
 * @version 0.4.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, SquircleClockCardConfig } from './types';
export declare class SquircleClockCard extends LitElement {
    hass?: HomeAssistant;
    config: SquircleClockCardConfig;
    private _width;
    private _height;
    private _borderRadius;
    private _resizeObserver?;
    private _tickTimeout?;
    private _entityIds;
    private _normalizedTimers;
    private _hasLastHourTimer;
    private _lastAmbientPhase;
    private _lastTimezoneValue?;
    private _hourHand;
    private _minuteHand;
    private _secondHandGroup;
    private _timeDisplay;
    private _ampmDisplay;
    private _dateDisplay;
    private _timerBgLayer;
    private _timerFgLayer;
    private _ticks;
    private _timeFormatterKey;
    private _timeFormatter?;
    private _dateFormatterKey;
    private _dateFormatter?;
    private _lastMinKey;
    private _lastDayKey;
    private _lastSecond;
    private _lastHourAngle;
    private _lastMinAngle;
    private _lastSecAngle;
    private _lastTimerKey;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        config: {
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
    static getStubConfig(): SquircleClockCardConfig;
    getCardSize(): number;
    getLayoutOptions(): {
        grid_rows: number;
        grid_columns: number;
        grid_min_rows: number;
        grid_min_columns: number;
    };
    setConfig(config: SquircleClockCardConfig): void;
    private _onVisibilityChange;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected shouldUpdate(changedProps: PropertyValues): boolean;
    protected updated(changedProps: PropertyValues): void;
    private _measureBorderRadius;
    private _cacheDomRefs;
    private _resetTickCache;
    private _resolveTimezone;
    private _formatTimezoneBadge;
    private _resolveLocale;
    private _computeAmbientPhase;
    private _getTimeParts;
    private _formatDateText;
    private _stopClock;
    private _scheduleNextTick;
    private _tickNow;
    private _parseDurationMs;
    private _resolveTimerTargetMs;
    private _collectActiveTimers;
    private _buildSquircleSectorPath;
    private _buildSquircleBandPath;
    private _updateTimers;
    private _updateAnalog;
    private _updateDigital;
    private _getPointOnRoundedRect;
    private _renderTicks;
    private _renderAnalogDial;
    private _renderDigitalDial;
    render(): import("lit").TemplateResult<1>;
    static get styles(): import("lit").CSSResult[];
}
//# sourceMappingURL=squircle-clock-card.d.ts.map