import { getCollection } from 'astro:content';

/** Published projects, newest first, then by `order`. */
export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((a, b) => b.data.year - a.data.year || a.data.order - b.data.order);
}
