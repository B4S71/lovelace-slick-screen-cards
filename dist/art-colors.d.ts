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
/**
 * Synchronously returns the cached ArtPalette if already computed, or starts a
 * single background load and invokes `onReady` once available.
 */
export declare function getOrExtractArtPalette(url: string, onReady: () => void): ArtPalette | null;
//# sourceMappingURL=art-colors.d.ts.map