import { lastRevision } from './git';

/**
 * Set when the site is built by .github/workflows/deploy.yml. That workflow
 * signs a build-provenance attestation for every HTML file it deploys, so a
 * page can tell its reader how to verify the copy they downloaded.
 */
function ciBuild() {
  const { GITHUB_ACTIONS, GITHUB_SHA, GITHUB_RUN_ID, GITHUB_RUN_NUMBER, GITHUB_SERVER_URL, GITHUB_REPOSITORY } = process.env;
  if (GITHUB_ACTIONS !== 'true' || !GITHUB_SHA || !GITHUB_RUN_ID || !GITHUB_SERVER_URL || !GITHUB_REPOSITORY) return null;
  return {
    /** owner/name, as `gh attestation verify -R` expects it. */
    repository: GITHUB_REPOSITORY,
    commit: GITHUB_SHA,
    runNumber: GITHUB_RUN_NUMBER ?? GITHUB_RUN_ID,
    runUrl: `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`,
  };
}

/** Facts about the current build, shown in the document header and the X-ray ledger. */
export const buildInfo = {
  /** YYYY-MM-DD in UTC. */
  date: new Date().toISOString().slice(0, 10),
  revision: lastRevision(),
  /** null for local builds, which are not attested. */
  ci: ciBuild(),
};
