import { describe, expect, it } from 'vitest';
import { homeSection, homeSections } from './home-sections';

describe('homeSections', () => {
  it('numbers the sections from 1 in order', () => {
    expect(homeSections.map((section) => section.number)).toEqual(homeSections.map((_, i) => i + 1));
  });

  it('has unique ids, since each one is a page anchor', () => {
    const ids = homeSections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('uses the title as the nav label unless a shorter one is given', () => {
    expect(homeSections.find((section) => section.id === 'index')?.navLabel).toBe('Index');
    expect(homeSections.find((section) => section.id === 'profile')?.navLabel).toBe('Profile');
  });
});

describe('homeSection', () => {
  it('returns the DocSection props for an id', () => {
    expect(homeSection('contact')).toEqual({ id: 'contact', number: homeSections.length, title: 'Contact' });
  });
});
