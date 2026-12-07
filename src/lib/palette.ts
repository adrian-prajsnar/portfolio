/**
 * The site's colours as sRGB hex, for the places that cannot read the CSS
 * custom properties in src/styles/global.css: <meta name="theme-color">, the
 * link-preview cards (Satori renders them without the stylesheet) and the
 * console note. Each value is the OKLCH token named beside it, converted to
 * sRGB; change both together.
 */
export const palette = {
  /** --bg, light theme: oklch(0.975 0.006 85). */
  paper: '#f9f6f2',
  /** --fg, light theme: oklch(0.21 0.012 60). */
  ink: '#1d1713',
  /** --muted, light theme: oklch(0.47 0.012 60). */
  muted: '#605954',
  /** --accent, light theme: oklch(0.6 0.2 38). */
  accent: '#dd4300',
  /** --bg, dark theme: oklch(0.17 0.006 60). */
  darkPaper: '#110f0d',
} as const;

/** "#1d1713", 0.16 → "rgba(29, 23, 19, 0.16)". */
export function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
