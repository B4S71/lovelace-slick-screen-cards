/**
 * Relative humidity of the same air at another temperature. Sensors at a cold
 * window (or with self-heating) report the humidity at their own temperature;
 * the water content of the air is what stays the same.
 */

/** Saturation vapour pressure in hPa (Magnus, over water) */
function saturationPressure(temperature: number): number {
  return 6.112 * Math.exp((17.62 * temperature) / (243.12 + temperature));
}

/** Absolute humidity in g/m3 */
export function absoluteHumidity(temperature: number, humidity: number): number {
  return (216.7 * (humidity / 100) * saturationPressure(temperature)) / (273.15 + temperature);
}

export function humidityAt(humidity: number, from: number, to: number): number {
  const converted = (absoluteHumidity(from, humidity) / absoluteHumidity(to, 100)) * 100;
  return Math.min(100, Math.max(0, converted));
}
