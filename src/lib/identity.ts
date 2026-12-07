/**
 * Machine-readable copies of the same facts the pages show: schema.org
 * ProfilePage/Person JSON-LD for the home page and a JSON Resume document at
 * /resume.json. Everything is derived from src/config/site.ts and the project
 * collection, so the visible page, the CV and these files cannot disagree.
 */
import type { CollectionEntry } from 'astro:content';
import { site } from '../config/site';

/** ISO 3166-1 alpha-2 codes for the countries `site.location` may name. */
const countryCodes: Record<string, string> = { Poland: 'PL' };

export function location() {
  const [city, country] = site.location.split(',').map((part) => part.trim());
  return { city, country, countryCode: countryCodes[country] ?? country };
}

/**
 * "11/2025 — now" → { start: "2025-11" }; "2021 — 2024" → { start: "2021", end: "2024" }.
 * Throws on anything else, so a typo in site.ts fails the build instead of
 * publishing a wrong date.
 */
export function parsePeriod(period: string): { start: string; end?: string } {
  const toIso = (part: string) => {
    const monthYear = /^(\d{2})\/(\d{4})$/.exec(part);
    if (monthYear) return `${monthYear[2]}-${monthYear[1]}`;
    if (/^\d{4}$/.test(part)) return part;
    throw new Error(`Unrecognised date "${part}" in period "${period}" (expected MM/YYYY or YYYY)`);
  };
  const [from, to] = period.split('—').map((part) => part.trim());
  if (!from || !to) throw new Error(`Unrecognised period "${period}" (expected "<start> — <end|now>")`);
  return to === 'now' ? { start: toIso(from) } : { start: toIso(from), end: toIso(to) };
}

/** "Polish, English (B2)" → [{ language: "Polish" }, { language: "English", fluency: "B2" }]. */
export function languages() {
  const value = site.profile.facts.find((fact) => fact.label === 'Languages')?.value ?? '';
  return value
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = /^(.*?)\s*\((.+)\)$/.exec(part);
      return match ? { language: match[1], fluency: match[2] } : { language: part };
    });
}

/** "Bachelor’s degree, Social Economy" → study type and area. */
function qualification(text: string) {
  const [studyType, ...area] = text.split(',').map((part) => part.trim());
  return area.length > 0 ? { studyType, area: area.join(', ') } : { studyType: text, area: text };
}

const profileNetwork = (url: string) => {
  const { pathname } = new URL(url);
  return { url, username: pathname.split('/').filter(Boolean).at(-1) ?? '' };
};

/** schema.org ProfilePage with the author as its main entity. `home` is the absolute home-page URL. */
export function profilePageJsonLd(home: string, dateModified: string) {
  const { city, countryCode } = location();
  const current = site.experience.find((job) => parsePeriod(job.period).end === undefined);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: home,
    dateModified,
    mainEntity: {
      '@type': 'Person',
      '@id': `${home}#person`,
      name: site.name,
      jobTitle: site.role,
      description: site.description,
      url: home,
      email: `mailto:${site.email}`,
      address: { '@type': 'PostalAddress', addressLocality: city, addressCountry: countryCode },
      ...(current && { worksFor: { '@type': 'Organization', name: current.company } }),
      alumniOf: site.education.map((item) => ({ '@type': 'EducationalOrganization', name: item.school })),
      knowsAbout: site.primaryStack,
      knowsLanguage: languages().map((item) => item.language),
      sameAs: site.socials.map((link) => link.href),
    },
  };
}

/** A JSON Resume (https://jsonresume.org/schema) document. */
export function jsonResume(home: string, projects: CollectionEntry<'projects'>[], lastModified: string) {
  const { city, countryCode } = location();
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: site.name,
      label: site.role,
      email: site.email,
      url: home,
      summary: site.abstract,
      location: { city, countryCode },
      profiles: site.socials.map((link) => {
        const { url, username } = profileNetwork(link.href);
        return { network: link.label, username, url };
      }),
    },
    work: site.experience.map((job) => {
      const { start, end } = parsePeriod(job.period);
      return { name: job.company, position: job.role, startDate: start, ...(end && { endDate: end }), summary: job.summary };
    }),
    education: site.education.map((item) => {
      const { start, end } = parsePeriod(item.period);
      return { institution: item.school, ...qualification(item.qualification), startDate: start, ...(end && { endDate: end }) };
    }),
    skills: site.toolbox.map((group) => ({ name: group.group, keywords: group.items })),
    languages: languages(),
    projects: projects.map((project) => ({
      name: project.data.title,
      description: project.data.summary,
      highlights: [project.data.outcome],
      keywords: project.data.stack,
      roles: [project.data.role],
      entity: project.data.context,
      startDate: String(project.data.year),
      url: project.data.links.live ?? new URL(`projects/${project.id}/`, home).href,
    })),
    meta: { canonical: new URL('resume.json', home).href, lastModified },
  };
}
