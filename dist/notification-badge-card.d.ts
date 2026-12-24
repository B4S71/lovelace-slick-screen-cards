/**
 * Notification Badge Card
 * @version 0.4.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, NotificationBadgeCardConfig } from './types';
export declare class NotificationBadgeCard extends LitElement {
    hass: HomeAssistant;
    config: NotificationBadgeCardConfig;
    private _entityIds;
    private _dayTick;
    private _artTick;
    private _midnightTimer?;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        config: {
            state: boolean;
        };
        _dayTick: {
            state: boolean;
        };
        _artTick: {
            state: boolean;
        };
    };
    static getConfigElement(): HTMLElement;
    static getStubConfig(): NotificationBadgeCardConfig;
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
    setConfig(config: NotificationBadgeCardConfig): void;
    private _onVisibilityChange;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected shouldUpdate(changedProps: PropertyValues): boolean;
    private _clearMidnightTimer;
    private _scheduleMidnightRefresh;
    private _handleEntityTap;
    private _handleCalendarTap;
    private _handleBadgeKeyDown;
    private _resolveDoorLockStatus;
    private _ensureArtColor;
    private _resolveEntityMeta;
    render(): import("lit").TemplateResult<1>;
    static styles: import("lit").CSSResult[];
}
export declare class NotificationBadgeCardEditor extends LitElement {
    hass: HomeAssistant;
    _config: NotificationBadgeCardConfig;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        _config: {
            state: boolean;
        };
    };
    setConfig(config: NotificationBadgeCardConfig): void;
    _valueChanged(ev: CustomEvent): void;
    render(): import("lit").TemplateResult<1>;
}
//# sourceMappingURL=notification-badge-card.d.ts.map