/**
 * Site-relative links. The site is served from a sub-path on GitHub Pages
 * (`base` in astro.config.mjs), so every internal link goes through here
 * instead of starting with a bare "/".
 */
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** `path` is root-relative ("/cv/", "/#index"); returns it under the configured base. */
export function href(path: string): string {
  if (!path.startsWith('/')) throw new Error(`href() expects a root-relative path, got "${path}"`);
  return `${base}${path}`;
}

/** The current page's path with the base removed, e.g. "/projects/weighway/". */
export function pagePath(pathname: string): string {
  return base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
}
