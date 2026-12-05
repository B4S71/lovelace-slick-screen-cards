/**
 * Shared album-art dominant color extraction for Slick Screen Cards.
 * Samples artwork once on a 24x24 offscreen canvas and caches the derived
 * palette across card instances (Media Player Card & Notification Badge Card).
 */

export interface ArtPalette {
  /** Deep card surface background (>= 4.5:1 contrast with white text) */
  surface: string;
  /** Primary vibrant radial glow behind artwork */
  primaryGlow: string;
  /** Secondary subtly shifted ambient glow */
  secondaryGlow: string;
  /** Luminous accent for progress bars, active icons, and status dots */
  accent: string;
  /** Medium-vibrant circular icon disc background (badges) */
  iconBg: string;
  /** Rich tinted pill background (badges) */
  pillBg: string;
  /** Matching luminous pill border (badges) */
  pillBorder: string;
  /** Status indicator dot color */
  dotColor: string;
}

const ART_COLOR_CACHE = new Map<string, ArtPalette | null>();
const ART_COLOR_LISTENERS = new Map<string, Set<() => void>>();
const MAX_ART_CACHE_ENTRIES = 24;

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;
  return [h * 360, s, l];
}

function buildArtPalette(r: number, g: number, b: number): ArtPalette {
  const [hRaw, sRaw] = rgbToHsl(r, g, b);
  const h = Math.round(hRaw);
  const h2 = (h + 26) % 360;
  const isMono = sRaw < 0.08;

  const surfS = isMono ? 10 : Math.round(Math.min(48, Math.max(22, sRaw * 100 * 0.65)));
  const glowS = isMono ? 12 : Math.round(Math.min(78, Math.max(42, sRaw * 100 * 1.08)));
  const secS = isMono ? 10 : Math.round(Math.min(62, Math.max(28, sRaw * 100 * 0.85)));
  const iconS = isMono ? 8 : Math.round(Math.min(82, Math.max(46, sRaw * 100 * 1.12)));
  const pillS = isMono ? 8 : Math.round(Math.min(62, Math.max(28, sRaw * 100 * 0.85)));
  const borderS = isMono ? 12 : Math.round(Math.min(80, Math.max(44, sRaw * 100)));
  const dotS = isMono ? 14 : Math.round(Math.min(88, Math.max(58, sRaw * 100 * 1.15)));

  return {
    surface: `hsl(${h}, ${surfS}%, 17%)`,
    primaryGlow: `hsl(${h}, ${glowS}%, 42%)`,
    secondaryGlow: `hsl(${h2}, ${secS}%, 32%)`,
    accent: `hsl(${h}, ${dotS}%, 68%)`,
    iconBg: `hsl(${h}, ${iconS}%, 44%)`,
    pillBg: `hsla(${h}, ${pillS}%, 19%, 0.88)`,
    pillBorder: `hsla(${h}, ${borderS}%, 62%, 0.56)`,
    dotColor: `hsl(${h}, ${dotS}%, 72%)`,
  };
}

function extractColorFromImage(img: HTMLImageElement): ArtPalette | null {
  const size = 24;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;

  // Quantize into 16x16x16 RGB buckets and prefer saturated mid-tone album colors
  const buckets = new Map<number, { count: number; r: number; g: number; b: number; satSum: number }>();
  let fallbackR = 0;
  let fallbackG = 0;
  let fallbackB = 0;
  let fallbackCount = 0;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    fallbackR += r;
    fallbackG += g;
    fallbackB += b;
    fallbackCount += 1;

    const [, s, l] = rgbToHsl(r, g, b);
    if (l < 0.08 || l > 0.92) continue;

    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const cur = buckets.get(key);
    if (cur) {
      cur.count += 1;
      cur.r += r;
      cur.g += g;
      cur.b += b;
      cur.satSum += s;
    } else {
      buckets.set(key, { count: 1, r, g, b, satSum: s });
    }
  }

  let bestScore = -1;
  let bestBucket: { count: number; r: number; g: number; b: number } | null = null;
  for (const bucket of buckets.values()) {
    const avgSat = bucket.satSum / bucket.count;
    const score = bucket.count * (0.35 + avgSat * 2.4);
    if (score > bestScore) {
      bestScore = score;
      bestBucket = bucket;
    }
  }

  if (bestBucket) {
    return buildArtPalette(
      Math.round(bestBucket.r / bestBucket.count),
      Math.round(bestBucket.g / bestBucket.count),
      Math.round(bestBucket.b / bestBucket.count)
    );
  }
  if (fallbackCount > 0) {
    return buildArtPalette(
      Math.round(fallbackR / fallbackCount),
      Math.round(fallbackG / fallbackCount),
      Math.round(fallbackB / fallbackCount)
    );
  }
  return null;
}

/**
 * Synchronously returns the cached ArtPalette if already computed, or starts a
 * single background load and invokes `onReady` once available.
 */
export function getOrExtractArtPalette(url: string, onReady: () => void): ArtPalette | null {
  if (!url) return null;
  if (ART_COLOR_CACHE.has(url)) {
    return ART_COLOR_CACHE.get(url) ?? null;
  }

  const existingListeners = ART_COLOR_LISTENERS.get(url);
  if (existingListeners) {
    existingListeners.add(onReady);
    return null;
  }

  const listeners = new Set<() => void>([onReady]);
  ART_COLOR_LISTENERS.set(url, listeners);

  const img = new Image();
  if (!url.startsWith('/') && !url.startsWith('data:')) {
    img.crossOrigin = 'anonymous';
  }

  const finish = (palette: ArtPalette | null) => {
    const pending = ART_COLOR_LISTENERS.get(url);
    ART_COLOR_LISTENERS.delete(url);
    if (ART_COLOR_CACHE.size >= MAX_ART_CACHE_ENTRIES) {
      const oldestKey = ART_COLOR_CACHE.keys().next().value;
      if (oldestKey !== undefined) ART_COLOR_CACHE.delete(oldestKey);
    }
    ART_COLOR_CACHE.set(url, palette);
    if (palette && pending) {
      pending.forEach((cb) => cb());
    }
  };

  img.onload = () => {
    try {
      finish(extractColorFromImage(img));
    } catch {
      // Cross-origin canvas taint fallback
      finish(null);
    }
  };
  img.onerror = () => finish(null);
  img.src = url;
  return null;
}
