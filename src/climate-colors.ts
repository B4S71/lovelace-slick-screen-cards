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

/** Deadband that stands in for the missing range of a single target */
const SINGLE_TARGET_TOLERANCE = 0.3;

const SURFACE_OK = '#2f6f5e';
const SURFACE_OFF = '#465660';
type Stop = [number, string];
const COLD_STOPS: Stop[] = [[0, SURFACE_OK], [0.17, '#8f5f1b'], [1, '#a63a1c']];
const WARM_STOPS: Stop[] = [[0, SURFACE_OK], [0.17, '#2a6a8c'], [1, '#1f4b96']];

export const LEVEL_COLORS: Record<Level, string> = {
  good: '#8fe3b0',
  warn: '#ffd56b',
  bad: '#ff8a7a',
  neutral: 'rgba(255, 255, 255, 0.6)',
};

export function temperatureRelation(
  current: number | undefined,
  low: number,
  high: number,
  isOff: boolean,
  span = 3,
): TemperatureRelation {
  if (current === undefined || current === null || !Number.isFinite(current)) {
    return { kind: 'unknown', delta: 0, intensity: 0 };
  }
  if (isOff) return { kind: 'off', delta: 0, intensity: 0 };

  const single = low === high;
  const lower = single ? low - SINGLE_TARGET_TOLERANCE : low;
  const upper = single ? high + SINGLE_TARGET_TOLERANCE : high;
  const toIntensity = (distance: number) => Math.min(1, Math.max(0, distance / span));

  if (current < lower) return { kind: 'cold', delta: low - current, intensity: toIntensity(lower - current) };
  if (current > upper) return { kind: 'warm', delta: current - high, intensity: toIntensity(current - upper) };
  return { kind: 'ok', delta: 0, intensity: 0 };
}

function mix(c1: string, c2: string, factor: number): string {
  const a = parseInt(c1.slice(1), 16);
  const b = parseInt(c2.slice(1), 16);
  const channel = (shift: number) => {
    const from = (a >> shift) & 255;
    const to = (b >> shift) & 255;
    return Math.round(from + (to - from) * factor);
  };
  return `rgb(${channel(16)}, ${channel(8)}, ${channel(0)})`;
}

function sample(stops: Stop[], at: number): string {
  for (let i = 1; i < stops.length; i++) {
    const [p0, c0] = stops[i - 1];
    const [p1, c1] = stops[i];
    if (at <= p1) return mix(c0, c1, (at - p0) / (p1 - p0));
  }
  return stops[stops.length - 1][1];
}

/** Card surface. Continuous, so it never jumps at the edge of the target band. */
export function surfaceColor(relation: TemperatureRelation): string {
  if (relation.kind === 'cold') return sample(COLD_STOPS, relation.intensity);
  if (relation.kind === 'warm') return sample(WARM_STOPS, relation.intensity);
  if (relation.kind === 'ok') return SURFACE_OK;
  return SURFACE_OFF;
}

/** Amazon air quality score: 0..100, higher is better. */
export function airQualityLevel(score: number): Level {
  if (score >= 65) return 'good';
  if (score >= 35) return 'warn';
  return 'bad';
}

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

export function ventilationState(input: VentilationInput): { state: VentilationState; level: Level } {
  const { humidity, flagged, low, high, critical } = input;
  if (flagged.length) {
    return flagged.some((value) => value !== undefined && value >= critical)
      ? { state: 'urgent', level: 'bad' }
      : { state: 'ventilate', level: 'warn' };
  }
  if (humidity > high) return { state: 'humid', level: 'warn' };
  if (humidity < low) return { state: 'dry', level: 'warn' };
  return { state: 'ok', level: 'good' };
}
