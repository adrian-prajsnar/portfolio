/**
 * Measurements for X-ray mode, loaded only when it is first opened:
 * element sizes, type specimens and the build ledger's page-weight and
 * Web Vitals numbers, all read from the visitor's own browser.
 */

import { formatBytes, measureWeight, onLayoutShift } from './page-metrics';

let observersStarted = false;
// null: the browser does not report this metric; undefined: waiting for the first entry.
let largestPaint: number | null | undefined = null;
let layoutShift: number | null = null;

function setMetric(key: string, value: string) {
  const el = document.querySelector<HTMLElement>(`[data-metric="${key}"]`);
  if (el) el.textContent = value;
}

function measureSizes() {
  for (const target of document.querySelectorAll<HTMLElement>('[data-xray-target]')) {
    const size = target.querySelector<HTMLElement>(':scope > .xray-tag [data-xray-size]');
    if (!size) continue;
    const rect = target.getBoundingClientRect();
    size.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
  }
}

function measureType() {
  for (const el of document.querySelectorAll<HTMLElement>('[data-xray-type]')) {
    const style = getComputedStyle(el);
    // Astro's font pipeline registers families under a hashed alias ('IBM Plex Sans-5cd2…').
    const family = style.fontFamily
      .split(',')[0]
      .replaceAll('"', '')
      .trim()
      .replace(/-[0-9a-f]{8,}$/, '');
    const size = Math.round(parseFloat(style.fontSize));
    const lineHeight = style.lineHeight === 'normal' ? 'normal' : `${Math.round(parseFloat(style.lineHeight))}`;
    const tracking =
      style.letterSpacing === 'normal' ? '0' : `${(parseFloat(style.letterSpacing) / parseFloat(style.fontSize)).toFixed(3)}em`;
    el.dataset.spec = `${family} ${style.fontWeight} · ${size}/${lineHeight} · ${tracking}`;
  }
}

function renderWeight() {
  const weight = measureWeight();
  const note = document.querySelector<HTMLElement>('[data-ledger-note]');
  if (note) {
    note.hidden = weight.revalidated === 0;
    note.textContent = `${weight.revalidated} file${weight.revalidated === 1 ? ' was' : 's were'} revalidated from cache, so sizes may read low. Reload without cache for full numbers.`;
  }
  for (const key of ['html', 'css', 'js', 'fonts', 'images', 'total'] as const) setMetric(key, formatBytes(weight[key]));
  setMetric('requests', String(weight.requests));
  setMetric('dom', String(document.getElementsByTagName('*').length));
}

function renderVitals() {
  setMetric(
    'lcp',
    largestPaint === null ? 'n/a in this browser' : largestPaint === undefined ? '…' : `${(largestPaint / 1000).toFixed(2)} s`,
  );
  setMetric('cls', layoutShift === null ? 'n/a in this browser' : layoutShift.toFixed(3));
}

function startObservers() {
  if (observersStarted) return;
  observersStarted = true;
  const supported = PerformanceObserver.supportedEntryTypes ?? [];

  if (supported.includes('largest-contentful-paint')) {
    largestPaint = undefined;
    new PerformanceObserver((list) => {
      const last = list.getEntries().at(-1);
      if (last) largestPaint = last.startTime;
      renderVitals();
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  }

  onLayoutShift((cls) => {
    layoutShift = cls;
    renderVitals();
  });
}

export function inspectPage() {
  startObservers();
  measureSizes();
  measureType();
  renderWeight();
  renderVitals();
}
