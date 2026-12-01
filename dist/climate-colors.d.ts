/**
 * Colour and status rules of the climate card, kept free of DOM and hass so
 * they can be tested on their own.
 *
 * One meaning per colour:
 *  - card surface  = room temperature relative to the target band, nothing else
 *                    (green in band, amber/red too cold, blue too warm, slate off)
 *  - status dots   = traffic light for humidity / ventilation and air quality
 * Whether the system is currently running is shown by icon and text only.
 */
export type Level = 'good' | 'warn' | 'bad' | 'neutral';
export type RelationKind = 'ok' | 'cold' | 'warm' | 'off' | 'unknown';
export interface TemperatureRelation {
    kind: RelationKind;
    /** Distance to the nearest edge of the target band in degrees, 0 inside it */
    delta: number;
    /** 0 at the edge of the band, 1 at `span` degrees away */
    intensity: number;
}
export declare const LEVEL_COLORS: Record<Level, string>;
export declare function temperatureRelation(current: number | undefined, low: number, high: number, isOff: boolean, span?: number): TemperatureRelation;
/** Card surface. Continuous, so it never jumps at the edge of the target band. */
export declare function surfaceColor(relation: TemperatureRelation): string;
/** Amazon air quality score: 0..100, higher is better. */
export declare function airQualityLevel(score: number): Level;
export type VentilationState = 'urgent' | 'ventilate' | 'humid' | 'dry' | 'ok';
export interface VentilationInput {
    /** Humidity shown as the big value */
    humidity: number;
    /** One entry per room that currently asks for ventilation: its highest humidity, if known */
    flagged: Array<number | undefined>;
    low: number;
    high: number;
    critical: number;
}
export declare function ventilationState(input: VentilationInput): {
    state: VentilationState;
    level: Level;
};
//# sourceMappingURL=climate-colors.d.ts.map