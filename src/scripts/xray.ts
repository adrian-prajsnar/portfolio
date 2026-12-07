/**
 * X-ray mode: redraws the page as its own annotated blueprint.
 *
 * The switch itself is a same-document View Transition. The new snapshot is
 * revealed by a shutter that opens along the page's own layout columns, so the
 * blueprint is drawn in on the grid it then shows. Measurements are loaded on first use from xray-inspect.ts so
 * visitors who never open X-ray never download that code.
 */
// A module, so its top-level names stay its own (theme.ts declares the same ones).
export {};

const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const SHORTCUT_KEY = 'xray-shortcut';

const toggles = document.querySelectorAll<HTMLButtonElement>('[data-xray-toggle]');
const setters = document.querySelectorAll<HTMLButtonElement>('[data-xray-set]');
const announcer = document.querySelector<HTMLElement>('[data-xray-announce]');

function isOn() {
  return root.dataset.xray === 'on';
}

// Kept in memory as well, so the shortcut can still be turned off for this page
// when storage is blocked (WCAG 2.1.4 requires that it can be).
let shortcutPreference: 'on' | 'off' = 'on';
try {
  if (localStorage.getItem(SHORTCUT_KEY) === 'off') shortcutPreference = 'off';
} catch {
  // Storage blocked: start from the default.
}

function shortcutEnabled() {
  return shortcutPreference !== 'off';
}

function syncButtons() {
  for (const button of toggles) button.setAttribute('aria-pressed', String(isOn()));
  for (const button of setters) button.setAttribute('aria-pressed', String((button.dataset.xraySet === 'on') === isOn()));
}

/** Column boundaries of the page grid in viewport pixels, matching XrayLayer and the page container. */
function columnEdges() {
  const md = innerWidth >= 768;
  const count = md ? 12 : 4;
  const gap = md ? 32 : 16;
  const padding = innerWidth >= 640 ? 32 : 16;
  const container = Math.min(innerWidth, 1280);
  const start = (innerWidth - container) / 2 + padding;
  const column = (container - 2 * padding - (count - 1) * gap) / count;
  const edges = [0];
  for (let i = 1; i < count; i++) edges.push(start + i * column + (i - 0.5) * gap);
  edges.push(innerWidth);
  return edges;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Clip-path keyframes for the shutter: each column drops open from the top,
 * one after another, as a single polygon so the browser can interpolate it.
 */
function shutterFrames(columnMs: number, staggerMs: number, reverse: boolean) {
  const edges = columnEdges();
  const count = edges.length - 1;
  const total = columnMs + staggerMs * (count - 1);
  const frames: Keyframe[] = [];
  const steps = Math.max(2, Math.round(total / 16));
  for (let f = 0; f <= steps; f++) {
    const now = (f / steps) * total;
    const points = [`${edges[0]}px 0`];
    for (let i = 0; i < count; i++) {
      const order = reverse ? count - 1 - i : i;
      const progress = easeInOut(Math.min(1, Math.max(0, (now - order * staggerMs) / columnMs)));
      const height = progress * innerHeight;
      points.push(`${edges[i]}px ${height}px`, `${edges[i + 1]}px ${height}px`);
    }
    points.push(`${edges[count]}px 0`);
    frames.push({ clipPath: `polygon(${points.join(', ')})` });
  }
  return { frames, total };
}

async function inspect() {
  const { inspectPage } = await import('./xray-inspect');
  inspectPage();
}

let switches = 0;
/** The transition in flight; a newer toggle skips the one before it. */
let currentTransition: ViewTransition | null = null;

/** `key`: triggered from the keyboard, so the shutter is near-instant. */
function setXray(on: boolean, via: 'pointer' | 'key' = 'pointer') {
  if (on === isOn()) return;

  const apply = () => {
    root.dataset.xray = on ? 'on' : 'off';
    syncButtons();
  };

  if (!document.startViewTransition || reducedMotion.matches) {
    apply();
  } else {
    // The first reveal by pointer is the deliberate one; repeats and key presses get out of the way.
    const [columnMs, staggerMs] = via === 'key' ? [110, 4] : switches === 0 ? [460, 26] : [300, 14];
    switches++;
    root.dataset.xrayTransition = '';
    const transition = document.startViewTransition(apply);
    currentTransition = transition;
    transition.ready.then(
      () => {
        const { frames, total } = shutterFrames(columnMs, staggerMs, !on);
        root.animate(frames, { duration: total, easing: 'linear', pseudoElement: '::view-transition-new(root)' });
      },
      () => {
        // Skipped by a newer toggle before it started: there is nothing to animate.
      },
    );
    transition.finished.finally(() => {
      // A skipped transition settles while the newer one still needs the flag.
      if (currentTransition !== transition) return;
      currentTransition = null;
      delete root.dataset.xrayTransition;
    });
  }

  if (announcer) {
    announcer.textContent = on
      ? 'X-ray mode on. Sections are annotated with how they are built, and a build ledger is open.'
      : 'X-ray mode off.';
  }
  if (on) void inspect();
}

for (const button of toggles) {
  button.addEventListener('click', () => setXray(!isOn()));
}

for (const button of setters) {
  button.addEventListener('click', () => setXray(button.dataset.xraySet === 'on'));
}

document.querySelector('[data-xray-close]')?.addEventListener('click', () => {
  setXray(false);
  toggles[0]?.focus();
});

// Single-key shortcut (WCAG 2.1.4: it can be turned off from the ledger).
const shortcutButton = document.querySelector<HTMLButtonElement>('[data-xray-shortcut]');
const shortcutState = document.querySelector<HTMLElement>('[data-xray-shortcut-state]');

function syncShortcut() {
  const enabled = shortcutEnabled();
  shortcutButton?.setAttribute('aria-pressed', String(enabled));
  if (shortcutState) shortcutState.textContent = enabled ? 'on' : 'off';
}

shortcutButton?.addEventListener('click', () => {
  shortcutPreference = shortcutEnabled() ? 'off' : 'on';
  try {
    localStorage.setItem(SHORTCUT_KEY, shortcutPreference);
  } catch {
    // Storage blocked: the choice lasts for this page only.
  }
  syncShortcut();
});

document.addEventListener('keydown', (event) => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;

  if (event.key === 'Escape' && isOn()) {
    setXray(false, 'key');
  } else if ((event.key === 'x' || event.key === 'X') && shortcutEnabled()) {
    setXray(!isOn(), 'key');
  }
});

syncButtons();
syncShortcut();
if (isOn()) void inspect();
