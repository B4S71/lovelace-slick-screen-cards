/**
 * Colour and status rules of the climate card, kept free of DOM and hass so
 * they can be tested on their own.
 *
 * The surface is a stack of gradients. Every topic owns a place and a hue, so
 * several facts can be read at once without competing for one colour:
 *  - whole card   room climate: temperature vs. target (green / amber-brown cold /
 *                 blue warm / slate off) - the dominant message
 *  - right edge   small glow beside the humidity when the air needs attention:
 *                 violet ventilate, magenta urgent, indigo humid, sand dry
 *  - bottom left  orange glow while heating
 *  - top left     cyan glow while cooling
 *  - bottom right orange glow while hot water is being prepared
 *  - top right    yellow glow when the air quality score is not good
 * Dots next to the texts show severity (traffic light).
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
/** Small glow at the right edge beside the humidity, none while the air is fine */
export declare const AIR_GLOW: Record<VentilationState, string | undefined>;
export declare const GLOW: {
    heating: string;
    cooling: string;
};
/** Glow behind the air quality label, none while the score is good */
export declare function airQualityGlow(level: Level): string | undefined;
export type Activity = 'heating' | 'cooling' | undefined;
/**
 * Lite mode has a single flat surface and no glows, so it shows what the system
 * is doing. Distance to the target stays readable from the dot and its text.
 */
export declare function liteSurfaceColor(state: unknown, action: unknown): string;
export declare function hvacActivity(action: unknown): Activity;
//# sourceMappingURL=climate-colors.d.ts.map