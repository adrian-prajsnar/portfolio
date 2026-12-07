# Proof-of-engineering features for a static Astro portfolio (2026)

Scope note: the site already ships X-ray mode (Web Vitals, page-weight ledger, JS budgets, a11y counts, per-component commit hashes), git-generated revision history, ECN-style decision records with AI-assistance disclosure, build-time OG images, a data-generated /cv, and scroll-assembled architecture diagrams. Prior reports (`reports/*.md`) also cover revision blocks and archived builds, change notices, tolerance and budget lines, print-as-drawing-sheet, Speculation Rules, and a11y ledger rows. None of these are re-proposed below.

Repo facts checked locally on 2026-12-07: `package.json` has no test or lint scripts. There is no `.github/workflows` directory, so no CI exists yet. The remote is `github.com/adrian-prajsnar/portfolio`; I did not check whether it is public. Dependencies include Astro 7.4, MDX, Tailwind 4, GSAP, satori, and resvg. There is no React/Svelte/Vue integration.

## 1. Embedded live and runnable artifacts (sandboxes, WASM databases, replays, anonymized replicas)

### Takeaway
A database engine running in the browser over a synthetic dataset is the most credible runnable proof for a backend/data/ML engineer. The options are PGlite (about 5.3 MB gzipped), sql.js (about 0.34 MB), and DuckDB-WASM (about 8 MB). It works on a static host only if it boots on click, so the page-weight ledger stays honest. Terminal recordings with asciinema (about 90 KB) are the cheapest high-signal replay. Sandpack needs React, and the WebContainers API needs a commercial license, so both are poor fits for this site.

