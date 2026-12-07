import type { APIRoute } from 'astro';
import { site } from '../../config/site';
import { buildInfo } from '../../lib/build';
import { formatLocation, formatSheetNumber } from '../../lib/format';
import { getProjects, projectPath } from '../../lib/projects';
import { href } from '../../lib/url';

/**
 * The GitHub profile README (github.com/adrian-prajsnar), written from the same
 * data as the site so the two cannot drift. After `pnpm build`, copy
 * dist/github-profile/README.md into the adrian-prajsnar/adrian-prajsnar repo.
 */
export const GET: APIRoute = async ({ site: origin }) => {
  if (!origin) throw new Error('The profile README needs `site` in astro.config.mjs for absolute links');
  const url = (path: string) => new URL(href(path), origin).href;
  const projects = (await getProjects()).slice(0, 3);
  // Table cells: a pipe would end the cell early.
  const cell = (text: string) => text.replaceAll('|', '\\|');

  const lines = [
    `<!-- Generated from ${site.sourceRepo ?? 'the portfolio'} (src/pages/github-profile/README.md.ts). Edit the site data, not this file. -->`,
    '',
    `# ${site.name}`,
    '',
    `**${site.role}** · ${formatLocation(site.location)} · ${site.status.label}`,
    '',
    site.abstract,
    '',
    '| No. | Project | Result |',
    '| :-- | :------ | :----- |',
    ...projects.map(
      (project, i) =>
        `| ${formatSheetNumber(i + 1)} | [${cell(project.data.title)}](${url(projectPath(project.id))}) · ${cell(project.data.context)}, ${project.data.year} | ${cell(project.data.outcome)} |`,
    ),
    '',
    `**Stack:** ${site.primaryStack.join(' · ')}`,
    '',
    [
      `[Portfolio](${url('/')})`,
      `[CV](${url('/cv/')})`,
      `[resume.json](${url('/resume.json')})`,
      ...site.socials.filter((link) => link.label !== 'GitHub').map((link) => `[${link.label}](${link.href})`),
      `[${site.email}](mailto:${site.email})`,
    ].join(' · '),
    '',
    `<sub>Rev ${buildInfo.revision?.hash ?? 'local'} · built ${buildInfo.date} · press X on the site to see how it is built</sub>`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
