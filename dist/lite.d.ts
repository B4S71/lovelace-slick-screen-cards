/**
 * Lite mode (`lite: true` in the card config) for weak wall panels.
 *
 * Same layout and semantic colours, but nothing that has to be re-rasterised
 * while the card is idle: no endless animations, no masked glow layers, no
 * blur, filters or soft shadows. Measured on an RK3566 panel, the full look
 * costs ~100 ms per frame, the flat one ~20 ms.
 */
export declare const liteStyles: import("lit").CSSResult;
/** Mirror the config flag to an attribute so the stylesheet can react to it. */
export declare function applyLite(host: HTMLElement, config: {
    lite?: boolean;
}): void;
/** Flat stand-in for a glow: blends `color` into the hex `base` colour. */
export declare function blendFlat(base: string, color: string, amount: number): string;
//# sourceMappingURL=lite.d.ts.map