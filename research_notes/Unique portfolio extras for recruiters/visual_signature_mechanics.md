# Visual signature mechanics for a drawing-set portfolio (2025–2026)

Scope note: already shipped on the site, so not proposed here: X-ray mode, the grid-plot arrival, Fig. 0 balloons, the revision table, change notices, the transmittal, A4 print, OG images, the 404 superseded sheet, the table↔map Flip, and the scroll-assembled Walkthrough SVGs. Earlier reports in `reports/` already rejected preloaders, cursors, magnetic buttons, split-text, scramble, circle reveal, ⌘K, smooth scroll, blobs, OS portfolios and infinite canvas. They also already proposed scroll-drawn dimension lines, a "pen-plotter diagrams plus anchored balloon callouts" item (#13 in *Put the blueprint in the first frame*) and a `shape()` X-ray shutter. The candidates below extend those or are new.

## Drawing/CAD-native mechanics (exploded views, section cuts, detail callouts, plotter lines, hatching, onion-skin, redline, light table): do real sites do them?

### Takeaway
Exploded views and hatching/plotter rendering have real web precedents, but almost all of them are WebGL product or art pieces. I found no portfolio that treats a *software system* as an exploded axonometric, a section cut or a scaled detail callout. That combination looks unclaimed. Static AI-generated "exploded axonometric" images are now a commodity, so the value lies in making the drawing interactive and built from data, not in the look.

### Cited Findings
- **Exploded view (WebGL).** Codrops "Exploding 3D Objects with Three.js" (an older demo, inspired by the Kubrick Life website) offsets each part along an explosion direction by animation progress (`position + direction * progress`) — [Codrops](https://tympanus.net/codrops/?p=39110).
- Awwwards lists an "Interactive WebGL Exploded View" for iyO (credited to Matteo Donini), built with WebGL, scroll animation and hardware interaction. The award year is not shown — [Awwwards](https://www.awwwards.com/inspiration/interactive-webgl-exploded-view-iyo).
- A Codrops tutorial folds and unfolds a 3D cardboard box on scroll with Three.js and GSAP ScrollTrigger. It is the same "scroll progress → part transforms" mechanism an exploded view uses — [Codrops](https://tympanus.net/codrops/?p=66174).
- A Codrops 2025 cinematic scroll tutorial (Joseph Santamaria, 19 Nov 2025) uses GSAP, WebGL and Three.js — [Codrops Nov 2025](https://tympanus.net/codrops/2025/11/), [GitHub](https://github.com/JosephASG/codrops-cinematic-scroll-animations).
- **Blueprint brand site.** A community write-up describes Heron AI's Awwwards Site of the Day as using an architectural blueprint grid with interactive crosshairs, measurement lines and hover states on its technical drawing. This is a secondary source, not Awwwards itself, and it shows the crosshair/grid idiom is spreading into brand sites — [Contra](https://contra.com/community/A9E33Pxm-awwwards-site-of-the-day-heron).
- **Hatching (WebGPU/TSL).** A Codrops case study explains the ink shader behind the Propagande portfolio: drifting Voronoi shapes, two families of hatching blended with grain, and hatching kept *local* because covering the whole image "flattened" it — [Codrops](https://tympanus.net/codrops/?p=127846).
- Basement's Shader Lab has a browser pen-plotter effect with hatching, cross-hatching and ink simulation — [basement.studio](https://eng.basement.studio/tools/shader-lab/community/effects/plotter).
- "R3F Sketch Material" gives any mesh a ballpoint look in the shader: hatching splits the surface into bands and the pen zig-zags inside each band — [three.js forum](https://discourse.threejs.org/t/r3f-sketch-material-a-hand-drawn-ballpoint-look-for-any-mesh-all-in-the-shader/95455).
- **Hidden-line removal for plots.** One author moved pen-plot line hiding to a WebGL shader and cut it from about 300 s to about 30 ms — [jealousmarkup.xyz](https://www.jealousmarkup.xyz/texts/webgl-line-hiding).
- The classic Chrome Experiment cross-hatching shader is based on Microsoft Research's "Real-Time Hatching" paper — [Experiments with Google](https://experiments.withgoogle.com/cross-hatching-shader).
- p5.plotsvg fills hatched shapes by tracing scanlines in an offscreen buffer, so the result depends on resolution — [unpkg p5.plotsvg](https://unpkg.com/p5.plotsvg@0.1.4/examples/plotSvg_hatched_shapes/README.md).
- **Codrops 2025 demo highlights.** "Hand-drawn Papercraft Portfolio" (Andrew Woan, 29 Dec 2025, Three.js), "MeshLines" (David Ronai, 5 Aug 2025, TSL/WebGPU) and "Paths & Control Points" (Ross Anderson, 27 Oct 2025, GSAP/SVG/scroll). The page has no blueprint, exploded-view, hatching or plotter demo, and no CSS scroll-driven, view-transition or anchor-positioning demo — [Codrops 2025 highlights](https://tympanus.net/codrops/hub/2025-demo-highlights/).
- **Hand-drawn wobble in SVG.** `feTurbulence` plus `feDisplacementMap` on stroked paths is the standard approach. The MDN example pairs the two, and community pens use a low `baseFrequency` (about 0.02) with a displacement `scale` of about 2–3 for a subtle sketch jitter — [MDN feTurbulence](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feTurbulence), [Codrops feTurbulence](https://tympanus.net/codrops/2019/02/19/svg-filter-effects-creating-texture-with-feturbulence/), [Smashing](https://www.smashingmagazine.com/2021/09/deep-dive-wonderful-world-svg-displacement-filtering/).
- **Commoditisation signal.** AI tools now generate static "exploded axonometric" architectural images: Arkia, QwikRender and RenderPro — [arkia.app](https://arkia.app/templates/arch-exploded-axo), [qwikrender](https://qwikrender.com/architectural-exploded-diagram-generator), [renderpro](https://www.renderpro.app/rendu/axonometrie-eclatee?lang=en). An open-source Claude Code/Codex skill ships "54 diagram types" of editorial SVG diagrams ("No Mermaid slop") — [GitHub diagram-design](https://github.com/cathrynlavery/diagram-design).
- Exploded-view drawing is an established technical-illustration convention, with parts separated along assembly axes — [Wikipedia](https://en.wikipedia.org/wiki/Exploded-view_drawing).

### Inferences
Candidate mechanics, adapted to the drawing set. These are my synthesis; the specific combinations have no verified precedent.
1. **Exploded axonometric of a system ("Assy. Dwg. 3, exploded").** Draw each project's architecture as stacked isometric plates: client, edge, API, queue, workers, DB. It is drawn in SVG with an `isometric` transform (`rotate(30deg) skewX(-30deg) scaleY(0.864)`, or precomputed points). Each plate is offset along one shared axis by a custom property `--explode` (0→1), with dashed assembly lines between plates and balloons that point to the parts list. Drive it with CSS `animation-timeline: view()` (now Baseline; see Q2) or an "Explode / Assemble" toggle button. Cost is about 0 kB JS for the scroll version, or about 0.2 kB for the toggle. It differs from the shipped Walkthrough, which assembles a flat 2D diagram step by step: this one is spatial, with depth order and one gesture. With reduced motion, show the exploded state statically. It stays accessible with `<figure>`, `<figcaption>`, a parts list as a real `<table>` and `aria-describedby`.
2. **Section A–A through a case study.** A cutting-plane line (thick chain line with arrowheads and "A" tags) crosses the project's architecture drawing. Dragging or scrolling the plane reveals the "section view" next to it: what one request sees at that depth, such as the headers, the cache key and the row written. Cut surfaces get ISO hatching (45° lines, via an SVG `<pattern>` or CSS `repeating-linear-gradient`), which follows a real convention instead of decoration. Build it with `clip-path: inset()` or `shape()` driven by a custom property or range input. Use a native `<input type="range">` for keyboard and screen readers, and give the section view text content.
3. **Detail callout "DETAIL B, SCALE 4:1".** A circle on the diagram, linked by a leader to a magnified bubble that shows a code excerpt, a config line or a sub-diagram. CSS anchor positioning tethers the bubble (see Q2 for Firefox caveats), and a `popover` plus `<button>` gives keyboard and focus support for free. This extends the earlier report's "anchored balloon callouts" (#13) into a real scaled detail view, not a tooltip.
4. **Tracing-paper overlay between revisions (onion-skin).** On the revision table, a "Overlay Rev B on Rev C" toggle stacks the old and new versions of a diagram (two SVGs or two screenshots) with `mix-blend-mode: multiply` on a translucent "vellum" layer. Added lines appear in one ink and removed lines in another. A slider sets the vellum opacity. This "light-table" effect costs roughly nothing: CSS blend modes plus one range input. I found no portfolio precedent, so the novelty claim is unverified but plausible.
5. **Redline / markup mode.** A reviewer's red pen layer of revision clouds (scalloped SVG paths, generated with `stroke-dasharray` round caps or a precomputed arc path), with "Δ1" triangles tying to the ECN rows that are already shipped. It reads as "this design was reviewed and changed". The risk is clutter, so keep it off by default behind a toggle and show it in print.
6. **Plotter-lined drawings.** Already proposed as #13 in an earlier report, so treat it as an extension only. Hatching for cut faces, and a pen-up/pen-down draw order (one `stroke-dashoffset` animation per path, ordered like a plotter's travel) instead of everything drawing at once. Avoid WebGL hatching shaders: they cost bytes and the effect is now a shader-lab preset.

### Gaps
- I found no portfolio or engineering blog that shows a software architecture as an interactive exploded axonometric, a section cut or a scaled detail callout. That is either a real white space or a gap in my search (one extended search on Awwwards found only product-hardware exploded views).
- I could not confirm the iyO exploded view's award year or which award it won.
- I found no verified web precedent for a "tracing-paper / onion-skin" comparison of revisions, or for a "redline mode", on a portfolio.

## Low-JS platform features in 2026: which give striking results cheaply?

### Takeaway
CSS scroll-driven animations became Baseline with Firefox 159 (27 Oct 2026), so scroll-linked drawing, exploding and section-cut effects can now ship with zero JS in every engine. Firefox anchor positioning is still partial. Cross-document view transitions are still partial in Firefox. Scroll-*triggered* animations (`animation-trigger`) are Chromium-only, starting in Chrome 145.

### Cited Findings
- **Scroll-driven animations.** Firefox 159 enabled them by default, which made them Baseline Newly available. Support: Chrome/Edge 115, Safari 26, Firefox 159 — [web.dev Oct 2026](https://web.dev/blog/web-platform-10-2026). InfoQ dates the release to 27 Oct 2026 and says the feature had been behind `layout.css.scroll-driven-animations.enabled` — [InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations), [Mozilla intent to ship](https://groups.google.com/a/mozilla.org/g/dev-platform/c/uLZPrpA5Ic0). I did not read the official Firefox 159 release notes.
- Search-result summaries say Firefox 150 added `animation-range-*` and Firefox 152 added timeline-range names in `@keyframes` — [MDN Firefox 150](https://developer.mozilla.org/Firefox/Releases/150), [MDN Firefox 152](https://developer.mozilla.org/en-US/Firefox/Releases/152). A summary also says that, per MDN, Firefox needs a non-zero `animation-duration` before a scroll-timeline animation applies. That is a gotcha worth checking; I have not verified it on MDN directly.
- **CSS typed arithmetic** is Baseline Newly available with Firefox 158 (Chrome 140, Safari 26). It lets you divide lengths to get unitless ratios, for example scroll or size ratios inside `calc()` — [web.dev Oct 2026](https://web.dev/blog/web-platform-10-2026).
- **CSS `random()`** shipped in Chrome 156. The other browser versions on its badges are unconfirmed — [web.dev Oct 2026](https://web.dev/blog/web-platform-10-2026). It could jitter hand-lettering or plotter lines without JS, but only in Chromium for now.
- **Scroll-triggered animations.** `timeline-trigger` plus `animation-trigger` give time-based animations that fire when the reader crosses a scroll offset, for example `timeline-trigger: --t view() contain 15% contain 85% / entry 100% exit 0%; animation-trigger: --t play-forwards play-backwards;`. They ship in Chrome 145. Google's own example includes an IntersectionObserver fallback, and the article does not discuss Safari or Firefox — [Chrome for Developers](https://developer.chrome.com/blog/scroll-triggered-animations).
- **Anchor positioning.** Chrome's docs list Chrome/Edge 125 and Firefox 147 — [Chrome docs](https://developer.chrome.com/docs/css-ui/anchor-positioning-api?hl=en). Mozilla's intent to ship (2 Dec 2025) turned it on by default — [Mozilla dev-platform](https://groups.google.com/a/mozilla.org/g/dev-platform/c/B71NFNrZ8Lo). Caniuse marks Firefox 147+ as *partial*, and a commenter notes that features such as `position-try-fallbacks` may still be missing — [caniuse](https://caniuse.com/css-anchor-positioning), [OddBird position-area update](https://www.oddbird.net/2025/10/13/anchor-position-area-update/).
- **View transitions.** Same-document view transitions became Baseline Newly available in Oct 2025 (Firefox 144) — [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available). Firefox 147 added SPA-only view-transition types. Cross-document (`@view-transition`) support in Firefox is still "partial" on caniuse, and two caniuse snapshots disagree on the version ranges — [MDN Firefox 147](https://developer.mozilla.org/en-US/Firefox/Releases/147), [caniuse](https://caniuse.com/cross-document-view-transitions), [Bugzilla](https://bugzilla.mozilla.org/show_bug.cgi?id=2001878).
- **`shape()`** became Baseline on 2026-02-24, per the earlier report in this repo (`reports/Standout portfolio first impression upgrades.md`, item 10). I did not re-verify it in this pass.

### Inferences
- **Cheapest striking wins (0 kB JS):**
  - (a) An exploded axonometric that separates as it scrolls through view (`view()` timeline on `--explode`, registered with `@property` so it interpolates).
  - (b) A section-plane sweep using `clip-path`/`shape()` on a view timeline.
  - (c) Plotter draw order through staggered `stroke-dashoffset` with `animation-range`.
  - (d) Detail callouts with anchor positioning plus `popover`, and a fallback to a static inline figure where `anchor()` is unsupported, via `@supports (anchor-name: --a)`.
- **Use `animation-trigger` only as progressive enhancement.** It suits "play once when the sheet enters" (a stamp landing, a dimension line snapping in) instead of scrubbing, but it is Chromium-only. The shipped arrival already covers "once" moments, so it is low priority.
- **Avoid the Houdini Paint API and WebGPU for this site.** My understanding, not verified this pass: paint worklets never shipped in Firefox or Safari. WebGPU adds a large surface for an effect that SVG already gives in vector form, and it would break the "the page is a drawing" premise: rasters do not print as vectors.
- **For the ledger:** every effect above is CSS, so the ledger can add a row such as "Motion: CSS scroll timelines, 0 B JS" as a craft proof point.

### Gaps
- I did not confirm Firefox's exact anchor-positioning feature coverage in Dec 2026, or Safari's `animation-trigger` status.
- I could not verify Houdini Paint API or WebGPU support data in this pass, so those claims are unsourced.
- I did not verify the Firefox "non-zero duration" requirement on MDN directly.

## Lightweight 3D/WebGL done tastefully: kB cost and lazy-loading

### Takeaway
Even a minimal tree-shaken Three.js scene measures about 118 kB gzipped (Nov 2025 report). That is roughly 30× the site's whole public JS budget, so real 3D must be an opt-in, separately metered "attachment" loaded on click, never on the default path. For a drawing set, SVG axonometrics give 90% of the effect at 0 kB.

### Cited Findings
- A minimal scene (Scene, PerspectiveCamera, WebGLRenderer, BoxGeometry, MeshBasicMaterial, Mesh) came to **117.77 kB gzipped** on three r181. The same thread reports an 8 kB gzipped increase in r181 — [three.js forum, Nov 2025](https://discourse.threejs.org/t/8kb-gzipped-size-increase-in-0-181-0-recommendation-on-tooling-to-analyze-package-size/87880).
- The full three.js entry was about 600 kB, or about 150 kB gzipped, around v0.143. Shader chunks are pulled in even when only one material is used — [three.js forum](https://discourse.threejs.org/t/tree-shaking-three-js/1349?page=3), [state of tree-shaking](https://discourse.threejs.org/t/what-is-the-state-of-tree-shaking/33168).
- The earlier repo report cites OGL at about 13.5 kB gzipped as a lighter WebGL option (`reports/Standout portfolio website concepts.md`). I did not re-verify it in this pass.
- Line-rendering precedents in WebGL: "MeshLines" (TSL/WebGPU, 2025) — [Codrops 2025 highlights](https://tympanus.net/codrops/hub/2025-demo-highlights/). WebGL hidden-line removal for plotter output — [jealousmarkup.xyz](https://www.jealousmarkup.xyz/texts/webgl-line-hiding).

### Inferences
- **Options in order of preference:**
  1. **Pseudo-3D in SVG with no runtime.** Generate isometric, dimetric or orthographic views of a system at *build time* (Astro component computes the projected points), and offer "Front / Top / Iso" view buttons that switch between three precomputed SVGs with a same-document view transition or a CSS crossfade. This gives "orthographic projections" for real, with a first-angle or third-angle projection symbol in the title block as the expert tell.
  2. **A rotatable wireframe assembly from a tiny custom renderer.** About 1–2 kB: project 3D points to 2D in JS and write SVG `<line>`s on pointer drag, with keyboard arrow keys for rotation. Line art needs no lighting or shaders, so it does not need a 3D library. Hidden-line removal is the hard part; for box-like "service blocks", back-face culling per face is enough.
  3. **OGL or three on an explicit "Open 3D model (≈120 kB)" button** that dynamic-imports on click. The ledger states the cost honestly ("ATTACHMENT: 3D model, 118 kB, not loaded"), which fits the transmittal metaphor of attachments.
- **Lazy-loading pattern:** a `<button>` triggers `import()`, gated on `navigator.connection?.saveData` and `prefers-reduced-motion`. A static SVG poster sits underneath as the accessible fallback, and the canvas gets `aria-hidden` with the text description in the figure caption.

### Gaps
- I found no current gzipped measurement for OGL or for a TSL/WebGPU line renderer.
- I found no example of a portfolio that loads 3D as an opt-in "attachment" with a disclosed byte cost. The idea is novel by my search, but that is not proven.

## Interactive explainers inside case studies: precedents and what makes them memorable

### Takeaway
The most-cited precedent for a software-systems engineer is Sam Rose's samwho.dev. It uses play-button simulations of requests flowing through load balancers, built up progressively from naive to modern algorithms, and ends in a playground. Research on interactive articles says they work best when the system can be *simulated in real time with parameters and no setup*. One small, honest simulation per case study, such as a queue or a rate limiter, would be the strongest "breathtaking" thing for a technical recruiter.

### Cited Findings
- samwho.dev "Load Balancing" opens with a demo you start by pressing play. It walks from round robin to "optimizing for latency" and has a playground section. It notes that round robin is still nginx's default — [samwho.dev](https://samwho.dev/load-balancing/).
- Simon Willison describes it as part of a series of interactive essays that also covers memory allocation and Bloom filters — [Simon Willison](https://simonwillison.net/2024/Jul/13/load-balancing/).
- A separate interactive guide to rate limiting, by another author, was discussed on Hacker News — [HN](https://news.ycombinator.com/item?id=44201583).
- The Distill paper "Communicating with Interactive Articles" says interactive articles are "extremely powerful when the studied systems can be modeled or simulated in real-time with interactive parameters without setup" — [Distill 2020](https://distill.pub/2020/communicating-with-interactive-articles/). Its authors also say these articles are "really hard to build" — [Storybench](https://www.storybench.org/how-interactive-visual-storytelling-helps-readers-better-retain-information/).
- Google's SRE book chapter "Handling Overload" is a canonical source for the client-throttling and load-shedding behaviour such a simulation would model — [Google SRE](https://sre.google/sre-book/handling-overload/).

### Inferences
- **What makes them memorable,** from samwho plus the Distill framing: (1) motion on a single "play"; (2) a naive baseline the reader watches fail; (3) one knob that changes the outcome; (4) the same visual vocabulary reused across sections; (5) a free playground at the end.
- **Drawing-set adaptation: "Test rig / bench test, Sheet T-1".** Each case study gets one bench test drawn as a schematic, with requests as dots on leader lines, a queue as a hatched tank, and servers as blocks. It has instrument readouts (p50/p99, drop rate) set in the title-block style, a single control (arrival rate as `<input type=range>`), and a "Run" button. Results appear as a small plotted chart labelled "TEST RESULT, as run in your browser". The parameters should be the real ones from the project, such as the actual rate-limit config, so it doubles as evidence.
- **Cost:**
  - A discrete-event simulation drawn in SVG or on a 2D canvas fits in about 3–6 kB, but it must be lazy-loaded on visibility or click and counted separately in the ledger ("Sheet T-1 rig: 4.1 kB, on demand").
  - Reduced motion: step mode ("Advance 1 tick") instead of continuous animation.
  - Screen readers: an `aria-live="polite"` summary each second, such as "queue 12, dropped 3".
  - Pause control: WCAG 2.2.2 requires one for motion longer than 5 s.
- **Precedents to name in the report** (from my knowledge; not fetched this pass): Bartosz Ciechanowski (ciechanow.ski), Nicky Case's *Explorable Explanations*, Red Blob Games, Josh Comeau and Maxime Heckel.

### Gaps
- I found no primary-source interview or write-up on how Ciechanowski builds his articles (search returned nothing relevant), and I fetched nothing from Red Blob Games, Nicky Case, Comeau or Heckel this pass. Any claim about their techniques is unsourced here.
- I found no samwho.dev essay on rate limiting.

## Typography and print craft ("wow" that stays legible)

### Takeaway
A real ISO 3098 / DIN 6776 lettering face exists as a variable font: Jens Kutílek's *Normschrift*, with a slant axis from upright to 15°. Setting the title block, balloons and dimensions in true standard lettering is a quiet expert signal that a generic monospace cannot give. Its licensing and web availability are unconfirmed.

### Cited Findings
- ISO 3098-1:2015 sets the general lettering requirements for technical product documentation and replaced ISO 3098-0:1997 — [ISO](https://www.iso.org/standard/65679.html), [AFNOR](https://www.boutique.afnor.org/en-gb/standard/iso-309812015/technical-product-documentation-lettering-part-1-general-requirements/xs024781/124448).
- **Normschrift** (Jens Kutílek) is a variable font "based on the ISO 3098 standard lettering", known as DIN 6776 in the West and TGL 0-16/0-17 in the East. Its axis is slant, from upright to 15° (described as 75° in engineers' measurement). It has stylistic sets for an alternate "a" and filled-in counters. The page does not state license or price — [kutilek.de](https://www.kutilek.de/normschrift/).
- **osifont** is a free/libre font made because some European countries require ISO 3098-conforming lettering in CAD. Debian packages it as TrueType. I found no WOFF2 distribution, so it would need conversion and subsetting — [Fedora wiki](https://fedoraproject.org/wiki/OSI_fonts), [Debian](https://packages.debian.org/unstable/fonts-osifont).
- Pilatus ISO is a commercial ISO-lettering font on MyFonts — [MyFonts](https://www.myfonts.com/collections/pilatus-iso-font-milan-rohrer-studio).
- Technical lettering is traditionally a single-stroke Gothic sans, and AutoCAD's ISOCP is a similar style — [Wikiwand](https://www.wikiwand.com/en/articles/Technical_lettering).

### Inferences
- **Use standard lettering only for drawing furniture:** title block, balloons, dimension values, sheet numbers and section tags. Body text stays in the current face. The slant axis could map to "drafted" versus "annotated" voices: upright for the drawing, 15° for reviewer notes and redlines, as hand-lettered markup was.
- **Byte cost:** subset to A–Z, 0–9 and the drafting glyphs (±, Ø, °, ×, ⌀). A variable WOFF2 with one axis, subset, is likely only a few kB (my estimate, not measured). Fonts are already 83.2 kB per the earlier audit, so it should replace something rather than add to it.
- **"Plotted handwriting":** single-line (Hershey-style) stroke fonts drawn as SVG paths, animated with `stroke-dashoffset`, so the author's signature or the "APPROVED" initials on the revision table are *plotted*, not typed. This must happen once only and never on body text, to avoid the commoditised "text animation" category.
- **Avoid variable-weight hover morphs.** They are already listed as Framer commodity components in the earlier report.

### Gaps
- I could not confirm Normschrift's license, price, or whether a webfont license is offered (the page is silent). osifont's license terms and web suitability are also unverified.
- I found no sourced kB figure for a subset ISO-lettering WOFF2.

## Which of these are commoditised and should be avoided?

### Takeaway
The commodity line has moved: static "editorial diagrams", AI-rendered exploded axonometrics, blueprint grids with crosshairs, and shader-lab hatching or plotter presets are all easy to get now. What stays scarce is a drawing that is *driven by the project's real data or config and that you can operate*: a section cut that reveals real request data, a bench test with real parameters, a revision overlay of real diffs.

### Cited Findings
- AI generators produce exploded axonometric architecture images: Arkia, QwikRender, RenderPro and OpenArt's technical-drawing generator — [arkia.app](https://arkia.app/templates/arch-exploded-axo), [qwikrender](https://qwikrender.com/architectural-exploded-diagram-generator), [renderpro](https://www.renderpro.app/rendu/axonometrie-eclatee?lang=en), [OpenArt](https://openart.ai/features/technical-drawing-generator/).
- An open-source agent skill generates "editorial" SVG diagrams in 54 types — [GitHub diagram-design](https://github.com/cathrynlavery/diagram-design).
- A shader lab offers pen-plotter, hatching and cross-hatching as a community effect preset — [basement.studio](https://eng.basement.studio/tools/shader-lab/community/effects/plotter). A drop-in R3F "sketch material" exists — [three.js forum](https://discourse.threejs.org/t/r3f-sketch-material-a-hand-drawn-ballpoint-look-for-any-mesh-all-in-the-shader/95455).
- Brand sites already use a blueprint grid with crosshairs and measurement lines (Heron AI, as reported second-hand) — [Contra](https://contra.com/community/A9E33Pxm-awwwards-site-of-the-day-heron).
- The earlier repo report documents the Framer and Magic UI commodity kit: counters, split-text, scramble, circle reveal, ⌘K, variable-weight hover and tab-title swap (`reports/Standout portfolio first impression upgrades.md`, "The cliché line…" table).

### Inferences
- **Avoid:**
  - Full-page WebGL hatching or ink shaders (a preset look, heavy, and they fight print).
  - A decorative blueprint grid with crosshair on the default view. The site already has crosshairs inside X-ray, which is the right place for them.
  - Generic animated "exploded" hero renders.
  - Any 3D loaded by default.
- **Keep, because they are not commodities:**
  1. Interactive section cut with real data.
  2. Exploded axonometric of the *system* (not a product), driven by CSS scroll timelines, 0 kB.
  3. Detail callout at a stated scale, through anchor positioning plus `popover`.
  4. Revision onion-skin on a light table.
  5. Bench-test explorable with real parameters, lazy and metered.
  6. ISO 3098 lettering for drawing furniture only.
  7. Projection views (Front/Top/Iso) precomputed at build time, with the projection-method symbol.
- **Ranking for a recruiter audience (my judgement):** 5 first (it proves engineering), then 1, 2, 3. Items 4 and 6 are cheap "expert tells" that are only noticed up close.

### Gaps
- I did not search the Framer marketplace or Magic UI for "blueprint", "exploded" or "section" components specifically in this pass. Whether those exact effects are sold as components is unverified.
- Precedent searches on Awwwards were thin: one extended search, with secondary-source results only.
