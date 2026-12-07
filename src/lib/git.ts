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

export interface RevisionEntry {
  /** Drawing-style revision letter: A for the first feature release, then B, C… */
  rev: string;
  hash: string;
  date: string;
  change: string;
}

/**
 * The site's revision table, generated from Git history: every `feat` commit
 * (Conventional Commits) is a revision, lettered from the oldest. Newest first.
 * Returns an empty list outside a Git repository.
 */
export function revisionHistory(): RevisionEntry[] {
  let output = '';
  try {
    output = execFileSync('git', ['log', '--reverse', '--format=%h%x09%cs%x09%s'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch {
    // Same condition lastRevision() already warns about; the table is simply left out.
    return [];
  }

  const letter = (i: number): string => (i < 26 ? String.fromCharCode(65 + i) : letter(Math.floor(i / 26) - 1) + letter(i % 26));
  return output
    .split('\n')
    .map((line) => line.split('\t'))
    .filter(([, , subject]) => subject && /^feat(\([^)]*\))?!?:/.test(subject))
    .map(([hash, date, subject], i) => {
      const change = subject.replace(/^feat(\([^)]*\))?!?:\s*/, '').replace(/\s*\[[^\]]+\]$/, '');
      return { rev: letter(i), hash, date, change: change.charAt(0).toUpperCase() + change.slice(1) };
    })
    .reverse();
}
