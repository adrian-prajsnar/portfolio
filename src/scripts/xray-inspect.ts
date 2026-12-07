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

  const budgets = JSON.parse(document.querySelector<HTMLElement>('[data-budgets]')?.dataset.budgets ?? '{}') as Record<string, number>;
  const within = (value: number, budget: number) => `${formatBytes(value)} / ${formatBytes(budget)} ${value <= budget ? '✓' : '✗'}`;
  if (budgets.js) setMetric('budget-js', within(weight.js, budgets.js));
  if (budgets.total) setMetric('budget-total', within(weight.total, budgets.total));
}

/** Time the page was shown, if it was prerendered by the Speculation Rules in BaseLayout; 0 otherwise. */
function activationStart() {
  const navigation = performance.getEntriesByType('navigation')[0] as
    | (PerformanceNavigationTiming & { activationStart?: number })
    | undefined;
  return navigation?.activationStart ?? 0;
}

function renderNavigation() {
  setMetric('nav', activationStart() > 0 ? 'prerendered' : 'loaded on visit');
}

/**
 * Structural accessibility checks. Deliberately modest: automated checks find
 * a fraction of real issues, so these are reported as counts, not a verdict.
 */
function renderAccessibility() {
  const landmarks = document.querySelectorAll('header, nav, main, aside, footer, [role="region"][aria-label]');
  setMetric('a11y-landmarks', String(landmarks.length));

  const levels = [...document.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6')].map((heading) => Number(heading.tagName[1]));
  const h1s = levels.filter((level) => level === 1).length;
  const skips = levels.filter((level, i) => i > 0 && level > levels[i - 1] + 1).length;
  setMetric('a11y-headings', `${h1s} h1 · ${skips === 0 ? 'no skips' : `${skips} skip${skips === 1 ? '' : 's'}`}`);

  const focusable = document.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
  );
  setMetric('a11y-focusable', String(focusable.length));
  setMetric('a11y-alt', String(document.querySelectorAll('img:not([alt])').length));
  setMetric('a11y-motion', matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced, honoured' : 'full');
}

/**
 * Drafting crosshair: hairlines across the viewport with a coordinate readout
 * snapped to the 8px grid. X-ray only, mouse only; the native cursor stays.
 */
let crosshairStarted = false;
function startCrosshair() {
  if (crosshairStarted) return;
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  crosshairStarted = true;

  const layer = document.createElement('div');
  layer.className = 'xray-only xray-crosshair';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = '<span class="xh-x"></span><span class="xh-y"></span><span class="xh-read"></span>';
  document.body.append(layer);
  const [lineX, lineY, readout] = [...layer.children] as HTMLElement[];
  const snap = (value: number) => String(Math.round(value / 8) * 8).padStart(4, '0');

  let frame = 0;
  let x = 0;
  let y = 0;
  addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        lineX.style.transform = `translateY(${y}px)`;
        lineY.style.transform = `translateX(${x}px)`;
        readout.style.transform = `translate(${x + 12}px, ${y + 12}px)`;
        readout.textContent = `X ${snap(x + scrollX)} · Y ${snap(y + scrollY)}`;
        layer.dataset.live = '';
      });
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => delete layer.dataset.live);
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
      // A prerendered page paints before it is shown; count from activation.
      if (last) largestPaint = Math.max(0, last.startTime - activationStart());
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
  renderNavigation();
  renderAccessibility();
  startCrosshair();
}
