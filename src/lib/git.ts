import { execFileSync } from 'node:child_process';

export interface Revision {
  hash: string;
  /** YYYY-MM-DD commit date. */
  date: string;
}

const cache = new Map<string, Revision | null>();
let warned = false;

/**
 * Last commit that touched `path` (relative to the project root), or the
 * repository HEAD when no path is given. Runs at build time only.
 * Returns null when the file has no commits yet or the project is not a Git
 * repository; revision fields are then left out of the page.
 */
export function lastRevision(path?: string): Revision | null {
  const key = path ?? '';
  if (cache.has(key)) return cache.get(key) ?? null;

  let revision: Revision | null = null;
  try {
    const args = ['log', '-1', '--format=%h %cs', ...(path ? ['--', path] : [])];
    const output = execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    if (output) {
      const [hash, date] = output.split(' ');
      revision = { hash, date };
    }
  } catch (error) {
    if (!warned) {
      warned = true;
      const message = error instanceof Error ? error.message.split('\n')[0] : String(error);
      console.warn(`[git] Revision info unavailable, revision fields are left out: ${message}`);
    }
  }

  cache.set(key, revision);
  return revision;
}
