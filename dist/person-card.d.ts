/**
 * Person Card
 * @version 0.3.0
 */
import { LitElement, type PropertyValues } from 'lit';
import type { HomeAssistant, PersonCardConfig } from './types';
export declare class PersonCard extends LitElement {
    hass: HomeAssistant;
    config: PersonCardConfig;
    private _entityIds;
    static get properties(): {
        hass: {
            attribute: boolean;
        };
        config: {
            state: boolean;
        };
    };
    static getConfigElement(): HTMLElement;
    static getStubConfig(hass: HomeAssistant): PersonCardConfig;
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
    setConfig(config: PersonCardConfig): void;
    protected shouldUpdate(changedProps: PropertyValues): boolean;
    private _openMoreInfo;
    private _handleKeyDown;
    private _formatStateLabel;
    render(): import("lit").TemplateResult<1>;
    static styles: import("lit").CSSResult;
}
//# sourceMappingURL=person-card.d.ts.map