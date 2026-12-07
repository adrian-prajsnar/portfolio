// The initial theme is applied by an inline script in BaseLayout before paint;
// this only handles the toggle button.

// A module, so its top-level names stay its own (xray.ts declares the same ones).
export {};

const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setTheme(next: 'light' | 'dark') {
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); the choice then lasts for this page only.
  }
}

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    // A typed view transition gets a short crossfade of its own (global.css),
    // separate from the X-ray shutter. Older engines without types just swap.
    if (!document.startViewTransition || reducedMotion.matches) {
      setTheme(next);
      return;
    }
    try {
      document.startViewTransition({ update: () => setTheme(next), types: ['theme'] });
    } catch {
      setTheme(next);
    }
  });
}
