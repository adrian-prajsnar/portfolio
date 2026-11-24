/** Animated switch between the index table and map views, loaded on first use. */
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Flip);

const DURATION = 0.9;
const EASE = 'expo.inOut';

export function switchView(index: HTMLElement, view: 'table' | 'map') {
  const list = index.querySelector<HTMLElement>('[data-index-list]');
  const axes = index.querySelector<HTMLElement>('[data-index-axes]');
  const rows = index.querySelectorAll<HTMLElement>('[data-row]');
  if (!list) return;

  const state = Flip.getState(rows);

  // The container takes its new height immediately (within the input window, so
  // it does not count as layout shift) and keeps it while the rows animate:
  // Flip's absolute mode takes the rows out of flow, which would otherwise
  // collapse the list and make the content below jump.
  index.dataset.view = view;
  list.style.height = `${list.offsetHeight}px`;

  Flip.from(state, {
    duration: DURATION,
    ease: EASE,
    stagger: 0.03,
    absolute: true,
    onComplete: () => list.style.removeProperty('height'),
  });
  if (axes && view === 'map') {
    gsap.fromTo(axes, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: DURATION * 0.6, clearProps: 'opacity' });
  }
}
