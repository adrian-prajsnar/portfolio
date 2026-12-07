import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../config/site';
import { vcardSlug } from '../lib/identity';
import { href } from '../lib/url';

/** A contact card (vCard 3.0) generated from the site config, e.g. /adrian-prajsnar.vcf. */
export const getStaticPaths: GetStaticPaths = () => [{ params: { vcard: vcardSlug } }];

const escape = (value: string) => value.replace(/[\\,;]/g, (char) => `\\${char}`);

export const GET: APIRoute = ({ site: origin }) => {
  const { city, country } = site.location;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escape(site.familyName)};${escape(site.givenName)};;;`,
    `FN:${escape(site.name)}`,
    `TITLE:${escape(site.role)}`,
    `EMAIL;TYPE=INTERNET:${site.email}`,
    `ADR;TYPE=WORK:;;;${escape(city)};;;${escape(country)}`,
    ...(origin ? [`URL:${new URL(href('/'), origin).href}`] : []),
    ...site.socials.map((link) => `URL;TYPE=${link.label.toUpperCase()}:${link.href}`),
    'END:VCARD',
  ];
  return new Response(lines.join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
};
