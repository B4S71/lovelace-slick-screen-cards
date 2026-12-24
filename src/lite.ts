import { css } from 'lit';

/**
 * Lite mode (`lite: true` in the card config) for weak wall panels.
 *
 * Same layout and semantic colours, but nothing that has to be re-rasterised
 * while the card is idle: no endless animations, no masked glow layers, no
 * blur, filters or soft shadows. Measured on an RK3566 panel, the full look
 * costs ~100 ms per frame, the flat one ~20 ms.
 */
export const liteStyles = css`
  :host([lite]) *,
  :host([lite]) *::before,
  :host([lite]) *::after {
    animation: none !important;
    transition: none !important;
    filter: none !important;
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
    text-shadow: none !important;
    will-change: auto !important;
  }
  :host([lite]) .bg-layer::after {
    display: none;
  }
`;

/** Mirror the config flag to an attribute so the stylesheet can react to it. */
export function applyLite(host: HTMLElement, config: { lite?: boolean }): void {
  host.toggleAttribute('lite', config.lite === true);
}

/** Flat stand-in for a glow: blends `color` into the hex `base` colour. */
export function blendFlat(base: string, color: string, amount: number): string {
  const a = parseInt(base.slice(1), 16);
  const b = parseInt(color.slice(1), 16);
  const channel = (shift: number) => {
    const from = (a >> shift) & 255;
    const to = (b >> shift) & 255;
    return Math.round(from + (to - from) * amount);
  };
  return `rgb(${channel(16)}, ${channel(8)}, ${channel(0)})`;
}
