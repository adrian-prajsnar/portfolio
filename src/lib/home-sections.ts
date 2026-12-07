/**
 * The sections of the home page, in order. The header nav, both contents
 * lists and each section's § number and heading are derived from this list,
 * so reordering or renaming a section here updates all of them.
 */
const sections = [
  { id: 'index', title: 'Index of work', navLabel: 'Index' },
  { id: 'profile', title: 'Profile' },
  { id: 'background', title: 'Background' },
  { id: 'toolbox', title: 'Toolbox' },
  { id: 'method', title: 'Method' },
  { id: 'contact', title: 'Contact' },
] as const;

export type HomeSectionId = (typeof sections)[number]['id'];

export interface HomeSection {
  id: HomeSectionId;
  /** § number, from 1. */
  number: number;
  title: string;
  /** Shorter label for the site header. */
  navLabel: string;
}

export const homeSections: HomeSection[] = sections.map((section, i) => ({
  id: section.id,
  number: i + 1,
  title: section.title,
  navLabel: 'navLabel' in section ? section.navLabel : section.title,
}));

/** id, number and title for a <DocSection>. */
export function homeSection(id: HomeSectionId): Pick<HomeSection, 'id' | 'number' | 'title'> {
  const { number, title } = homeSections.find((section) => section.id === id)!;
  return { id, number, title };
}
