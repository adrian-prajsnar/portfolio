import { lastRevision } from './git';

/** Facts about the current build, shown in the document header and the X-ray ledger. */
export const buildInfo = {
  /** YYYY-MM-DD in UTC. */
  date: new Date().toISOString().slice(0, 10),
  revision: lastRevision(),
};
