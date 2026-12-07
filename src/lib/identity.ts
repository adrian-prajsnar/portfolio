/**
 * Machine-readable copies of the same facts the pages show: schema.org
 * ProfilePage/Person JSON-LD for the home page and a JSON Resume document at
 * /resume.json. Everything is derived from src/config/site.ts and the project
 * collection, so the visible page, the CV and these files cannot disagree.
 */
import type { CollectionEntry } from 'astro:content';
import { site, type Period } from '../config/site';
import { checkPeriod } from './format';
import { projectPath } from './projects';
import { slugify } from './slug';
import { href } from './url';

/** File name of the contact card, without extension: "adrian-prajsnar". */
export const vcardSlug = slugify(site.name);

/** Root-relative path of the contact card (src/pages/[vcard].vcf.ts), for href(). */
export const vcardPath = `/${vcardSlug}.vcf`;

/** JSON Resume dates; an ongoing period has no end date. */
const resumeDates = (period: Period) => {
  const { start, end } = checkPeriod(period);
  return { startDate: start, ...(end && { endDate: end }) };
};

const profileNetwork = (url: string) => {
  const { pathname } = new URL(url);
  return { url, username: pathname.split('/').filter(Boolean).at(-1) ?? '' };
};

/** schema.org ProfilePage with the author as its main entity. `home` is the absolute home-page URL. */
export function profilePageJsonLd(home: string, dateModified: string) {
  const { city, countryCode } = site.location;
  const current = site.experience.find((job) => job.period.end === undefined);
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
      knowsLanguage: site.languages.map((item) => item.language),
      sameAs: site.socials.map((link) => link.href),
    },
  };
}

/** A JSON Resume (https://jsonresume.org/schema) document. */
export function jsonResume(home: string, projects: CollectionEntry<'projects'>[], lastModified: string) {
  const { city, countryCode } = site.location;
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
    work: site.experience.map((job) => ({
      name: job.company,
      position: job.role,
      ...resumeDates(job.period),
      summary: job.summary,
    })),
    education: site.education.map((item) => ({
      institution: item.school,
      studyType: item.studyType,
      ...(item.area && { area: item.area }),
      ...resumeDates(item.period),
    })),
    skills: site.toolbox.map((group) => ({ name: group.group, keywords: group.items })),
    languages: site.languages,
    projects: projects.map((project) => ({
      name: project.data.title,
      description: project.data.summary,
      highlights: [project.data.outcome],
      keywords: project.data.stack,
      roles: [project.data.role],
      entity: project.data.context,
      startDate: String(project.data.year),
      url: project.data.links.live ?? new URL(href(projectPath(project.id)), home).href,
    })),
    meta: { canonical: new URL('resume.json', home).href, lastModified },
  };
}
