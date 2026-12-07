import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { palette, withAlpha } from './palette';

/** OKLCH → sRGB hex (https://bottosson.github.io/posts/oklab/), clipped to the gamut. */
function oklchToHex(lightness: number, chroma: number, hue: number): string {
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  const channel = (value: number) => {
    const clipped = Math.min(1, Math.max(0, value));
    const encoded = clipped <= 0.0031308 ? 12.92 * clipped : 1.055 * clipped ** (1 / 2.4) - 0.055;
    return Math.round(encoded * 255)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${linear.map(channel).join('')}`;
}

const css = readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8');

/** The OKLCH value of `token` in the first rule that starts with `selector`. */
function token(selector: string, name: string): string {
  const block = css.slice(css.indexOf(`${selector} {`));
  const match = new RegExp(`--${name}:\\s*oklch\\(([\\d.]+) ([\\d.]+) ([\\d.]+)\\)`).exec(block.slice(0, block.indexOf('}')));
  if (!match) throw new Error(`--${name} not found in ${selector}`);
  const [, l, c, h] = match.map(Number);
  return oklchToHex(l, c, h);
}

describe('palette', () => {
  it.each([
    ['paper', ':root', 'bg'],
    ['ink', ':root', 'fg'],
    ['muted', ':root', 'muted'],
    ['accent', ':root', 'accent'],
    ['darkPaper', ':root[data-theme="dark"]', 'bg'],
  ] as const)('%s matches the %s --%s token in global.css', (key, selector, name) => {
    expect(palette[key]).toBe(token(selector, name));
  });
});

describe('withAlpha', () => {
  it('turns a hex colour into rgba()', () => {
    expect(withAlpha('#1d1713', 0.16)).toBe('rgba(29, 23, 19, 0.16)');
  });
});
