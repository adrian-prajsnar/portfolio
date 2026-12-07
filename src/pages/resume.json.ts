import type { APIRoute } from 'astro';
import { buildInfo } from '../lib/build';
import { jsonResume } from '../lib/identity';
import { getProjects } from '../lib/projects';
import { href } from '../lib/url';

/** /resume.json: the CV as a JSON Resume document, from the same data as /cv/. */
export const GET: APIRoute = async ({ site: origin }) => {
  if (!origin) throw new Error('resume.json needs `site` in astro.config.mjs for absolute URLs');
  const home = new URL(href('/'), origin).href;
  const resume = jsonResume(home, await getProjects(), buildInfo.date);
  return new Response(JSON.stringify(resume, null, 2) + '\n', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
