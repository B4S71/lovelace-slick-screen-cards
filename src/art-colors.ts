/**
 * Shared album-art dominant color extraction for Slick Screen Cards.
 *
 * Uses perceptual 24-bin Hue histogram + HSV Chroma weighting (never fooled by
 * dark corner pixels whose HSL saturation blows up) on a tiny 24x24 offscreen
 * canvas. Results are LRU-cached across card instances.
 */

export interface ArtPalette {
  /** Deep card surface background (>= 4.5:1 contrast with white text) */
  surface: string;
  /** Primary vibrant ambient glow color */
  primaryGlow: string;
  /** Secondary ambient glow color (complementary cover accent when present) */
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

function rgbToHsl(r: number, g: number, b: number): [number, number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const chroma = max - min;
  const l = (max + min) / 2;
  if (chroma === 0) return [0, 0, l, 0];
  const s = l > 0.5 ? chroma / (2 - max - min) : chroma / (max + min);
  let h = 0;
  if (max === rn) h = ((gn - bn) / chroma + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / chroma + 2) / 6;
  else h = ((rn - gn) / chroma + 4) / 6;
  return [h * 360, s, l, chroma];
}

function hueDistance(a: number, b: number): number {
  const diff = Math.abs(a - b) % 360;
  return diff > 180 ? 360 - diff : diff;
}

function buildArtPalette(
  r: number,
  g: number,
  b: number,
  secondaryRgb?: [number, number, number]
): ArtPalette {
  const [hRaw, sRaw] = rgbToHsl(r, g, b);
  const h = Math.round(hRaw);
  const isMono = sRaw < 0.1;

  let h2 = (h + 24) % 360;
  let s2Raw = sRaw;
  if (secondaryRgb) {
    const [sh, ss] = rgbToHsl(secondaryRgb[0], secondaryRgb[1], secondaryRgb[2]);
    h2 = Math.round(sh);
    s2Raw = ss;
  }

  const surfS = isMono ? 10 : Math.round(Math.min(52, Math.max(24, sRaw * 100 * 0.72)));
  const glowS = isMono ? 12 : Math.round(Math.min(76, Math.max(38, sRaw * 100 * 0.98)));
  const secS = isMono ? 10 : Math.round(Math.min(68, Math.max(30, s2Raw * 100 * 0.9)));
  const iconS = isMono ? 8 : Math.round(Math.min(80, Math.max(44, sRaw * 100 * 1.05)));
  const pillS = isMono ? 8 : Math.round(Math.min(60, Math.max(28, sRaw * 100 * 0.85)));
  const borderS = isMono ? 12 : Math.round(Math.min(78, Math.max(42, sRaw * 100)));
  const dotS = isMono ? 14 : Math.round(Math.min(86, Math.max(54, sRaw * 100 * 1.08)));

  return {
    surface: `hsl(${h}, ${surfS}%, 21%)`,
    primaryGlow: `hsla(${h}, ${glowS}%, 44%, 0.65)`,
    secondaryGlow: `hsla(${h2}, ${secS}%, 38%, 0.55)`,
    accent: `hsl(${h}, ${dotS}%, 68%)`,
    iconBg: `hsl(${h}, ${iconS}%, 44%)`,
    pillBg: `hsla(${h}, ${pillS}%, 19%, 0.88)`,
    pillBorder: `hsla(${h}, ${borderS}%, 60%, 0.54)`,
    dotColor: `hsl(${h}, ${dotS}%, 72%)`,
  };
}

interface HueBin {
  weight: number;
  count: number;
  r: number;
  g: number;
  b: number;
  hueSum: number;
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

  // 24 perceptual Hue bins (15 deg each). Weight by HSV chroma (max-min), NOT HSL
  // saturation, so dark corners never overpower large colorful regions.
  const BIN_COUNT = 24;
  const bins: HueBin[] = Array.from({ length: BIN_COUNT }, () => ({
    weight: 0,
    count: 0,
    r: 0,
    g: 0,
    b: 0,
    hueSum: 0,
  }));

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

    const [h, , l, chroma] = rgbToHsl(r, g, b);
    // Skip near-black, near-white, and almost-achromatic gray pixels
    if (l < 0.11 || l > 0.88 || chroma < 0.08) continue;

    // Smooth center preference + linear chroma boost (favors true dominant color)
    const lumWeight = 1 - Math.abs(l - 0.48) * 1.1;
    const weight = (0.35 + chroma * 1.9) * Math.max(0.25, lumWeight);
    const idx = Math.floor(((h % 360) / 360) * BIN_COUNT) % BIN_COUNT;
    const bin = bins[idx];
    bin.weight += weight;
    bin.count += 1;
    bin.r += r * weight;
    bin.g += g * weight;
    bin.b += b * weight;
    bin.hueSum += h * weight;
  }

  // Merge adjacent bins slightly (3-bin window) to find the true perceptual peak
  let bestIdx = -1;
  let bestClusterWeight = 0;
  for (let i = 0; i < BIN_COUNT; i++) {
    const prev = bins[(i + BIN_COUNT - 1) % BIN_COUNT];
    const cur = bins[i];
    const next = bins[(i + 1) % BIN_COUNT];
    const clusterWeight = cur.weight + 0.45 * prev.weight + 0.45 * next.weight;
    if (cur.count > 0 && clusterWeight > bestClusterWeight) {
      bestClusterWeight = clusterWeight;
      bestIdx = i;
    }
  }

  if (bestIdx >= 0) {
    const primary = bins[bestIdx];
    const pR = Math.round(primary.r / primary.weight);
    const pG = Math.round(primary.g / primary.weight);
    const pB = Math.round(primary.b / primary.weight);
    const pHue = primary.hueSum / primary.weight;

    // Pick a distinct secondary cover hue (>= 45 deg away) for a subtle secondary glow
    let secBin: HueBin | null = null;
    for (let i = 0; i < BIN_COUNT; i++) {
      const candidate = bins[i];
      if (candidate.count < 4 || candidate.weight <= 0) continue;
      const cHue = candidate.hueSum / candidate.weight;
      if (hueDistance(pHue, cHue) >= 45 && (!secBin || candidate.weight > secBin.weight)) {
        secBin = candidate;
      }
    }

    const secRgb: [number, number, number] | undefined = secBin
      ? [
          Math.round(secBin.r / secBin.weight),
          Math.round(secBin.g / secBin.weight),
          Math.round(secBin.b / secBin.weight),
        ]
      : undefined;

    return buildArtPalette(pR, pG, pB, secRgb);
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
