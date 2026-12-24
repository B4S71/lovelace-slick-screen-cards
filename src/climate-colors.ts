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

/** Deadband that stands in for the missing range of a single target */
const SINGLE_TARGET_TOLERANCE = 0.3;

const SURFACE_OK = '#2f6f5e';
const SURFACE_OFF = '#465660';
type Stop = [number, string];
const COLD_STOPS: Stop[] = [[0, SURFACE_OK], [0.17, '#80591f'], [1, '#7d2f20']];
const WARM_STOPS: Stop[] = [[0, SURFACE_OK], [0.17, '#285f80'], [1, '#1d3f80']];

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

/** Small glow at the right edge beside the humidity, none while the air is fine */
export const AIR_GLOW: Record<VentilationState, string | undefined> = {
  ok: undefined,
  dry: '#7a6a36',
  humid: '#5a5292',
  ventilate: '#6a4fb0',
  urgent: '#a02c8c',
};

export const GLOW = {
  heating: '#d4571a',
  cooling: '#2283b8',
};

/** Glow behind the air quality label, none while the score is good */
export function airQualityGlow(level: Level): string | undefined {
  if (level === 'warn') return '#7d7a1c';
  if (level === 'bad') return '#8f7400';
  return undefined;
}

export type Activity = 'heating' | 'cooling' | undefined;

/**
 * Lite mode has a single flat surface and no glows, so it shows what the system
 * is doing. Distance to the target stays readable from the dot and its text.
 */
export function liteSurfaceColor(state: unknown, action: unknown): string {
  const mode = String(state ?? '').toLowerCase();
  if (['off', 'unavailable', 'unknown', ''].includes(mode)) return SURFACE_OFF;
  if (String(action ?? '').toLowerCase() === 'off') return SURFACE_OFF;
  const activity = hvacActivity(action);
  if (activity === 'heating') return '#8a4a22';
  if (activity === 'cooling') return '#1f5f8c';
  return SURFACE_OK;
}

export function hvacActivity(action: unknown): Activity {
  const value = String(action ?? '').toLowerCase();
  if (value === 'heating' || value === 'preheating') return 'heating';
  if (value === 'cooling') return 'cooling';
  return undefined;
}
