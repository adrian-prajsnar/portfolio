/**
 * The drawing set: every page that is a sheet of the site, in order. The
 * link-preview cards (src/pages/og/), each page's og:image (BaseLayout) and
 * the 404 sheet index all read this list, so a page added here gets all three.
 */
import { site } from '../config/site';
import { formatLocation, formatSheetNumber } from './format';
import { getProjects, projectPath } from './projects';

/**
 * Text of a page's 1200 × 630 link-preview card. A type alias, not an
 * interface, because it is passed as route props, and Astro's Props type has
 * an index signature that only type aliases satisfy.
 */
export type PreviewCard = {
  eyebrow: string;
  title: string;
  subtitle: string;
  sheet: string;
};

export interface Sheet {
  /** Root-relative page path, e.g. "/cv/". */
  path: string;
  /** Title in the 404 sheet index. */
  title: string;
  card: PreviewCard;
}

export async function getSheets(): Promise<Sheet[]> {
  const projects = await getProjects();
  return [
    {
      path: '/',
      title: 'Portfolio — document head and index of work',
      card: { eyebrow: 'Portfolio', title: site.name, subtitle: site.abstract, sheet: '00' },
    },
    ...projects.map((project, i) => ({
      path: projectPath(project.id),
      title: project.data.title,
      card: {
        eyebrow: `Case study · ${project.data.context} · ${project.data.year}`,
        title: project.data.title,
        subtitle: project.data.summary,
        sheet: formatSheetNumber(i + 1),
      },
    })),
    {
      path: '/cv/',
      title: 'CV',
      card: { eyebrow: 'Curriculum vitae', title: site.name, subtitle: `${site.role} · ${formatLocation(site.location)}`, sheet: 'CV' },
    },
  ];
}

/** "/" → "index", "/projects/weighway/" → "projects/weighway": the card's route parameter. */
export function previewSlug(path: string): string {
  return path === '/' ? 'index' : path.replace(/^\/+|\/+$/g, '');
}

/** Root-relative path of a page's preview card, e.g. "/og/cv.png". */
export function previewImagePath(path: string): string {
  return `/og/${previewSlug(path)}.png`;
}
