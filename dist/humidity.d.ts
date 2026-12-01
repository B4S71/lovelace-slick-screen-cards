/**
 * Relative humidity of the same air at another temperature. Sensors at a cold
 * window (or with self-heating) report the humidity at their own temperature;
 * the water content of the air is what stays the same.
 */
/** Absolute humidity in g/m3 */
export declare function absoluteHumidity(temperature: number, humidity: number): number;
export declare function humidityAt(humidity: number, from: number, to: number): number;
//# sourceMappingURL=humidity.d.ts.map