### Cited Findings
**Measured sizes.** I fetched these from jsDelivr on 2026-12-07 and compressed them locally with `gzip -9`. Real CDN transfer with brotli will be somewhat smaller. Versions come from `npm view` the same day.
- **PGlite 0.6.2** (`@electric-sql/pglite`): `pglite.wasm` is 9.47 MB raw and 3.38 MB gzipped. `pglite.data` (the filesystem image) is 6.30 MB raw and 1.87 MB gzipped. Core total is about 5.26 MB gzipped, plus JS. — [jsDelivr pglite.wasm](https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.6.2/dist/pglite.wasm), [pglite.data](https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.6.2/dist/pglite.data)
  - The README claims "only 3mb gzipped", which is lower than my measurement. A 2024 Simon Willison link post cited 3.7 MB. Treat the README figure as optimistic or as covering the wasm alone. — [PGlite README](https://github.com/electric-sql/pglite); [Simon Willison, Feb 2024](https://simonwillison.net/2024/Feb/23/pglite/)
  - PGlite can persist to IndexedDB (`idb://...`) or run in memory. It ships as Postgres extensions packaged as separate tarballs (amcheck, bloom, citext, and others). — [PGlite README](https://github.com/electric-sql/pglite); [jsDelivr file listing](https://data.jsdelivr.com/v1/packages/npm/@electric-sql/pglite@0.6.2?structure=flat)
- **DuckDB-WASM 1.33.1-dev57.0:** `duckdb-eh.wasm` is 35.9 MB raw and 8.06 MB gzipped. `duckdb-mvp.wasm` is 41.3 MB raw and 9.18 MB gzipped. — [jsDelivr duckdb-eh.wasm](https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.33.1-dev57.0/dist/duckdb-eh.wasm)
  - The latest npm dist-tag on that date was a `-dev` build. Pin a stable release.
  - `selectBundle` picks the fastest bundle the browser supports.
  - The "coi" bundle needs an extra pthread worker and cross-origin isolation. Multithreading is experimental, and the default is single-threaded. It can be loaded from a CDN with no bundler. — [DuckDB-WASM instantiation docs](https://duckdb.org/docs/current/clients/wasm/instantiation.html); [Deploying DuckDB-WASM](https://duckdb.org/docs/current/clients/wasm/deploying_duckdb_wasm)
- **sql.js 1.17.0:** `sql-wasm.wasm` is 688 KB raw and 336 KB gzipped. That is the lightest real SQL engine by an order of magnitude. — [jsDelivr sql-wasm.wasm](https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/sql-wasm.wasm)
- **Pyodide (npm `pyodide` 314.0.8):** `pyodide.asm.wasm` is 9.60 MB raw and 3.54 MB gzipped. `python_stdlib.zip` is 2.55 MB, and gzip barely shrinks it (2.50 MB). Core is about 6 MB before any package such as numpy or pandas. — [jsDelivr pyodide.asm.wasm](https://cdn.jsdelivr.net/npm/pyodide@314.0.8/pyodide.asm.wasm)
  - A Pyodide roadmap page cites a 6.4 MB first load and 4–5 s initialization. — [Pyodide roadmap](https://pyodide-ryanking13.readthedocs.io/en/latest/project/roadmap.html)
  - The docs recommend loading packages on demand with `loadPackage` or `micropip`, and warn that `fullStdLib: true` adds significantly to the download. — [Pyodide: downloading and deploying](https://pyodide.readthedocs.io/en/stable/usage/downloading-and-deploying.html)
- **asciinema-player 3.19.0:** `asciinema-player.min.js` is 228 KB raw and 86 KB gzipped; the CSS is 4 KB gzipped. — [jsDelivr bundle](https://cdn.jsdelivr.net/npm/asciinema-player@3.19.0/dist/bundle/asciinema-player.min.js)
  - The embed is one call: `AsciinemaPlayer.create('demo.cast', el)`. It plays asciicast `.cast` files (v1, v2, and v3 are documented).
  - Terminal content in the player is copyable text, not video. — [asciinema player docs](https://docs.asciinema.org/manual/player/)
- **rrweb-player 2.4.0:** `umd/rrweb-player.min.js` is 318 KB raw and 101 KB gzipped, plus 2.4 KB of CSS. — [jsDelivr rrweb-player](https://cdn.jsdelivr.net/npm/rrweb-player@2.4.0/umd/rrweb-player.min.js)
  - The player offers pause, fast-forward, and scrubbing. — [rrweb wiki](https://github.com/rrweb-io/rrweb/wiki)
  - Sentry, which forks rrweb, worked hard to cut replay bundle cost: 23–35% (19–29 KB) smaller than the rrweb 2.0 baseline. — [Sentry blog](https://blog.sentry.io/session-replay-sdk-bundle-size-optimizations/)

**Sandboxes and playgrounds.**
- Sandpack (`@codesandbox/sandpack-react` 2.20.0) was last published 2025-04-29 per `npm view`. It is a React component that sends code to an iframe bundler, and it uses CodeMirror. — [npm](https://www.npmjs.com/package/@codesandbox/sandpack-react); [Josh Comeau, next-level playground](https://joshwcomeau.com/react/next-level-playground)
- Josh Comeau's blog is the canonical precedent: Sandpack playgrounds inside MDX, with ESLint warnings, a fullscreen mode, and a Strict Mode toggle. — [Josh Comeau](https://joshwcomeau.com/react/next-level-playground); [How I built my blog v2](https://joshwcomeau.com/blog/how-i-built-my-blog-v2)
- WebContainers API (`@webcontainer/api` 1.6.4): "Licensing is required for production usage of the API in a for-profit setting". Prototyping is free, and pricing is by quote. — [webcontainers.io/enterprise](https://webcontainers.io/enterprise); [StackBlitz FAQ](https://developer.stackblitz.com/guides/user-guide/general-faqs)
  - Whether a personal portfolio counts as "for-profit" is ambiguous; see Gaps.

**Interactive replays.** Asciinema's text-based format lets visitors pause and copy commands, which is a stronger signal than a GIF. — [asciinema docs](https://docs.asciinema.org/manual/player/)

### Inferences
- **Best fit: "Sheet D-x: Live detail" behind a "Boot engine (5.3 MB)" button.** Load PGlite with a dynamic `import()` only on click.
  - Seed it with a synthetic schema shaped like one confidential system: the same table shapes, generic names, and fake rows generated at build time from a seeded RNG.
  - Offer 3–5 canned queries plus a free-form editor, with an `EXPLAIN ANALYZE` view.
  - This proves real data modelling, indexing, and query skill without exposing the client.
  - The X-ray ledger can show "on-demand: 5.3 MB, not loaded". That turns the weight into a stated tolerance instead of a hidden cost, and it fits the existing budget idiom.
- **Lighter option: sql.js (336 KB)** if Postgres-specific features such as JSONB, CTEs on Postgres semantics, or extensions are not part of the story.
- **Use DuckDB-WASM (8 MB+) only for an analytics story** where Parquet or columnar data is central to the claim, such as the ML/data platform work.
- **Asciinema is the cheapest high-signal replay** (about 90 KB, loaded only when visible or on click). Good uses:
  - a CLI or migration run
  - a load test
  - a reproduction of the site's own build, e.g. `pnpm build` printing budgets
  - an anonymized ops runbook
  - Recordings can be scrubbed of secrets before publishing because `.cast` is plain JSON lines.
- **rrweb (about 100 KB) only for a recorded UI walkthrough of a synthetic replica app.** It replays DOM, not pixels, so masking must be done at record time.
  - It is less valuable than asciinema for a backend-leaning engineer.
- **Sandpack would add React** (`@astrojs/react` plus Sandpack): two new dependencies that need owner approval, and they cut against the site's JS-budget identity.
  - Not recommended unless a TypeScript-library demo is central.
- **Skip WebContainers** because of the licensing ambiguity and cross-origin-isolation headers.
- **Never auto-boot any engine.** Use `client:visible`-style lazy loading for the asciinema player only, and click-to-boot for every WASM database.
- **Self-host the WASM files in `public/`** rather than loading them from a CDN, so the page-weight ledger and caching are under the site's control.
- **Effort:** a PGlite or sql.js detail sheet is 1–2 days with no backend; an asciinema embed takes hours.

### Gaps
- **Cross-origin isolation:** I did not verify whether PGlite or sql.js need it. I believe they do not, but the DuckDB coi bundle does, per its docs.
- **COOP/COEP headers:** I did not verify whether the owner's static host can set them. GitHub Pages cannot set custom headers, as far as I know, and I did not re-verify that.
- **Brotli sizes:** I measured gzip only. Brotli transfer sizes were not measured.
- **WebContainers on a personal site:** I found no source saying whether a non-commercial personal portfolio counts as a "for-profit setting".
- **API playgrounds:** I did not research mock-backed in-browser playgrounds (e.g. MSW plus an OpenAPI viewer), and I have no size data for them.

## 2. Verifiability and provenance (signed builds, SLSA, Lighthouse CI, uptime, badges, code-tour links)

### Takeaway
Provenance and monitoring can be done without a backend through GitHub Actions. That requires adding CI, which needs owner approval. GitHub Artifact Attestations are free for public repos, so a "verify this build" block on the site is new territory for portfolios. Lighthouse CI public storage expires after 7 days, so any history graph must be committed to the repo. Engineers respect claims they can check and dismiss decorative badges.

### Cited Findings
- **GitHub Artifact Attestations:**
  - Built on `actions/attest`; `actions/attest-build-provenance` is now a thin wrapper, and new setups should use `actions/attest`.
  - Needs the `attestations: write` and `contents: read` permissions.
  - `subject-path` supports wildcards and multiple paths.
  - Free in public repos on all plans; private repos need Enterprise Cloud. — [actions/attest-build-provenance](https://github.com/actions/attest-build-provenance)
  - Verify with `gh attestation verify PATH -R owner/repo`; offline verification is documented separately. — [GitHub Docs](https://docs.github.com/actions/security-guides/using-artifact-attestations-to-establish-provenance-for-builds)
  - GitHub markets this as a route to SLSA Build Level 3. — [GitHub blog](https://github.blog/enterprise-software/devsecops/enhance-build-security-and-reach-slsa-level-3-with-github-artifact-attestations/)
  - Attestations have been generally available since 2024-06-25. — [GitHub changelog](https://github.blog/changelog/2024-06-25-artifact-attestations-is-generally-available/)
- **Lighthouse CI:**
  - For static sites, set `staticDistDir`. `temporary-public-storage` reports are public and deleted after 7 days. — [web.dev: Lighthouse CI](https://web.dev/articles/lighthouse-ci)
  - `treosh/lighthouse-ci-action` audits every HTML file in `staticDistDir`, and can store results as workflow artifacts or upload them to an LHCI server. — [lighthouse-ci-action](https://github.com/treosh/lighthouse-ci-action)
- **Upptime:**
  - An uptime monitor and status page powered entirely by GitHub Actions, Issues, and Pages.
  - Checks run as often as every 5 minutes, and an issue opens automatically on downtime.
  - The status site is static Svelte, configured in YAML.
  - 16k+ stars, with users including Canonical and WakaTime. — [upptime/upptime](https://github.com/upptime/upptime)
- **Badges:**
  - Maintainers complain that badge walls are clutter. The Checkstyle issue says "too many badges at the beginning of the README makes it very confusing to newcomers". — [checkstyle#14837](https://github-redirect.dependabot.com/checkstyle/checkstyle/issues/14837)
  - Daniel Stenberg raised README clutter on the curl list. — [curl mailing list](https://curl.haxx.se/mail/lib-2022-10/0051.html)
  - A CMU study (Trockman et al., ICSE 2018) of npm badges found many are "reasonably reliable signals" of project qualities. — [CMU paper](https://www.cs.cmu.edu/~ckaestne/pdf/srcicse18.pdf)
  - A study of GitHub personal achievements found them mostly "a lot of talk and a badge". — [arXiv 2303.14702](https://arxiv.org/abs/2303.14702v5)
- **Verifiability as a value:**
  - HN hiring thread: "A verifiable track record that is _very hard_ to fake."
  - Keyword/ATS/LeetCode signals can be "gamed by LLMs". — [Ask HN: What signals do you look for when hiring?](https://hn.nuxt.dev/item/47409463)
- **AI-tailored applications:** Hiring managers in 2025 report AI-tailored applications that claim qualifications the applicant lacks, which makes independent verification more valuable. — [Pragmatic Engineer, State of the tech market 2025: hiring managers](https://newsletter.pragmaticengineer.com/p/state-of-the-tech-market-in-2025-hiring-managers)

### Inferences
- **Impresses engineers:**
  1. **A "Verification" title-block field.** On the colophon or X-ray panel, show the build's commit SHA, the workflow run URL, and a copyable `gh attestation verify site.tar.gz -R owner/portfolio` command next to a downloadable tarball of `dist/` with its SHA-256.
     - The claim is "this exact HTML was built by this commit in CI". Visitors who care can check it; others see a precise, quiet line.
     - I found no portfolio precedent, so this is novel, though precedent was not exhaustively searched.
  2. **A "Source" leader line on each figure or component** to a GitHub permalink at the exact commit (`/blob/<sha>/src/...#L10-L42`).
     - This extends the existing per-component commit hashes into a code tour and needs no new tooling.
  3. **A performance history sheet.** Lighthouse CI runs on each push and appends a JSON row to a committed data file (or a data branch). Astro renders a small static chart at build time.
     - This avoids the 7-day public-storage expiry and complements, rather than duplicates, the live Web Vitals in X-ray mode. Live shows the visitor's session; the history shows the trend across revisions.
  4. **Uptime, only if the owner runs public endpoints worth monitoring**, such as demos or APIs.
     - Monitoring a static CDN page proves little and reads as filler.
- **Reads as badge spam:**
  - shields.io rows
  - "100 Lighthouse" badges without method
  - coverage badges on a site with no tests (this repo currently has no test script)
  - GitHub streak or trophy widgets
  - Keep every verifiable claim in the drawing-set idiom (a stamp, title-block field, or ledger row) with a link to the evidence, never as a coloured pill.
- **Effort and risk:**
  - Attestation workflow: about half a day.
  - Lighthouse CI history: about 1 day.
  - All of these need a new `.github/workflows/` file (a CI change, so ask the owner first), and attestations need a public repo or the free tier.
  - Risk: if the deploy host builds separately from CI, the attested artifact differs from what is served. Either deploy from the CI artifact, or attest only the downloadable tarball and say so.
  - True reproducible builds (bit-identical HTML) are hard with Astro: hashed asset names, satori/resvg output, and timestamps would all need auditing. Claim "attested", not "reproducible", unless it is verified.

### Gaps
- **Sigstore instance and transparency log:** The fetched GitHub Docs page did not state which Sigstore instance or transparency log applies to public repos.
- **SLSA levels:** I did not verify SLSA level semantics from slsa.dev directly.
- **Recruiter reaction:** I found no data on how recruiters, as opposed to engineers, react to provenance claims; this is likely invisible to non-engineers.
- **Repo visibility and deploy host:** Whether the owner's repo is public, and which static host deploys it, are unknown.

## 3. Writing-based proof (design docs, ADRs, postmortems, TILs, benchmarks)

### Takeaway
Hiring evidence consistently rewards demonstrated reasoning and honest outcomes over polish. Regular writing on hard topics is named explicitly as a filter. The site already has decision records, so the gaps are a TIL/log stream, a methodology-first benchmark, and a postmortem in the drawing set's own idiom.

### Cited Findings
- **Simon Willison's TILs:**
  - The bar is "did I just learn something?"; they act as a public notebook. He had 148 TILs across 43 topics by May 2021, published from a GitHub repo. — [One year of TILs](https://simonwillison.net/2021/May/2/one-year-of-tils)
  - His advice on what to write: TILs plus project write-ups. — [What to blog about](https://simonwillison.net/2022/Nov/6/what-to-blog-about/)
  - He signal-boosted Julia Evans starting a TIL section in 2024. — [Simon Willison link, Oct 2024](https://simonwillison.net/2024/Oct/24/julia-evans-til)
  - He endorses "write about what you learn" (Addy Osmani). — [Simon Willison, Aug 2023](https://simonwillison.net/2023/Aug/14/write-about-what-you-learn/)
- **Ask HN hiring thread:**
  - The original poster proposes filters such as "regular writing on hard technical topics" and talks on hard topics.
  - Others push back: a full-time job is enough, and conference-heavy speakers are sometimes poor teammates. — [Ask HN](https://hn.nuxt.dev/item/47409463)
- **What hiring reviewers want:** concrete outcomes and the reasoning behind choices. One engineer's advice: impact "does not need to be huge... It needs to be honest and thoughtful." — Source: secondary roundups only ([Intuit](https://www.intuit.com/blog/global-stories/software-engineer-portfolio/); [H-E-B careers](https://careers.heb.com/blog/the-portfolio-hiring-managers-want-to-see)). These are partly design-focused, so the evidence is weaker.

### Inferences
- **"Field notes" / TIL log.** Short, dated entries in a content collection with tags.
  - Each entry can carry the commit or PR it came from, linking it to the existing revision history.
  - Cheap to maintain; Willison's model shows volume compounds. The risk is staleness: a log with 3 entries from 2026 looks abandoned, so show "last entry" honestly or omit the date list.
- **Benchmark sheet with methodology first:**
  - hardware, versions, dataset generator seed, and the commands
  - the raw CSV committed
  - charts rendered at build time
  - ideally a "rerun it" asciinema recording or a script link
  - Engineers trust benchmarks they can rerun; a PGlite detail sheet (section 1) can double as the reproducible harness for a query-plan benchmark.
- **Postmortem as an "incident report sheet"** in blameless format (timeline, contributing factors, what changed), for one anonymized real incident or the site's own failures (e.g. a perf regression caught by the budget).
  - Signals ops maturity, which matters for a backend/platform engineer.
- **Avoid duplicating the ECN decision records.** Add new genres, not more ADRs.

### Gaps
- I found no rigorous 2025–2026 survey quantifying how much hiring managers weigh written artifacts. The evidence is practitioner opinion.
- The Pragmatic Engineer piece's visible portion does not address writing or portfolios; the rest is paywalled.

## 4. Open-source evidence surfaced well (merged PRs, reviews, GraphQL at build time)

### Takeaway
Merged PRs to repos the owner doesn't control are the open-source signal practitioners value most. Fetch them at build time with GitHub's search API (`is:pr is:merged author:X -user:X`) and render them as an ordinary data table with links. Skip contribution heatmaps. Public activity is a small share of most engineers' work, so it must not be the only proof.

### Cited Findings
- **Fetching merged PRs:**
  - GraphQL `search` accepts web search qualifiers, e.g. `is:merged is:pr is:public archived:false author:NAME -user:NAME` for merged PRs to repos the author does not own. You cannot combine `is:open` and `is:merged`. — [Gist: GitHub GraphQL contribution queries](https://gist.github.com/MichaelCurrin/f8a7a11451ce4ec055d41000c915b595)
  - `contributionsCollection(from:, to:)` with `pullRequestContributionsByRepository(maxRepositories:)` is time-range-bounded. — [Gist](https://gist.github.com/gythialy/8611b34fbe6a10b45658efe703379b6c); [GitHub GraphQL reference: pulls](https://docs.github.com/en/graphql/reference/pulls)
- **Value as a signal:**
  - Merged PRs into serious projects "signal trust and technical fit", and reviews and issue discussions show collaboration. — [Pin.com blog (vendor)](https://www.pin.com/blog/hiring-software-engineers-github/)
  - The HN bar is "open source work with core maintainers". Counterpoint: some candidates with "amazing open source contributions absolutely bomb coding interviews". — [Ask HN](https://hn.nuxt.dev/item/47409463)
- **Public share of activity:** GitHub Octoverse 2025, as reported secondhand, counted about 1.12 B public vs 4.97 B private contributions, roughly 18% public. — [Pin.com blog](https://www.pin.com/blog/hiring-software-engineers-github/); this was not verified against Octoverse directly.
- **Weak statistic:** daily.dev's claim that "87% of hiring managers value open source" has no traceable primary survey. — [daily.dev](https://daily.dev/blog/open-source-contributions-matter-hiring/)

### Inferences
- **Build-time "Outside contributions" schedule.** A table like a drawing's bill of materials:
  - repo (with star count as context)
  - PR title
  - merged date
  - +/- lines
  - a link, and optionally the reviewer handles who approved it
  - Use a token held in CI or a local env var.
- **Cache the response to a committed JSON file.** This keeps builds deterministic and offline-capable, and avoids rate limits and token exposure on the static host.
- **"Reviews given"** can come from `search(type: ISSUE, query: "is:pr reviewed-by:NAME -author:NAME")`. This qualifier exists in GitHub web search, but I did not verify it in GraphQL here.
- **Rarely shown on portfolios:** reviews given are strong evidence of senior judgment.
- **Show only curated entries with a one-line "why it mattered"** (bug class, perf gain) to avoid a long list of typo fixes.
- **If public OSS activity is thin, omit the section entirely.** An empty-looking schedule is worse than none, because the owner's main work is confidential enterprise work.

### Gaps
- The `reviewed-by` qualifier's behaviour in GraphQL search and the pagination limits (a 1,000-result search cap) were not verified in this session.
- I don't know how much public OSS the owner actually has.

## 5. Proving impact of NDA / confidential work

### Takeaway
Keep the problem, the owner's decisions, and honest rounded or indexed outcomes; strip identity. Add a runnable synthetic replica (section 1) and a named reference "available on request". Referrals and vouching remain the highest-trust hiring channel per 2025 hiring managers, so a reference block is proof, not fluff.

### Cited Findings
- **Referrals:** "References are still the best channel to hire from, in terms of quality". Referrals are "generally of much higher quality than inbound applications". — [Pragmatic Engineer, 2025 hiring managers](https://newsletter.pragmaticengineer.com/p/state-of-the-tech-market-in-2025-hiring-managers)
- **Anonymization guidance** (agency/marketing sources, adapted):
  - Identify the client by industry and region, not name. — [Bacancy confidential case study](https://www.bacancytechnology.com/case-study/private-capital-investor-portal-for-a-fund-administrator)
  - Don't strip so much that the reader learns nothing; keep problem, decisions, outcome.
  - Never alter real results; index the data (e.g. baseline = 100) when absolute values are confidential.
  - Name exactly what the metric measures.
  - Check contract terms and ask permission, specifying what will be disclosed. — [Fueler: presenting campaigns without leaking client data](https://fueler.io/blog/performance-marketing-portfolio-client-data)
- **Fallbacks:** Discuss process and collaboration when outcomes can't be shown, and offer details under NDA in interviews. — [Blind thread](https://www.teamblind.com/post/how-do-you-include-projects-in-your-portfolio-while-avoiding-to-put-in-confidential-information-ujkyyyh1)

### Inferences
- **Drawing-set idiom for metrics:** state each impact figure as a dimension with a tolerance and a method note:
  - "p95 latency −40…−55% (measured: 7-day window, prod APM, before/after migration)"
  - "indexed: baseline = 100"
  - This extends the already-planned tolerance lines with a "method" footnote per figure.
- **Synthetic replica pairing:** each confidential case study links to a detail sheet running a scaled-down replica on generated data, e.g. the event-ingest schema plus a few representative queries in PGlite.
  - Label it "REPLICA — synthetic data, generic names".
  - This proves the skill without leaking client work.
  - Do not replicate proprietary algorithms or business rules closely enough that the client recognizes them. A permission check is still advised.
- **Reference block:**
  - Name, role, and relationship of a former lead or client stakeholder, plus "contact on request" or a LinkedIn link, with their consent.
  - A short attributed quote about a specific contribution, not generic praise.
  - Fits the existing transmittal/RFI contact concept.
- **"Sanitization record":** a small note per case study listing what was redacted and why (client name, absolute volumes, UI). It signals professional discretion, which enterprise hiring managers value.
  - That last point is my inference; it is not sourced.

### Gaps
- I found no engineering-specific (as opposed to design or marketing) authoritative guidance on anonymizing case studies.
- Whether to show ranges or point estimates has no evidence base.
- Employer-specific NDA terms obviously govern.

## 6. "Show the process" (git time-lapse, site evolution, decision diffs)

### Takeaway
A rendered evolution of the site from its own git history is cheap and on-theme. The cleanest form for a drawing set is a build-time series of per-revision screenshots or diffs, rather than a Gource video, which is a 2010s cliché and file-centric. Keep it to one sheet and lazy-load the media.

### Cited Findings
- **Gource:**
  - Renders git history as an animated tree.
  - Export via `--output-ppm-stream` piped into ffmpeg.
  - Pace it with `--seconds-per-day`, `--start-date`/`--stop-date`, and `--highlight-dirs`.
  - Long histories make long videos: a CERN ROOT render ran 54+ minutes. — [MetaMask development-visualization doc](https://www.github.com/trigun0x2/metamask-extension/blob/master/docs/development-visualization.md); [Gource README](https://raw.githubusercontent.com/acaudwell/Gource/master/README.md); [CERN forum](https://root-forum.cern.ch/t/root-codebase-history-gource/35629)
- The repo has only 2 commits on `main` (`682bcc7`, `96d27ed`), so a history-driven visual has little material today. — local `git log`, 2026-12-07

### Inferences
- **"Revision strip" sheet:** a CI or local script checks out each tagged revision, builds it, and screenshots the home sheet with Playwright, which is a new dev dependency. It emits a filmstrip of thumbnails with the revision letter, date, and commit message from the existing revision history.
  - This fits the revision-block concept, but it overlaps the shipped "git-generated revision history" and the planned "archived builds". Frame it as an add-on to those, not a new feature.
- **Decision diffs:** for an ECN record, render the before/after code or config diff inline (build-time `git diff <a>..<b> -- path`), with syntax highlighting via Astro's built-in Shiki. This is cheap and needs no new dependency.
  - Only "decision diffs" adds something genuinely new; the rest overlaps existing features.
- **Gource video:** low fit. It is file-tree eye candy with little information, heavy as video, and the repo is too young.
- **Wait for history:** with 2 commits, any process visualization should wait until there are 10+ meaningful revisions, or it will read as thin.

### Gaps
- I found no 2025–2026 examples of portfolios rendering their own visual evolution from git, beyond Gource and generic "archived versions" pages.
- The Playwright screenshot cost per revision was not measured.
