/**
 * Page weight and layout shift, measured in the visitor's browser. Shared by
 * the document head's title block (always on) and the X-ray ledger.
 */

const KB = 1024;

export interface PageWeight {
  html: number;
  css: number;
  js: number;
  fonts: number;
  images: number;
  total: number;
  requests: number;
  /** Files revalidated with a 304: their body size is unknown, so totals read low. */
  revalidated: number;
}

export function formatBytes(bytes: number) {
  return bytes < KB ? `${bytes} B` : `${(bytes / KB).toFixed(1)} kB`;
}

export function measureWeight(): PageWeight {
  const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  // encodedBodySize is the compressed size over the wire, and unlike
  // transferSize it is still reported when the file came from cache.
  const size = (entry: PerformanceResourceTiming) => entry.encodedBodySize || entry.transferSize;

  const weight = { html: 0, css: 0, js: 0, fonts: 0, images: 0, other: 0 };
  for (const entry of resources) {
    const path = new URL(entry.name, location.href).pathname;
    if (/\.css$/.test(path)) weight.css += size(entry);
    else if (/\.m?js$/.test(path)) weight.js += size(entry);
    else if (/\.(woff2?|ttf|otf)$/.test(path)) weight.fonts += size(entry);
    else if (entry.initiatorType === 'img' || /\.(avif|webp|png|jpe?g|gif|svg)$/.test(path)) weight.images += size(entry);
    else weight.other += size(entry);
  }
  weight.html = navigation ? size(navigation) : 0;

  return {
    html: weight.html,
    css: weight.css,
    js: weight.js,
    fonts: weight.fonts,
    images: weight.images,
    total: weight.html + weight.css + weight.js + weight.fonts + weight.images + weight.other,
    requests: resources.length + 1,
    revalidated: resources.filter((entry) => entry.encodedBodySize === 0 && entry.transferSize > 0).length,
  };
}

type ShiftListener = (cls: number | null) => void;
const shiftListeners = new Set<ShiftListener>();
let layoutShift: number | null | undefined;

/**
 * Calls `listener` with the page's cumulative layout shift now and on every
 * change; null means the browser does not report layout shifts.
 */
export function onLayoutShift(listener: ShiftListener) {
  shiftListeners.add(listener);
  if (layoutShift === undefined) {
    if (!(PerformanceObserver.supportedEntryTypes ?? []).includes('layout-shift')) {
      layoutShift = null;
    } else {
      layoutShift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
          if (!entry.hadRecentInput) layoutShift = (layoutShift ?? 0) + entry.value;
        }
        for (const notify of shiftListeners) notify(layoutShift ?? null);
      }).observe({ type: 'layout-shift', buffered: true });
    }
  }
  listener(layoutShift ?? null);
}
