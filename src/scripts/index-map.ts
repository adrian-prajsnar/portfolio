/**
 * Animated switch between the index table and map views, loaded on first use.
 *
 * A position-only FLIP: each row takes its final size at once and slides from
 * where it was to where it now is. Animating size as well made table text
 * reflow at every frame, and GSAP's Flip plugin folded CSS offsets into its own
 * transforms mid-flight, so rows flew outside the layout. The list clips its
 * rows and eases its height while they move, so nothing leaves the section.
 */
import gsap from 'gsap';

const DURATION = 0.8;
const EASE = 'expo.inOut';
const STAGGER = 0.03;

export function switchView(index: HTMLElement, view: 'table' | 'map') {
  const list = index.querySelector<HTMLElement>('[data-index-list]');
  const axes = index.querySelector<HTMLElement>('[data-index-axes]');
  const rows = [...index.querySelectorAll<HTMLElement>('[data-row]')];
  if (!list) return;

  const fromHeight = list.offsetHeight;
  const first = rows.map((row) => row.getBoundingClientRect());

  index.dataset.view = view;
  // Map pills are placed from their own width (ProjectIndex.astro): swap the
  // build-time estimate for the measured width so the latest pills end exactly
  // at the right edge.
  if (view === 'map') {
    for (const row of rows) row.style.setProperty('--w', `${row.offsetWidth}px`);
  }

  const toHeight = list.offsetHeight;
  const last = rows.map((row) => row.getBoundingClientRect());

  list.style.overflow = 'clip';
  gsap.fromTo(
    list,
    { height: fromHeight },
    {
      height: toHeight,
      duration: DURATION,
      ease: EASE,
      clearProps: 'height',
      onComplete: () => list.style.removeProperty('overflow'),
    },
  );

  rows.forEach((row, i) => {
    gsap.fromTo(
      row,
      { x: first[i].left - last[i].left, y: first[i].top - last[i].top },
      { x: 0, y: 0, duration: DURATION, ease: EASE, delay: i * STAGGER, clearProps: 'transform,translate,rotate,scale' },
    );
  });

  if (view === 'table') {
    // The table's extra columns arrive once the rows have nearly settled.
    gsap.fromTo(
      index.querySelectorAll('.index-extra, .index-year'),
      { opacity: 0 },
      { opacity: 1, duration: 0.35, delay: DURATION * 0.7, clearProps: 'opacity' },
    );
  } else if (axes) {
    gsap.fromTo(axes, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: DURATION * 0.6, clearProps: 'opacity' });
  }
}
