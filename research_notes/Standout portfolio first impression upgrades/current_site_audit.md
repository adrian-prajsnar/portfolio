# Current site audit: first impression, craft and uniqueness (as of 2026-11-23)

Method and evidence base:
- I read the source of every page and component listed in the brief.
- Using headless Edge, I captured fresh screenshots of the built site (`dist/` dated 2026-11-22 12:27, with no `src/` file newer). The captures are in the scratchpad folder `C:\Users\adria\AppData\Local\Temp\claude\1b539dd31070511f\c12717ca-a06b-44e3-ac9e-398cd10150dd\scratchpad\`:
  - `a-home-fold.png`: 1440×900, dark theme
  - `a-mobile-fold.png` (headless window, see caveat) and `a-mobile-trio.png` (390px iframes: home, WeighWay, Hotel Revenue Management)
  - `a-xray-fold.png`: `?xray`
  - `a-case-fold.png`, `a-case-full.png`, `a-case-rms.png`, `a-404.png`
- I also used the earlier captures `c-home.png` (full home, light theme) and `c-map.png` (map view).
- The older `home-desktop.png` and `mobile.png` show **placeholder content** ("Your Name", "Aurora Dashboard"). They predate the real content and should not be used as evidence.
- Code citations are written as `file:line`. "Source" links to local files are relative to the repository root.
- I did not modify any repository file. The preview server I started was stopped.

---

## Is there a single "wow" moment on the default (non-X-ray) page? If not, where should one go?

### Takeaway
No. The default first viewport is calm, well-typeset text with no motion, no image and no visible work. Every memorable mechanic needs a click: the X-ray wipe, the table-to-map Flip and the scroll-assembled diagram. The best place for one is the first viewport itself, by making the existing X-ray and index data visible without a click. Leading candidates are an above-the-fold index strip with live "this page" build numbers, or a short automatic partial blueprint reveal.

### Cited Findings
- **Desktop first viewport (1440×900).** It shows:
  - a 12px mono eyebrow, "PORTFOLIO · REV. UNCOMMITTED"
  - a ~120px name and a muted "Software Engineer"
  - a five-line, 20px "Abstract" paragraph
  - a 12px muted hint, "This page can show how it is built. Open X-ray or press X."
  - in the left column, mono metadata (Status, Location, Primary stack, Revised)

  The first project row is **below the fold**: only the "§1 Index of work" heading and the Table/Map toggle reach the bottom edge, at about y=780–850 of 900px. — [a-home-fold.png; src/pages/index.astro:33-91](src/pages/index.astro)
- **H1 size.** The H1 is `text-[clamp(3rem,8.5vw,7.5rem)]`, the single largest element on the page. — [src/pages/index.astro:54-59](src/pages/index.astro)
- **Mobile first viewport (390px).** It shows the name, role, the Abstract (about 9 lines), the X-ray hint and a Contents list. No project is visible: the index starts roughly one full screen further down. — [a-mobile-trio.png (left frame); src/pages/index.astro:75-89](src/pages/index.astro)
- **Default-page motion is minimal:**
  - smooth scroll — [src/styles/global.css:68-72](src/styles/global.css)
  - hover dimming of the other index rows — [src/components/ProjectIndex.astro:195-197](src/components/ProjectIndex.astro)
  - native cross-document view transitions that morph the index swatch and title into the case study — [src/styles/global.css:103-111](src/styles/global.css); [src/components/ProjectIndex.astro:95-102](src/components/ProjectIndex.astro); [src/pages/projects/[slug].astro:50-56,84](src/pages/projects/[slug].astro)
- **The strongest visual moments are all opt-in:**
  - X-ray: a 950ms circular clip-path wipe from the button, then grid columns drawing in with a stagger — [src/styles/global.css:113-135, 218-235](src/styles/global.css); [src/scripts/xray.ts:37-66](src/scripts/xray.ts)
  - the GSAP Flip table-to-map transition (0.9s, `expo.inOut`, 0.03 stagger) — [src/scripts/index-map.ts:7-30](src/scripts/index-map.ts)
  - the scroll-driven architecture walkthrough, which exists only on WeighWay — [src/components/doc/Walkthrough.astro:105-131](src/components/doc/Walkthrough.astro); [src/content/projects/weighway.mdx:48-79](src/content/projects/weighway.mdx)
- **X-ray on first paint (`?xray`).** The page turns into a blueprint-blue page with:
  - dashed outlines around sections
  - orange component tags (e.g. `<DocumentHead /> 1216 × 681 JS: none uncommitted src/pages/index.astro`)
  - type specimens ("IBM Plex Sans 500 · 120/114 · -0.045em")
  - a Build ledger with live numbers: HTML 10.4 kB, CSS 6.6 kB, JS 3.7 kB, Fonts 83.2 kB, Total 103.8 kB, 8 requests, CLS 0.000, 493 DOM elements

  This is clearly the most distinctive screen on the site, but it is reached only by link or click. — [a-xray-fold.png; src/components/XrayLayer.astro:5-74](src/components/XrayLayer.astro); [src/layouts/BaseLayout.astro:64](src/layouts/BaseLayout.astro)
- **Research context: first impressions form almost instantly.**
  - Visual-appeal judgements made from a 50 ms exposure correlated highly with judgements made at 500 ms — [Lindgaard et al. 2006, Behaviour & IT](https://tandfonline.com/doi/abs/10.1080/01449290500330448); [Nature news coverage](https://www.nature.com/news/2006/060109/full/news060109-13.html)
  - Users are most likely to leave in the first 10 seconds. Pages should "clearly communicate your value proposition within 10 seconds" — [NN/g, How Long Do Users Stay on Web Pages?](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)

### Inferences
- In the first 3 seconds the visitor learns three things: who this is, that the person is a software engineer, and that the site has an "editorial / Swiss document" taste. They do not see any work, any number or any motion. The memorable idea, that the site explains itself, is offered as a 12px muted sentence (index.astro:67-73) rather than shown.
- **"Rev. uncommitted"** sits in the hero eyebrow (index.astro:52) and in every X-ray tag. Because the folder is not a Git repository (`git status` fails; README.md:30 documents this), it reads as an unfinished or broken detail in the most prominent place on the page. This is a first-impression defect, not a style choice.
- **Best place for a wow moment: the hero right column, below the H1.** Two options build on existing code:
  - **(a) A teaser of the ledger.** Show live numbers as part of the document head, e.g. "This page: 104 kB · 8 requests · 0 layout shift · built 2026-11-22 from <hash>", with "Open X-ray" as the explanation. Reuse the measurement code in src/scripts/xray-inspect.ts, which is lazily imported today.
  - **(b) A one-off, short, partial blueprint pass on first visit.** Draw the grid columns and one or two tags for about 1s, then retract. Store a flag in localStorage and honour `prefers-reduced-motion`. This reuses the `grid-draw` keyframes (global.css:218-235).

  Either way, the first 2–3 index rows should be pulled above the fold, for example by shortening the abstract or moving the meta `dl` (index.astro:36-48).
- **A second candidate wow location is the case-study cover.** It is currently an empty tinted gradient (see "templated" section). A diagram or an animated "build ledger of the project" there would make each case study open with something only this site does.

### Gaps
- I could not measure real-user time-to-first-scroll or click-through on the X-ray button: the site has no analytics.
- The "Largest paint" ledger value showed "…" in the headless capture. I did not verify whether LCP reports correctly in a real browser.

---

## Is X-ray mode discoverable enough? Is the map view?

### Takeaway
X-ray is reasonably discoverable for a curious developer: it has a pill button in the sticky header with a `X` key hint, a hero hint line and a footer mention. It is weakly discoverable for a recruiter skimming in under 10 seconds, because the label "X-ray" does not say what you get and the hint is small and muted. The map view is poorly discoverable: it is a 12px "Table | Map" segmented control with no explanation, it is entirely absent on mobile, and the map itself is sparse.

### Cited Findings
- **X-ray entry points:**
  - **Header.** A pill button with a grid icon, the text "X-RAY" and a `<kbd>X</kbd>`. The kbd is hidden below `sm`, and the only explanation is a `title="See how this page is built"` tooltip. — [src/components/Header.astro:45-58](src/components/Header.astro)
  - **Hero hint.** Rendered only when JS is available, in `font-mono text-xs text-muted`, placed after the abstract. — [src/pages/index.astro:67-73](src/pages/index.astro)
  - **Footer colophon.** "Every page can explain how it is built: press X or use the X-ray button." — [src/components/Footer.astro:18-21](src/components/Footer.astro)
  - **Deep link.** `?xray` opens X-ray before paint. — [src/layouts/BaseLayout.astro:64](src/layouts/BaseLayout.astro); [README.md:6](README.md)
- **There is no hint on case-study pages** other than the header button. The `[slug].astro` header has no equivalent of index.astro:67-73. — [src/pages/projects/[slug].astro:41-76](src/pages/projects/[slug].astro)
- **What X-ray shows is rich**: component name, measured size, JS shipped, last commit per file, source path, type specimens, and a live ledger. But with `sourceRepo: null`, source paths are plain text rather than links. — [src/components/XrayTag.astro:21-30](src/components/XrayTag.astro); [src/config/site.ts:37-42](src/config/site.ts)
- **The map toggle is hidden below `md`** (`hidden … md:[.js_&]:flex`), and all map CSS lives inside `@media (min-width: 48rem)`. Mobile visitors never learn the map exists. — [src/components/ProjectIndex.astro:66-73, 235-295](src/components/ProjectIndex.astro)
- **The map view is sparse and has a bug.** In `c-map.png`:
  - 7 pills sit on four domain bands (Personal, Hospitality, Banking, B2B) over only three year ticks (2024–2026)
  - the left ~15% of the plot and most of the vertical space are empty
  - the "Hotel Revenue Management" pill runs past the right edge of the content column (pill ends at about x=1369, column edge at about x=1328)

  Pill widths are estimated from title length (`title.length * 8.6 + 76`) against an assumed 760px plot, so overflow is expected when the real font or column width differs. — [c-map.png; src/components/ProjectIndex.astro:22-45](src/components/ProjectIndex.astro)
- **Map pills show only number, swatch and title.** Problem, outcome, stack and year are hidden in map mode, so the map conveys less information than the table. — [src/components/ProjectIndex.astro:285-288](src/components/ProjectIndex.astro)
- **Domain set.** The map's rows are defined as `['Personal', 'Hospitality', 'Banking', 'B2B']`. — [src/content.config.ts:6](src/content.config.ts)

### Inferences
- **"X-ray" is a metaphor that needs a verb.** A label such as "X-ray: see how it's built", or a first-visit pulse or callout on the button, would raise discovery without clutter.
- **The `?xray` deep link is unused leverage.** Putting `…/?xray` on the CV, LinkedIn or GitHub profile turns the signature feature into the first impression for technical reviewers.
- **The map does not yet earn its toggle.** With 7 projects over 3 years, a timeline-by-domain chart says little that the table does not.
  - Making it informative would justify it: e.g. encode duration (start to end bars instead of points), status, employer bands, or link the pills to commit or release activity.
  - Alternatively, drop the toggle and use the Flip mechanic somewhere more visible.
- **Hiding the map on mobile is defensible for layout reasons**, but it means the second "signature" mechanic is invisible to anyone who first opens the link on a phone, which is common for recruiters clicking from LinkedIn or email. I found no source quantifying that share, so this is an assumption.

### Gaps
- There is no usage data on how many visitors press X or click "Map".
- I did not test the map at intermediate widths (768–1100px), where the 760px width assumption is most likely to break.

---

## Does the page feel like a "design document" consistently, or does it slip into a generic template look?

### Takeaway
The document head, §-numbered sections, contents minimap, TL;DR box, sidenotes and "Fig." captions are consistently design-doc. Several parts revert to the standard developer-portfolio checklist:
- the Profile "fact tiles"
- the Toolbox keyword dump
- the 2×2 "Method" values grid
- the email-as-giant-link contact block
- the theme toggle
- the empty gradient case-study covers

The covers and the Toolbox are the most templated.

### Cited Findings
- **Consistent design-doc elements:**
  - mono uppercase labels with `tracking-[0.14em]` used throughout (e.g. index.astro:40, 51, 63)
  - `§n` section numbering — [src/components/DocSection.astro:19-21](src/components/DocSection.astro)
  - a contents list with a scaled page minimap and "% read" — [src/components/DocNav.astro:14-41](src/components/DocNav.astro)
  - auto-numbered H2s in case studies — [src/styles/global.css:254-273](src/styles/global.css)
  - margin sidenotes — [src/components/doc/Note.astro:13-47](src/components/doc/Note.astro)
  - "Fig. — {title}" captions — [src/components/doc/Walkthrough.astro:98](src/components/doc/Walkthrough.astro)
  - a "Colophon" footer — [src/components/Footer.astro:13-26](src/components/Footer.astro)
- **Generic or templated elements:**
  - **Profile fact tiles.** Three bordered cells: "Commercial experience: Since 2024", "Industries: Hospitality, banking, B2B", "Languages: Polish, English (B2)". This is the visual form of a stats strip, but with no numbers in it. — [src/pages/index.astro:114-123](src/pages/index.astro); [src/config/site.ts:58-62](src/config/site.ts)
  - **Toolbox.** Five groups of dot-separated keywords, 47 items in total, including "HTML", "CSS", "Git" and "Jira". Only the first row is emphasised. — [src/pages/index.astro:173-186](src/pages/index.astro); [src/config/site.ts:105-120](src/config/site.ts)
  - **Method.** A 2×2 grid of numbered principle cards ("Own it end to end", "Ask early", …). — [src/pages/index.astro:188-199](src/pages/index.astro); [src/config/site.ts:122-140](src/config/site.ts)
  - **Contact.** The email in `clamp(1.5rem,4vw,3rem)` with an accent underline, plus GitHub and LinkedIn links. — [src/pages/index.astro:206-229](src/pages/index.astro)
  - **Case-study covers.** No project has a `cover`, so every case study opens with a 21:9 block of `.generated-cover`: a tint gradient with a faint 32px grid and no content. In `a-case-full.png` the green WeighWay block is the largest element above the TL;DR. — [src/pages/projects/[slug].astro:84-99, 141-148](src/pages/projects/[slug].astro); [src/content.config.ts:34-37](src/content.config.ts); `src/assets` does not exist
  - **Theme toggle** as a round icon button in the header. — [src/components/Header.astro:34-44](src/components/Header.astro)
- **The repository's own concept report** calls the earlier site "assembled from today's cliché checklist" and recommends one engineered idea with everything else kept quiet. — [reports/Standout portfolio website concepts.md, headings at lines 5, 21](reports/Standout%20portfolio%20website%20concepts.md)
- **NN/g on portfolio structure.** It recommends 3–5 detailed case studies, each covering seven elements: problem, role, process, whether it solved the problem, challenges or abandoned concepts, effects on users and business, and what you learned. It also warns that showing only final results, without process, is weak. — [NN/g, UX Design Portfolios](https://www.nngroup.com/articles/ux-design-portfolios/)

### Inferences
- **"Quiet" also makes "generic" possible.** The design system (Plex Sans/Mono, warm paper or ink, a single orange accent, uppercase mono micro-labels) is tasteful but common among 2024–2026 engineer portfolios.
  - The *unique* parts (X-ray, ledger, commit revisions, map, walkthrough) are exactly the parts hidden by default.
  - The default page therefore reads as "a well-made minimal portfolio" rather than "the site that is its own blueprint".
- **The Toolbox and Method sections are the most résumé-like.** Converting them into document-native artifacts would keep the concept consistent. Examples:
  - a Toolbox shown as a dependency or usage matrix (tool × project from `stack` in the MDX frontmatter)
  - Method shown as an annotated decision record (ADR) from a real project
- **Placeholder covers are a craft liability.** A large tinted rectangle with no information is the one element on the site that looks like an unfinished template. Better uses of that slot include:
  - a per-project architecture figure, which the Walkthrough component already supports
  - a project "spec sheet"
  - a screenshot with redactions, since confidentiality notes exist on 5 of 7 projects

### Gaps
- I did not compare against a broad sample of current portfolios to quantify how common this aesthetic is. That claim rests on the in-repo concept report and my judgement.

---

## Which content and data elements are present but visually underplayed?

### Takeaway
The site already holds strong proof material:
- real commit hashes and dates per file
- live page-weight and Web Vitals measurements
- build date and generator
- concrete outcomes such as "In production at Poland's largest hotel" and automated iOS/Android releases
- a working architecture diagram system

Almost all of it sits in 12px muted mono, behind X-ray, or on a single project. Project titles in the index, the core content, are about 16px against a 120px name.

### Cited Findings
- **Live measurements** (page weight, requests, LCP, CLS, DOM count) are computed only after X-ray opens; the module is dynamically imported. — [src/scripts/xray.ts:32-35, 65](src/scripts/xray.ts); [src/scripts/xray-inspect.ts (123 lines)](src/scripts/xray-inspect.ts); [src/components/XrayLayer.astro:5-16](src/components/XrayLayer.astro)
- **Per-file last commit** (`git log -1 --format=%h %cs -- <file>`) is computed at build time and shown only in X-ray tags. It currently resolves to null ("uncommitted") because the project is not a Git repo. — [src/lib/git.ts:18-40](src/lib/git.ts); [src/components/XrayTag.astro:21,29](src/components/XrayTag.astro)
- **Build date** appears as "Revised 2026-11-22" in 12px mono in the hero meta and footer. — [src/pages/index.astro:26](src/pages/index.astro); [src/components/Footer.astro:25](src/components/Footer.astro); [src/lib/build.ts:4-8](src/lib/build.ts)
- **Diagrams exist on one of seven published projects.** WeighWay has a 6-node, 4-step Walkthrough. The other case studies use only a "Confidentiality" or "Status" Note, at 154–371 words each, with no figure. — [src/content/projects/weighway.mdx:48-79](src/content/projects/weighway.mdx); `grep` of `src/content/projects/*.mdx`
- **The diagram renders small.** It uses a 400×260 viewBox at 10px mono labels in the right half of a 9-column area. In `a-case-full.png` it occupies roughly 170×70 CSS px of visible nodes during step 2, and inactive steps are set to `opacity: 0.5`, so much of the walkthrough text reads as greyed out. — [src/components/doc/Walkthrough.astro:61, 161-166](src/components/doc/Walkthrough.astro); [src/components/doc/Step.astro:26-32](src/components/doc/Step.astro)
- **Outcomes are qualitative, and one case study has no numbers in its body.** Index outcomes include "Live and selling.", "Features shipped in a customer portal…", and "Delivered the complete frontend… The product later shut down." The Revenue Management case study's "Impact" section contains no numbers. — [src/content/projects/business-data-store.mdx](src/content/projects/business-data-store.mdx); [src/content/projects/leasing-transfer-portal.mdx](src/content/projects/leasing-transfer-portal.mdx); [src/content/projects/ml-analytics-platform.mdx](src/content/projects/ml-analytics-platform.mdx); [src/content/projects/revenue-management-system.mdx:47](src/content/projects/revenue-management-system.mdx)
- **Index typography.** Titles use `font-medium` at base size, while Problem is `text-muted` and stack is `text-xs` mono. — [src/components/ProjectIndex.astro:93-116](src/components/ProjectIndex.astro)
- **Per-project tint** appears only as a 12px swatch in the index and as the placeholder cover. — [src/components/ProjectIndex.astro:95-99](src/components/ProjectIndex.astro)
- **Public links exist only on WeighWay** (live and repo); all others say "Private". — [src/content/projects/weighway.mdx frontmatter](src/content/projects/weighway.mdx); [src/pages/projects/[slug].astro:66-73](src/pages/projects/[slug].astro)
- **No social preview image.** `BaseLayout` emits `og:image` only when an `image` prop is passed, and no page passes one, so shared links fall back to a text-only `summary` card. — [src/layouts/BaseLayout.astro:13-14, 44-45](src/layouts/BaseLayout.astro); `grep image=` in `src/pages` returns nothing
- **No CV link.** `cv: null` hides the "Download CV" button. — [src/config/site.ts:35-36](src/config/site.ts); [src/pages/index.astro:160-170](src/pages/index.astro)

### Inferences
- **The cheapest "proof" upgrade is promoting data the site already measures.** For example:
  - a small always-on "Build" line in the hero meta column (revision hash plus date, page weight)
  - a per-case-study "spec" row (status, year, team size, release count)
- **Diagrams are the most under-exploited asset.** Adding a Walkthrough to Revenue Management, Call Center Reservations and the Risk-Check Connector (the banking connector has a clear flow: applicant → checks → green/yellow/red → routing) would:
  - replace the empty covers
  - give confidential projects a visual
  - make the design-doc concept visible on every page
- **The missing OG image means the very first impression,** a link preview in LinkedIn, Slack or email, carries no visual. An auto-generated blueprint-style OG image per page would extend the concept to that surface.

### Gaps
- I could not confirm which quantitative outcomes the owner is allowed to publish. Confidentiality notes exist on most projects, so the scope for adding numbers is unknown.

---

## Concrete UX and visual weaknesses by area

### Takeaway
The site is technically clean and accessible: skip link, `aria-pressed`, reduced-motion paths, WCAG 2.1.4 shortcut toggle, no-JS fallbacks. Its weaknesses are mostly hierarchy and pacing:
- work is below the fold
- the long home page runs résumé sections at equal weight
- case studies open with an empty block
- the most distinctive features are opt-in

### Cited Findings
- **Hierarchy.**
  - The name (~120px) dominates, and the 5-line abstract is the next loudest block. Projects, the reason a reviewer came, start below the fold on both desktop and mobile — [a-home-fold.png; a-mobile-trio.png]
  - Section H2s are `text-2xl md:text-3xl` with identical treatment for all six sections, so Index of work is no more prominent than Toolbox — [src/components/DocSection.astro:17-24](src/components/DocSection.astro)
- **Density and rhythm.**
  - Every DocSection has `pb-20 md:pb-28` plus `mt-10` before its content, giving the same vertical rhythm for a 7-row project table and a 5-row keyword list — [src/components/DocSection.astro:17-22](src/components/DocSection.astro)
  - The full home page is about 5,750px tall at 1440px wide — [c-home.png]
  - On desktop, the left 3 columns are empty from the end of the meta list until the sticky DocNav appears, leaving a large blank band beside the abstract — [a-home-fold.png; src/pages/index.astro:93-97](src/pages/index.astro)
- **Navigation inconsistency.** The header nav lists Index, Profile, Background, Toolbox and Contact. It omits Method and uses "Contact" where the section is titled "Correspondence". — [src/components/Header.astro:4-10](src/components/Header.astro); [src/pages/index.astro:13-20](src/pages/index.astro)
- **Colour.** One accent (orange `oklch(0.6 0.2 38)` light, `oklch(0.72 0.17 45)` dark). The X-ray palette switches to blueprint blue with an amber accent, the most striking palette on the site and seen only in X-ray. — [src/styles/global.css:7-44](src/styles/global.css)
- **Typographic contrast.** Very strong between the H1 and everything else. Weak among labels, meta, hints and stack lines, which all use the same 12px mono with 0.14em tracking in `text-muted`, so secondary information blurs together. — [src/pages/index.astro:36-73](src/pages/index.astro)
- **Case-study page.**
  - The header meta is good (For / Year / Role / Stack / Links) and the TL;DR box is excellent for skimmers — [src/pages/projects/[slug].astro:57-114](src/pages/projects/[slug].astro)
  - But the first visual after the title is the empty cover — [src/pages/projects/[slug].astro:84-99](src/pages/projects/[slug].astro)
  - The body is set in `color: var(--muted)` at 17px, so long prose is low contrast by design — [src/styles/global.css:240-245](src/styles/global.css)
  - The "Next in index" footer link is large and well done — [src/pages/projects/[slug].astro:126-138](src/pages/projects/[slug].astro)
- **Footer.**
  - The Colophon is on-concept but all 12px muted mono. It repeats the X-ray instruction and has no contact link or back-to-top — [src/components/Footer.astro:7-28](src/components/Footer.astro)
  - The copyright uses `new Date().getFullYear()` at build time, so it is fine for a static build — [src/components/Footer.astro:24](src/components/Footer.astro)
- **404.** Big type, "This page is not in the index.", and a single button back to the index. It is consistent but a missed opportunity: no list of projects, no X-ray tie-in such as "route not in build manifest". — [src/pages/404.astro:1-19](src/pages/404.astro); [a-404.png]
- **Mobile.**
  - In 390px iframes the layout wraps correctly. The header keeps the theme and X-ray buttons. The Contents list is a 2-column grid. The index rows stack problem and outcome with labels — [a-mobile-trio.png; src/components/ProjectIndex.astro:199-233](src/components/ProjectIndex.astro)
  - On mobile the meta block (Status, Location, Stack) moves *below* the abstract and contents (`order-2`), pushing the current employer further down — [src/pages/index.astro:36](src/pages/index.astro)
  - The DocNav minimap is desktop-only (`hidden lg:block`) — [src/pages/index.astro:94](src/pages/index.astro)
  - Caveat: a plain headless window at 390px (`a-mobile-fold.png`) showed text clipped at the right edge. This is consistent with headless Chromium's minimum window width rather than a real overflow, because the iframe capture wrapped correctly. I did not verify on a real device.
- **Motion.** See the first key question: there is nothing on the default page beyond hover dimming and view transitions. — [src/components/ProjectIndex.astro:189-197](src/components/ProjectIndex.astro); [src/styles/global.css:103-111](src/styles/global.css)

### Inferences
- **Reorder the home page for skimmers.** Index above the fold, then a compact Background (employers and dates), with Toolbox and Method collapsed or merged. This would match how reviewers actually scan (next section).
- **Contrast for prose.** Case-study body text in `--muted` makes the design feel refined but slows reading. Using `--fg` for body text and `--muted` for asides would improve legibility.

### Gaps
- I did not run a Lighthouse or axe audit. The accessibility observations come from code review only.

---

## How recruiters and hiring managers review engineering portfolios, and how this site measures up

### Takeaway
Reviewers skim fast, top-left first, and fixate on name, title, employer and dates, then on concrete work and outcomes. Engineering leaders weight side projects, portfolios and public code above credentials.

The site does well on name, role, employer and a TL;DR per project. It does less well on:
- work above the fold
- quantified outcomes
- public code links
- a CV
- the signature feature being opt-in

### Cited Findings
- **Ladders eye-tracking research.** Recruiters spend an average of 7.4 seconds on an initial resume screen (2018), up from about 6 seconds in 2012. Simple layouts with clear section headings, bold titles and bulleted accomplishments performed best, while cluttered, multi-column, long-sentence layouts performed worst. — [HR Dive on Ladders 2018](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/); [Ladders study PDF (BU mirror)](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf)
- **What the 2012 Ladders study tracked.** It followed 30 recruiters over 10 weeks. Attention concentrated on name, current and previous titles and employers, start and end dates, and education. — [Search summary of press coverage of the Ladders study](https://www.marketingprofs.com/charts/2014/25190/eye-tracking-study-how-recruiters-view-resumes); I could not extract the PDF text directly.
- **Caveat on the Ladders figures.** The 2018 report does not state sample size or position types, and Ladders has a commercial interest, so the numbers are indicative only. — [ERE, "Is the 6-second resume scan a myth?"](https://www.ere.net/articles/is-the-6-second-resume-scan-a-myth)
- **F-pattern scanning.** Readers fixate on the first lines and the first words of lines. NN/g advises putting the most important points in the first two paragraphs, making headings clearly more prominent than body text, front-loading headings, and bolding key phrases. — [NN/g, F-Shaped Pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
- **Dwell time.** Leave probability is highest in the first 10 seconds. If users stay about 30 seconds they often stay 2+ minutes. Users read about a quarter of the text. — [NN/g, How Long Do Users Stay on Web Pages?](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)
- **NN/g hiring survey.** A survey of 204 UX hiring managers found they "very rarely" read a portfolio word for word. NN/g recommends scannable portfolios, 3–5 case studies, and process plus outcomes, not just final products. This is UX-specific but the closest rigorous source. — [NN/g, UX Design Portfolios](https://www.nngroup.com/articles/ux-design-portfolios/)
- **CodePath survey of engineering leaders** (222 leaders, Aug–Sep 2025). Top readiness signals outside interviews:
  - side projects or portfolios: 38%
  - internships: 35%
  - public code portfolios such as GitHub: 34%
  - school prestige: 17%

  In the same survey, 56% rated critically evaluating AI output as very or extremely important. — [CodePath, What do tech companies want from new hires](https://www.codepath.org/news/what-do-tech-companies-want-from-new-hires)
- **Profy.dev survey of "60+" hiring managers (2021).** Most look at a portfolio site if provided, but most said not having one would not lower a candidate's chances. The author argues that "A bad design can make you look incompetent" and that GitHub projects matter more. Exact percentages are only in chart images, and secondary summaries quote 93% and 65%, which I could not verify from the original. — [DEV Community / Profy.dev](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)

### Inferences
- **Judged against the 7-second, F-pattern skim:**
  - **Passes:** name, role and current employer are top-left in the hero (index.astro:23-26, 54-60).
  - **Partial:** employers and dates in full are in §3 Background, far down the page (index.astro:130-171).
  - **Fails:** no project, number or outcome is visible before scrolling.
- **Judged against "work over credentials" (CodePath):**
  - Only one project links to code or live builds.
  - `sourceRepo` is null, so the site's own code, arguably the strongest public-code artifact, is not linked from X-ray.
  - Setting `sourceRepo` and initialising Git would convert X-ray from a demo into a code-reading path for engineering managers.
- **Judged against NN/g's case-study elements:** most case studies cover context, problem, what I built and approach. Only leasing-risk-connector has "What I learned", and none discuss abandoned alternatives or trade-offs explicitly (H2 lists from `grep '^## '`). Revenue Management's "Impact" has no figures.
- **The AI section is relevant and well-placed** given CodePath's AI findings, but it is buried as the last paragraph of §5 Method (index.astro:200-203).

### Gaps
- I found no rigorous eye-tracking study specifically of *engineering portfolio websites* as opposed to resumes or UX portfolios. The resume and UX evidence is used as a proxy.
- I found no reliable data on the share of portfolio visits on mobile versus desktop for recruiters.

---

## Quick wins vs bigger bets (each tied to files)

### Takeaway
Most quick wins are configuration or content changes that remove "unfinished" signals and promote existing data. The bigger bets make the signature mechanics visible by default and extend diagrams to every project.

### Cited Findings
These are recommendations derived from the code evidence above. Sources are the files cited.

**Quick wins (hours):**
1. **Initialise Git and commit,** or hide the eyebrow revision when null, so the hero stops showing "Rev. uncommitted". — [src/pages/index.astro:52](src/pages/index.astro); [src/lib/git.ts](src/lib/git.ts); [README.md:30](README.md)
2. **Set `sourceRepo`** so every X-ray tag links to source. — [src/config/site.ts:41](src/config/site.ts); [src/components/XrayTag.astro:22,30](src/components/XrayTag.astro)
3. **Add a CV** (`cv: '/cv.pdf'`) and, ideally, link it in the hero meta, not only in §3. — [src/config/site.ts:36](src/config/site.ts); [src/pages/index.astro:160-170](src/pages/index.astro)
4. **Pull 2–3 index rows above the fold.** Options: shorten the abstract (site.ts:45-46), reduce hero padding `pt-14 pb-16 md:pt-24 md:pb-24` (index.astro:33), or move the X-ray hint into the meta column. — [src/pages/index.astro:33-73](src/pages/index.astro)
5. **Give the X-ray button and hint a verb,** e.g. "X-ray: see how it's built", and add the same hint to case-study headers. — [src/components/Header.astro:45-58](src/components/Header.astro); [src/pages/projects/[slug].astro:41-76](src/pages/projects/[slug].astro)
6. **Fix the map pill overflow** by measuring real widths in the browser or clamping, instead of `estimateWidthPx`. — [src/components/ProjectIndex.astro:25-33](src/components/ProjectIndex.astro)
7. **Align header nav labels with section titles** (add Method; "Contact" vs "Correspondence"). — [src/components/Header.astro:4-10](src/components/Header.astro)
8. **Put body prose in `--fg`.** — [src/styles/global.css:240-245](src/styles/global.css)
9. **Use `?xray` links** on LinkedIn and GitHub profiles. No code change needed. — [src/layouts/BaseLayout.astro:64](src/layouts/BaseLayout.astro)

**Medium (a day or two):**
10. **Per-page OG images** in the blueprint style, passed via the `image` prop. — [src/layouts/BaseLayout.astro:13-14, 44-45](src/layouts/BaseLayout.astro)
11. **Replace `.generated-cover`** with an architecture figure (Walkthrough in static mode) or a project spec sheet. Add Walkthroughs to Revenue Management, Call Center and Risk-Check Connector. — [src/pages/projects/[slug].astro:84-99](src/pages/projects/[slug].astro); [src/components/doc/Walkthrough.astro](src/components/doc/Walkthrough.astro); [src/content/projects/*.mdx](src/content/projects/)
12. **Always-on "build line"** in the hero meta (hash, date, page weight from the ledger), with X-ray as "explain this". — [src/pages/index.astro:22-27](src/pages/index.astro); [src/scripts/xray-inspect.ts](src/scripts/xray-inspect.ts)
13. **Rework Toolbox into a tool × project matrix** derived from MDX `stack` arrays, and Method into one real ADR excerpt. — [src/pages/index.astro:173-204](src/pages/index.astro); [src/config/site.ts:105-141](src/config/site.ts)
14. **404 as a document artifact:** list the index, offer `?xray`, or show "route not in build". — [src/pages/404.astro](src/pages/404.astro)

**Bigger bets (multi-day):**
15. **First-visit blueprint teaser:** a short, reduced-motion-safe partial X-ray pass on load, or a split-screen hero where the right half is permanently in blueprint mode. — [src/scripts/xray.ts](src/scripts/xray.ts); [src/styles/global.css:113-235](src/styles/global.css)
16. **Make the map earn its place:** duration bars, employer bands, status encoding, and a mobile variant (vertical timeline), or retire it and reuse Flip for the index-to-case-study hand-off. — [src/components/ProjectIndex.astro](src/components/ProjectIndex.astro); [src/scripts/index-map.ts](src/scripts/index-map.ts)
17. **Live data where public:** e.g. WeighWay release versions and dates from GitHub releases at build time, shown as a release log in the case study. This requires network access at build and fits the existing `git.ts` build-time pattern. — [src/lib/git.ts](src/lib/git.ts); [src/content/projects/weighway.mdx](src/content/projects/weighway.mdx)
18. **Quantify outcomes** wherever confidentiality allows, in the `outcome` frontmatter that feeds both the index and TL;DR. — [src/content.config.ts:17-18](src/content.config.ts)

### Inferences
- **Highest return for the effort:** items 1, 2, 4, 11 and 12. Together they remove the "unfinished" signals, show work in the first viewport, and surface the site's unique data without making visitors find a button.
- **Item 15 is the only change that creates a true default-page "wow" moment.** It should be kept short (about 1s) and one-time, so it does not get in the way of the 7–10 second skim the research describes.

### Gaps
- I did not estimate build cost precisely or prototype any of these. The effort labels are judgement calls.
- I did not verify whether build-time GitHub API calls are acceptable in the owner's deploy setup.
