import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import type { APIRoute, GetStaticPaths } from 'astro';
import satori from 'satori';
import { site } from '../../config/site';
import { authorInitials } from '../../lib/author';
import { buildInfo } from '../../lib/build';
import { getProjects } from '../../lib/projects';

/**
 * Link-preview cards (1200 × 630), drawn as a blueprint sheet at build time:
 * /og/index.png, /og/cv.png and /og/projects/<slug>.png. BaseLayout points
 * og:image at the card for the current page. Nothing here ships to visitors
 * except the finished PNG.
 */

interface Card {
  eyebrow: string;
  title: string;
  subtitle: string;
  sheet: string;
}

export const getStaticPaths = (async () => {
  const projects = await getProjects();
  const cards: { params: { path: string }; props: Card }[] = [
    {
      params: { path: 'index' },
      props: { eyebrow: 'Portfolio', title: site.name, subtitle: site.abstract, sheet: '00' },
    },
    {
      params: { path: 'cv' },
      props: { eyebrow: 'Curriculum vitae', title: site.name, subtitle: `${site.role} · ${site.location}`, sheet: 'CV' },
    },
    ...projects.map((project, i) => ({
      params: { path: `projects/${project.id}` },
      props: {
        eyebrow: `Case study · ${project.data.context} · ${project.data.year}`,
        title: project.data.title,
        subtitle: project.data.summary,
        sheet: String(i + 1).padStart(2, '0'),
      },
    })),
  ];
  return cards;
}) satisfies GetStaticPaths;

// Satori needs TTF/OTF/WOFF (not WOFF2), so the cards use their own copies of IBM Plex (OFL, see LICENSE.txt).
// Resolved from the project root: this module is bundled before it runs, so import.meta.url would point elsewhere.
const font = (file: string) => readFileSync(join(process.cwd(), 'src/assets/og-fonts', file));
const fonts = [
  { name: 'Plex Sans', data: font('IBMPlexSans-Medium.ttf'), weight: 500 as const },
  { name: 'Plex Mono', data: font('IBMPlexMono-Regular.ttf'), weight: 400 as const },
];

const paper = '#f8f6f1';
const ink = '#1f1b17';
const muted = '#6b645c';
const line = 'rgba(31, 27, 23, 0.16)';
const accent = '#d4551f';

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

function card({ eyebrow, title, subtitle, sheet }: Card): Node {
  const revision = buildInfo.revision ? `Rev ${buildInfo.revision.hash}` : `Built ${buildInfo.date}`;
  const cell = (label: string, value: string, grow = false) =>
    h(
      'div',
      { display: 'flex', flexDirection: 'column', padding: '14px 22px', borderLeft: `1.5px solid ${ink}`, flexGrow: grow ? 1 : 0 },
      h('div', { fontFamily: 'Plex Mono', fontSize: 14, letterSpacing: 2, color: muted, textTransform: 'uppercase' }, label),
      h('div', { fontFamily: 'Plex Mono', fontSize: 20, color: ink, marginTop: 4 }, value),
    );

  return h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      padding: 28,
      backgroundColor: paper,
      backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
      backgroundSize: '40px 40px',
    },
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        width: 1144,
        height: 574,
        overflow: 'hidden',
        border: `1.5px solid ${ink}`,
        backgroundColor: paper,
      },
      h(
        'div',
        { display: 'flex', flexGrow: 1, minHeight: 0, padding: '44px 52px 24px', justifyContent: 'space-between' },
        h(
          'div',
          { display: 'flex', flexDirection: 'column', maxWidth: 820 },
          h('div', { fontFamily: 'Plex Mono', fontSize: 20, letterSpacing: 3, color: accent, textTransform: 'uppercase' }, clip(eyebrow, 60)),
          h('div', { fontFamily: 'Plex Sans', fontSize: title.length > 22 ? 72 : 96, letterSpacing: -3, lineHeight: 1, color: ink, marginTop: 24 }, title),
          h('div', { fontFamily: 'Plex Sans', fontSize: 28, lineHeight: 1.4, color: muted, marginTop: 28 }, clip(subtitle, 150)),
        ),
        // The author's balloon, as on the contents rail (AuthorMark.astro).
        h(
          'div',
          {
            display: 'flex',
            flexShrink: 0,
            alignItems: 'center',
            justifyContent: 'center',
            width: 132,
            height: 132,
            marginTop: 8,
            border: `3px solid ${accent}`,
            borderRadius: 66,
            fontFamily: 'Plex Mono',
            fontSize: 44,
            letterSpacing: 2,
            color: accent,
          },
          authorInitials,
        ),
      ),
      h(
        'div',
        { display: 'flex', flexShrink: 0, borderTop: `1.5px solid ${ink}` },
        h(
          'div',
          { display: 'flex', flexDirection: 'column', padding: '14px 22px', flexGrow: 1 },
          h('div', { fontFamily: 'Plex Mono', fontSize: 14, letterSpacing: 2, color: muted, textTransform: 'uppercase' }, 'Drawn by'),
          h('div', { fontFamily: 'Plex Mono', fontSize: 20, color: ink, marginTop: 4 }, `${site.name} · ${site.role}`),
        ),
        cell('Sheet', sheet),
        cell('Revision', revision),
      ),
    ),
  );
}

export const GET: APIRoute = async ({ props }) => {
  const svg = await satori(card(props as Card) as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
