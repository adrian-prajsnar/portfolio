# Technical feasibility of signature portfolio interactions (Astro 7 static + Tailwind 4 + MDX + GSAP 3.x + Lenis)

Research date: 2026-11-22. Source note: items cited to a URL were found in this session's searches/fetches. Items tagged **[bg]** come from prior knowledge, with a canonical doc URL that was *not* re-fetched this session. The report writer should treat [bg] items as lower-confidence and verify any exact numbers before quoting them.

Stack baseline (verified):
- Astro 7.0 shipped June 22, 2026. It has a Rust `.astro` compiler, Vite 8 with Rolldown in place of esbuild/Rollup, and 15–61% faster builds in Astro's benchmarks. Sätteri (Rust) is now the default Markdown/MDX processor. GFM, smart punctuation and heading IDs are built in. Existing remark/rehype plugins only run if you explicitly set `processor: unified({...})` via `@astrojs/markdown-remark` — [Astro blog: Astro 7](https://astro.build/blog/astro-7/)
- Astro 7 template gotchas: unclosed tags now throw, and whitespace between inline elements collapses like JSX (use `{' '}`). This matters for SplitText-style markup and inline icon+text links — [Astro blog: Astro 7](https://astro.build/blog/astro-7/)
- Point releases continued through 7.2.x (7.2.7 is listed around Aug 25, 2026) — [GitClear astro@7.2.7](https://www.gitclear.com/open_repos/withastro/astro/release/astro@7.2.7)
- GSAP: since 3.13, every former "bonus" plugin (SplitText, MorphSVG, etc.) is free for commercial use and ships in the public `gsap` npm package. `gsap-trial` is deprecated — [GSAP 3.13 blog](https://gsap.com/blog/3-13/); [Webflow announcement](https://webflow.com/blog/gsap-becomes-free); [npm gsap-trial](https://npmjs.com/package/gsap-trial)

---

## 1. Lightweight WebGL/shader options without Three.js, WebGPU status, and when Three.js is justified

### Takeaway
For one or two full-screen or per-image shader effects (hover distortion, noise gradient, dither/ASCII post-pass), OGL or a ~100-line raw WebGL2 quad gives the same visual result for about a tenth of Three.js's weight (≈10–15 kB gz vs ≈115–170 kB gz). Three.js (or R3F) is only justified for real 3D scenes, model loading, or a large post-processing stack. WebGPU works in every major browser engine as of late 2025, but Firefox coverage is still partial, so a portfolio should ship WebGL2 and treat WebGPU as optional.

### Cited Findings
- **OGL size:** In one tree-shaken comparison of a simple gradient-shader app, OGL came to 44.5 kB raw / 13.5 kB gzip — [webgl-libs-comparison (jsulpis)](https://awesome.ecosyste.ms/projects/github.com%2Fjsulpis%2Fwebgl-libs-comparison). OGL's older package description says about 13 kB gzipped, including its math library (a dated figure) — [socket.dev OGL](https://socket.dev/npm/package/ogl/overview/0.0.7); [OGL GitHub](https://github.com/oframe/ogl)
- **Three.js size:** About 168 kB min+gz for the full library (v0.175, per Bundlephobia as reported), and a forum thread estimates 140–150 kB gz — [LogRocket](https://blog.logrocket.com/?p=203792); [three.js forum](https://discourse.threejs.org/t/bloated-js-file/16176). A user importing only a basic scene still got about 118 kB gz, because three.js tree-shakes poorly — [three.js forum](https://discourse.threejs.org/t/how-to-reduce-bundle-size-with-webpack/14607?page=2). Recent releases have grown, e.g. +8 kB gz in r181 — [three.js forum](https://discourse.threejs.org/t/8kb-gzipped-size-increase-in-0-181-0-recommendation-on-tooling-to-analyze-package-size/87880)
- **WebGPU:** web.dev announced in Nov 2025 that WebGPU is supported in all major browsers. Chrome/Edge have had it since 113 (Windows, 2023). Safari 26 brought it to macOS, iOS, iPadOS and visionOS. Firefox shipped it on Windows in 141 and on macOS (Apple Silicon, Tahoe 26 only) in 145. Linux, Android and Intel Macs were still in progress at that time — [web.dev: WebGPU supported in major browsers](https://web.dev/blog/webgpu-supported-major-browsers); [TechSpot](https://www.techspot.com/news/110456-webgpu-now-brings-desktop-quality-graphics-all-major.html)
- **Dithering/retro shading:** Maxime Heckel's "The Art of Dithering and Retro Shading for the Web" builds a custom dithering post-processing effect (ordered/Bayer, plus blue noise as an alternative) in React Three Fiber. His "Shades of Halftone" covers GLSL halftone from circles and grids — [Heckel: dithering](https://blog.maximeheckel.com/posts/the-art-of-dithering-and-retro-shading-web); [Heckel: halftone](https://blog.maximeheckel.com/posts/shades-of-halftone/)
- Codrops "Building a Real-Time Dithering Shader" (June 2025) builds an ordered-dithering post-process with optional pixelation and grayscale — [Codrops](https://tympanus.net/codrops/2025/06/04/building-a-real-time-dithering-shader/)
- Meta's tech note has compact shader snippets for efficient 2D dithering, which port directly to a raw-WebGL fragment shader — [Meta developers](https://developers.meta.com/horizon/blog/tech-note-shader-snippets-for-efficient-2d-dithering/)
- **[bg]** regl (functional WebGL1 wrapper, ~25–30 kB gz) has had little active development for years. curtains.js (DOM-to-WebGL planes) is effectively in maintenance, and its author moved on to a WebGPU-first successor (gpu-curtains). Check repo activity before adopting either — [regl GitHub](https://github.com/regl-project/regl); [curtains.js](https://github.com/martinlaxenaire/curtainsjs)

### Inferences
- **Recommended pattern: one canvas, many DOM-synced planes.** Use a single fixed `<canvas>` behind the content. For each `<img data-gl>`, read `getBoundingClientRect()` inside the GSAP ticker / Lenis `scroll` callback and draw a textured quad at that rect. This is the "curtains-style" technique, and OGL (`Mesh` + `Plane` + `Program`) handles it well. Keep the real `<img>` in the DOM (visually hidden or `opacity:0` once the GL texture loads) so alt text, LCP, right-click/save and no-JS all keep working.
- **Effect-by-effect cost:**
  - *Hover/scroll image distortion* (displacement texture or noise-driven UV offset): OGL, ~15 kB gz. Cheap on the GPU, but uploading large textures is the main mobile cost. Use AVIF/WebP at display size, not originals.
  - *Fluid/ink cursor trail:* a ping-pong FBO simulation (e.g. ports of Pavel Dobryakov's WebGL fluid). This is the heaviest 2D effect, with several full-res render passes per frame. Run the sim at ¼–½ resolution, cap DPR at 1–1.5, and disable it on touch devices, since there is no cursor there.
  - *Dither/ASCII post-pass:* a single fragment shader over a render target or video/image texture. Cheap. ASCII = sample luminance per cell and index into a glyph atlas texture.
  - *Noise fields / gradient blobs:* one full-screen fragment shader with simplex/FBM. Cheap per pixel, but full-screen at DPR 3 on phones is expensive. Clamp DPR to ≤1.5 and render at lower internal resolution, then upscale.
- **Three.js is justified** for GLTF models, lighting/shadows, many-object 3D layouts (e.g. a 3D project gallery), or when you want `postprocessing`/R3F ecosystem effects. In that case, load it only on the route that needs it via dynamic `import()`.
- **WebGPU today:** fine as progressive enhancement (`navigator.gpu` check → WebGL2 fallback). Because Android Firefox and Linux Firefox coverage lagged, it is not a safe sole path for a portfolio.

### Gaps
- Exact 2026 OGL version and current min+gz size could not be pulled from bundlephobia/pkg-size this session. Measure with the project's own Rolldown build.
- I could not fetch Firefox WebGPU platform-coverage changes from 2026 (Android/Linux). The newest primary data found was Nov 2025.
- Raw-WebGL boilerplate size (~1–3 kB) is an estimate, not a sourced number.

---

## 2. Canvas/SVG options: physics UIs, generative art from build-time data, ASCII/dithered rendering, particle text

### Takeaway
Matter.js (~16 kB gz) is the right weight class for a playful "drag the skills/tags around" physics toy. Rapier's WASM build (~1.4–1.6 MB) is overkill for a portfolio. Generative art from data (GitHub contributions) is best computed at build time and emitted as static SVG, which costs zero runtime JS, is accessible, and is crawlable. Canvas 2D handles ASCII and particle-text effects without any library.

### Cited Findings
- Matter.js is about 82–87 kB minified, ~16 kB gz. Rapier WASM is ~1.4–1.6 MB — [nape-js benchmark page](https://newkrok.github.io/nape-js/benchmark.html); [learnwithhasan comparison](https://learnwithhasan.com/js-libraries/compare/rapier-vs-matter-js/). A Phaser write-up says the Rapier WASM build adds about 1.5 MB to a project — [Phaser news](https://www.phaser.io/news/2024/08/rapier-physics-and-phaser-templates)
- Rapier's `-compat` packages embed the `.wasm` as base64 inside the JS, which makes the package larger but works with more bundlers. SIMD builds are separate packages — [rapier2d README](https://app.unpkg.com/@dimforge/rapier2d@0.17.3/files/README.md)
- GSAP's Draggable + Inertia (now free) give drag/throw physics with momentum but no collisions — [GSAP 3.13 blog](https://gsap.com/blog/3-13/)
- **[bg]** GitHub's contribution calendar is available through the GraphQL API (`user.contributionsCollection.contributionCalendar`) and needs a token — [GitHub GraphQL docs](https://docs.github.com/en/graphql/reference/objects#contributioncalendar)

### Inferences
- **Physics UI pattern:** render the real items as DOM elements (`<a>`/`<li>`), run Matter.js headless (no renderer), and copy body positions to `transform: translate()` each frame. Links stay real, focusable, and readable by screen readers. Provide a non-physics static layout for keyboard users, reduced motion, and no-JS. Sleep the engine (`enableSleeping`) and pause it when it is off-screen (IntersectionObserver) to save battery.
- For collisions-free "toss" interactions, GSAP Draggable+Inertia covers it with zero new dependencies.
- **Generative-from-data:** in an Astro component's frontmatter, fetch GitHub GraphQL at build time (token in a build env var, never shipped). Map the weeks/days grid to an SVG (cells, flow-field lines, or a radial chart) and give it `role="img"` + `<title>`/`aria-label` summarising the data (e.g. "1,240 contributions in the last year, busiest in March"). Optionally animate it with DrawSVG/stroke-dashoffset under `prefers-reduced-motion: no-preference`. Data goes stale between builds, so schedule rebuilds (e.g. a daily CI cron or deploy hook).
- **ASCII rendering in Canvas 2D:** downsample an image/video to a small offscreen canvas (e.g. 80×45), read pixel luminance, and map it to a character ramp drawn with `fillText`. For live video or large grids, the WebGL glyph-atlas approach from section 1 scales better. Always keep a real `<img alt>` underneath.
- **Particle text:** draw text to an offscreen canvas, sample opaque pixels into particle targets, then animate. Keep the real heading text in the DOM (`<h1>`), mark the canvas `aria-hidden="true"`, and cap the particle count (~2–5k on mobile).

### Gaps
- No verified 2026 size figure for `@dimforge/rapier2d` specifically. Sources measured the 3D build or did not specify.
- GitHub GraphQL rate limits and token scopes were not re-verified this session.

---

## 3. Native browser features in 2026: View Transitions, scroll-driven animations, anchor positioning, @property, popover, Web Audio, GSAP Flip

### Takeaway
Late 2026 is the first time several "signature" native features are cross-browser. Scroll-driven animations became Baseline Newly available with Firefox 159 (Oct 2026). Anchor positioning became Baseline with Firefox 147 (Jan 2026). Same-document view transitions are Baseline (Oct 2025). Cross-document (MPA) view transitions are the exception: full support in Chromium and Safari 18.2+, but only partial in Firefox (144–163) and none in Samsung Internet. The project-card → case-study morph therefore works for most users, and every page has to read fine with no animation.

### Cited Findings
- **Cross-document view transitions:** Chrome 126+, Edge 126+, Safari/iOS Safari 18.2+ supported. Firefox 144–163 partial (143 disabled by default). Samsung Internet not supported. Global usage: 89.6% (87.73% full + 1.87% partial) — [caniuse: cross-document view transitions](https://caniuse.com/cross-document-view-transitions)
- A Mozilla bug from around Firefox 147 records a tester finding same-document view transitions working but MPA/cross-document view transitions not yet supported — [Bugzilla 2001878](https://bugzilla.mozilla.org/show_bug.cgi?id=2001878). Caniuse does not explain what "partial" means for Firefox, so the two sources are not fully reconciled.
- Same-document view transitions became Baseline Newly available on Oct 16, 2025. Firefox 144's initial implementation does not include view-transition *types* — [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)
- **Astro view transitions:**
  - Astro supports native cross-document view transitions (the site stays an MPA) or `<ClientRouter />` (SPA-style navigation with fallbacks and persisted state). Astro's docs say the router "will increasingly become unnecessary" as browser APIs mature — [Astro docs: View transitions](https://docs.astro.build/en/guides/view-transitions/)
  - `transition:name` pairs elements across pages and can be used only once per page. `transition:persist` keeps an element or island alive (e.g. an audio player or a WebGL canvas). `transition:animate` takes custom keyframes — [Astro docs](https://docs.astro.build/en/guides/view-transitions/)
  - `<ClientRouter />` ships a media query that disables all view-transition animations (including fallback animations) under `prefers-reduced-motion`. Its `fallback` prop accepts `animate` (default), `swap`, or `none` for unsupported browsers — [Astro docs](https://docs.astro.build/en/guides/view-transitions/)
  - With ClientRouter, bundled module scripts run only once. Use `astro:page-load` (fires on initial load and after every navigation) to (re)initialise, `astro:after-swap` to apply state such as a theme class before paint, and `data-astro-rerun` for inline scripts — [Astro docs](https://docs.astro.build/en/guides/view-transitions/)
- **Scroll-driven animations:** Firefox 159 (Oct 2026) enabled them by default. With Chrome and Safari 26 already shipping, the feature is now Baseline Newly available — [web.dev: New to the web platform in October 2026](https://web.dev/blog/web-platform-10-2026); [WebKit guide](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/). The web-features explorer still says "Limited availability", which is likely stale — [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/scroll-driven-animations). One Firefox support thread reports inconsistent `view()` behaviour — [support.mozilla.org](https://support.mozilla.org/sl/questions/1512085)
- Also new in Oct 2026: the CSS `random()` function in Chrome 156 (not Baseline), and CSS typed arithmetic (Baseline with Firefox 158) — [web.dev Oct 2026](https://web.dev/blog/web-platform-10-2026)
- **Anchor positioning:** Firefox 147 (Jan 13, 2026) enabled CSS anchor positioning by default, making it Baseline Newly available — [web.dev: January 2026](https://web.dev/blog/web-platform-01-2026); [Bugzilla 1988225](https://bugzilla.mozilla.org/show_bug.cgi?id=1988225). An Adobe compat page (updated April 2026) still says "limited", so it is likely stale — [Adobe](https://shadow-dom-css.adobe.com/features/anchor-positioning)
- **[bg]** `@property` (typed custom properties, which let you animate gradients, angles and colours) has been Baseline since July 2024, when Firefox 128 shipped it — [MDN @property](https://developer.mozilla.org/en-US/docs/Web/CSS/@property)
- **[bg]** The Popover API (`popover` attribute, `popovertarget`) has been Baseline since 2024. It gives top-layer rendering, light-dismiss, and Esc handling for free — [MDN Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)
- **[bg]** Browsers require a user gesture to start a Web Audio `AudioContext` (autoplay policy). Create or resume it on first click/keypress — [MDN Web Audio best practices](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)
- GSAP Flip is free as of 3.13 — [GSAP 3.13 blog](https://gsap.com/blog/3-13/)

### Inferences
- **Card → case-study morph:** with native cross-document transitions, add `@view-transition { navigation: auto; }` and give the card image and the case-study hero image the same `view-transition-name` (or Astro `transition:name={`project-${slug}`}`). This costs zero JS. Unsupported browsers get a normal navigation, which is acceptable. Wrap custom `::view-transition-*` keyframes in `@media (prefers-reduced-motion: no-preference)`. Choose ClientRouter only if you need persistence (audio, WebGL canvas, Lenis instance) across pages. The cost is SPA-style re-init discipline for GSAP/Lenis/ScrollTrigger: kill triggers before swap, re-create on `astro:page-load`.
- **Scroll-driven animations vs GSAP ScrollTrigger:** for simple reveal/parallax/progress bars, CSS `animation-timeline: view()/scroll()` runs off the main thread with no JS. Wrap it in `@supports (animation-timeline: view())` so older browsers show the final state. Keep ScrollTrigger for pinning, scrubbed timelines across many elements, and anything coordinated with Lenis. **Caveat:** Lenis smooths scrolling by driving native scroll position, so CSS scroll timelines will follow Lenis's interpolated position. Test that combination explicitly.
- **Anchor positioning + popover:** these let you build hover-preview cards for project links, footnote/citation popups in MDX, and tooltips with no positioning library (no Floating UI). Use `popover="hint"`/`interestfor` where available, or `popover="auto"` with a button trigger. Do not rely on hover-only triggers, since hover does nothing for keyboard and touch users.
- **@property** enables animatable gradient borders, conic "progress rings", and colour-theme interpolation in pure CSS. These are good low-cost signatures.
- **Web Audio UI sounds:** ship 1–3 tiny pre-decoded sounds (a few kB each), keep them off by default or behind an explicit sound toggle, and remember the preference in localStorage. Never auto-play, keep volume low, and never use sound as the only feedback channel.
- **GSAP Flip** suits same-page layout morphs (grid ↔ list toggle, filter reorder, expanding a card in place). View Transitions suit page-to-page morphs. Don't use both on the same element at the same time.

### Gaps
- Could not determine exactly which parts of cross-document view transitions Firefox's "partial" covers. Caniuse has no notes, and the Bugzilla report is a single tester.
- Could not fetch the rest of the Oct 2026 web.dev article (truncated after 100k chars), so Safari 27.x feature details were not captured.
- `interestfor`/interest invokers and `popover="hint"` cross-browser status in late 2026 was not verified.
- Whether Astro 7 changed `<ClientRouter />` behaviour was not stated in the Astro 7 announcement. Check the v7 upgrade guide.

---

## 4. Command palette, keyboard-first navigation, infinite draggable canvas, and keeping them accessible

### Takeaway
Build a command palette as a modal `<dialog>` containing an APG-style combobox (input + listbox, `aria-activedescendant`) on top of a plain HTML nav that exists without JS. An infinite draggable canvas must be a progressive enhancement over a normal, linear, focusable list of projects. Never make it the only navigation.

### Cited Findings
- W3C APG combobox pattern: DOM focus stays on the input while `aria-activedescendant` tracks the highlighted option. Options are `role="option"` inside a `role="listbox"`, with `aria-selected` on the active one — [W3C APG Combobox](https://w3.org/WAI/ARIA/apg/patterns/combobox); [APG example: autocomplete none](https://w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-none)
- MDN: a combobox whose popup is a dialog needs `aria-haspopup`. `aria-controls` points at the popup while it is shown. If focus moves *into* a dialog, `aria-activedescendant` may not be needed — [MDN combobox role](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/Roles/combobox_role)
- React Aria's command-palette guidance: trap focus within the dialog, and move focus to the search input on open — [React Aria command palette example](https://react-spectrum.adobe.com/react-aria/examples/command-palette.html); [React Aria: building a combobox](https://react-aria.adobe.com/blog/building-a-combobox)
- A third-party benchmark spec (not a standard): dialog with `aria-modal="true"` and a label, and Esc returns focus to the trigger — [command-palette benchmark spec](https://cdn.jsdelivr.net/npm/@hegemonart/get-design-done@1.60.4/reference/components/command-palette.md)
- GSAP Draggable + Inertia (free) can drive the pan/throw behaviour of an infinite canvas. Observer normalises wheel/touch/pointer input — [GSAP 3.13 blog](https://gsap.com/blog/3-13/)

### Inferences
- **Palette implementation (zero deps):**
  - Use a native `<dialog>` opened with `showModal()`. That gives top layer, inert background, Esc to close, and focus return when you restore it manually.
  - Bind Ctrl/Cmd+K plus `/`, and show a visible "Search ⌘K" button so the palette is discoverable and usable on touch.
  - Build the index at build time: emit a JSON of pages/projects/actions from the content collections, or inline it.
  - Filter with a small fuzzy matcher (a few lines). No Fuse.js needed for under 100 items.
  - Announce the result count in an `aria-live="polite"` region.
  - Actions like "toggle theme" or "toggle sound" must also exist as normal buttons elsewhere.
- **No-JS fallback:** the trigger can be an `<a href="/sitemap">` or `/search` page that lists everything. JS hijacks the click to open the palette.
- **Keyboard shortcuts:** don't override browser or AT shortcuts. Only bind single-key shortcuts when focus isn't in a text field, and allow turning them off (WCAG 2.1.4 Character Key Shortcuts).
- **Infinite draggable canvas:**
  - Render projects as real `<a>` elements in DOM order (a logical list), positioned with transforms.
  - On focus (`focusin`), pan the canvas so the focused item is centred. Arrow keys can pan.
  - Provide a "list view" toggle, and default to it under `prefers-reduced-motion` and for no-JS.
  - Clone items for the wrap-around illusion, but give clones `aria-hidden="true"` and `inert` so screen readers and Tab see each project once.
  - Inertia flings count as motion, so disable them under reduced motion.

### Gaps
- No authoritative published audit of an "infinite canvas" portfolio's screen-reader behaviour was found. The recommendations above are inferred from APG/WCAG principles.

---

## 5. Build-time data for a static site: GitHub stats, Spotify now-playing, time-of-day theming, OG images

### Takeaway
GitHub stats and OG images fit static build time well. Spotify "now playing" is inherently live and needs a tiny serverless function to hold the refresh token. A build-time snapshot ("last played") is the zero-infra alternative. Time-of-day theming has to run client-side, because build time is not the visitor's time, and it needs a small inline script to avoid a flash.

### Cited Findings
- **Spotify:**
  - The common pattern is a serverless function (Vercel/Netlify/Cloudflare Worker) that stores client ID/secret/refresh token in env vars, exchanges the refresh token for an access token, and calls the currently-playing endpoint. The static page fetches or polls that function — [spotify-currently-playing (GitHub)](https://github.com/thesegunonakoya/spotify-currently-playing); [worker-spotify (Cloudflare Worker)](https://github.com/denizcdemirci/worker-spotify); [Netlify write-up](https://fall2019.henry.codes/writing/spotify-now-playing)
  - Spotify's refresh-token tutorial says that if no new refresh token is returned, keep using the existing one — [Spotify: Refreshing tokens](https://developer.spotify.com/documentation/web-api/tutorials/refreshing-tokens)
  - Embedding the refresh token in a static site's source exposes it publicly — [Spotify community thread](https://community.spotify.com/t5/Spotify-for-Developers/Looking-get-my-refresh-token-for-a-static-site/td-p/5284012)
- **OG images:**
  - The standard Astro pattern is a `src/pages/og/[slug].png.ts` endpoint with `getStaticPaths` and `prerender = true`. Satori renders JSX-like markup to SVG and resvg-js rasterises it to PNG, giving one static PNG per page in `dist/` — [dev.to: build-time OG with Satori + Astro](https://dev.to/morellodev/generating-og-images-at-build-time-with-satori-and-astro-4b4b); [Flavio Copes](https://flaviocopes.com/generate-og-images-astro/)
  - Satori needs font bytes passed in. Fetching fonts from a CDN at build time adds a network dependency, so bundle the fonts locally. Satori doesn't support `backgroundSize: cover` — [dev.to (dacforge)](https://dev.to/dacforge/per-page-og-images-on-an-astro-site-without-the-saas-54ak); [Cai.im](https://cai.im/blog/og-images-using-satori/)
  - Reports on build-time cost conflict: "negligible" at 8k pages vs "real" at 1,700 posts. Neither gave numbers — [dev.to comment](https://dev.to/apex_stack/comment/361h5); [heyjaywilson](https://dev.to/heyjaywilson/how-automated-og-images-work-on-my-website-1a9p)
  - Wrapper packages exist (`astro-og-image`, `satori-astro`) — [astro-og-image](https://github.com/tomaskebrle/astro-og-image); [satori-astro](https://www.npmjs.com/package/satori-astro)
- **[bg]** GitHub GraphQL `contributionsCollection` needs a token, so fetch it in Astro frontmatter or a content loader at build time — [GitHub GraphQL docs](https://docs.github.com/en/graphql/reference/objects#contributioncalendar)

### Inferences
- **Spotify:** you can keep the site 100% static by (a) running a scheduled CI job that fetches "recently played" and rebuilds, or (b) adding one edge function. Option (b) adds a serverless dependency. Satori and resvg-js are new devDependencies but build-only, so they add zero client weight. Writing a hand-made SVG template with no deps is also viable.
- If a live widget is used, render it as an island hydrated with `client:idle` or `client:visible`. Poll every 30–60 s at most, and stop polling when `document.hidden`. Mark it `aria-live="off"` so screen readers aren't interrupted on every track change.
- **Time-of-day theming:**
  - Put a tiny blocking inline script in `<head>` that reads `new Date().getHours()` (visitor-local) and sets `data-daypart` on `<html>` before first paint. That avoids FOUC/CLS. Tailwind 4 can key off it with a custom variant (`@custom-variant`).
  - Always let an explicit user choice and `prefers-color-scheme` win.
  - With ClientRouter, re-apply the attribute in `astro:after-swap`.
- **Build-time "freshness" signatures** add personality with zero runtime JS: last-commit date, latest blog post, total contributions, current reading list from a JSON/Markdown file.

### Gaps
- Spotify Web API 2025–2026 policy changes (e.g. developer-mode app restrictions) were not verified this session. Check current Spotify developer terms before building.
- Whether Astro 7 ships any first-party OG/image-generation helper was not found.

---

## 6. Performance budgets, Core Web Vitals, and progressive-enhancement strategy for heavy creative sites

### Takeaway
Treat every signature effect as an enhancement layered on a fast static HTML page. Keep LCP on a real `<img>`/text, load WebGL/physics after first paint and only when visible, respect `prefers-reduced-motion` everywhere (Lenis now does by default), and don't rely on the Battery API for "low-power" detection. In practice it is Chromium-only, deprecated on the standards track, and has no low-power-mode signal.

### Cited Findings
- **Lenis:**
  - Since v1.3.26, Lenis respects `prefers-reduced-motion` by default (`respectReducedMotion: true`): smoothing turns off and `scrollTo()`/anchor links jump instantly. On older versions, don't instantiate Lenis when reduced motion is set — [Lenis README](https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md); [Lenis README @1.3.26](https://cdn.jsdelivr.net/gh/darkroomengineering/lenis@1.3.26/README.md)
  - Lenis needs `anchors: true` (or ScrollToOptions) to handle in-page anchor links — [Lenis README](https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md)
- Anchor navigation must move focus to the target, and native CSS `scroll-behavior: smooth` should sit inside `@media (prefers-reduced-motion: no-preference)` — [ACCESSIBILITY.md anchor links](https://mgifford.github.io/ACCESSIBILITY.md/examples/ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.html); [frontendchecklist](https://frontendchecklist.io/rules/accessibility/anchor-smooth-scroll)
- Webflow changed its own smooth-scroll setting to respect user motion preferences. This is industry movement toward reduced-motion defaults — [Webflow update](https://webflow.com/updates/smooth-scroll-setting-will-soon-respect-user-preferences)
- **SplitText accessibility:** the default `aria: "auto"` puts an `aria-label` on the parent and `aria-hidden` on the generated line/word/char spans. For text containing links, GSAP recommends `aria: "hidden"` plus a duplicate screen-reader-only copy — [GSAP SplitText docs](https://gsap.com/docs/v3/Plugins/SplitText/)
- **Battery Status API:**
  - Only Blink implements it. Safari and Edge (pre-Chromium) never signalled intent. It is deprecated on the W3C standards track over fingerprinting. Chrome restricts `getBattery()` to secure contexts (Chrome 103+) — [Chromium intent to deprecate](https://groups.google.com/a/chromium.org/g/blink-dev/c/w80tJL8uEV8); [MDN Battery Status API](https://developer.mozilla.org/docs/Web/API/Battery_Status_API); [MDN getBattery](https://developer.mozilla.org/pt-BR/docs/Web/API/Navigator/getBattery)
  - The API exposes only level, charging state, and charge/discharge times, with no OS low-power-mode flag — [MDN Battery Status API](https://developer.mozilla.org/docs/Web/API/Battery_Status_API)
  - A third-party claim that Chrome returns hardcoded values could not be verified — [scrapfly](https://scrapfly.io/web-scraping-tools/battery-status)
- **[bg]** Core Web Vitals "good" thresholds at p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 — [web.dev Web Vitals](https://web.dev/articles/vitals)
- Bundled module scripts in Astro are deduplicated and run once. With ClientRouter you re-init on `astro:page-load` — [Astro docs](https://docs.astro.build/en/guides/view-transitions/)

### Inferences
- **Suggested JS budget (gzipped, per page, initial):**
  - Core site JS (Lenis ~5 kB **[bg]** + GSAP core ~25–28 kB **[bg]** + ScrollTrigger ~12–17 kB **[bg]** + SplitText): ≤ 50–60 kB.
  - Deferred "signature" chunk loaded after `load`/idle and only when needed (OGL ~15 kB + shaders, or Matter.js ~16 kB): ≤ 50 kB.
  - Three.js (~120–170 kB) only on a dedicated route.
  - GSAP/Lenis sizes are from prior knowledge. Measure the real numbers with the Rolldown build (`vite-bundle-visualizer` or Rolldown's output stats).
- **Loading strategy:**
  1. The HTML/CSS shell renders the final state, with the LCP element a real `<img fetchpriority="high">` or text.
  2. After first paint: `requestIdleCallback` or `IntersectionObserver` → `await import('./gl.ts')`.
  3. Crossfade the canvas in once the first frame renders. Never block on shader compile.
  4. Use `client:visible`/`client:idle` for any framework islands.
- **Gating checks before starting heavy effects:**
  - `matchMedia('(prefers-reduced-motion: reduce)')` → skip continuous motion. Show static or dithered stills instead (which keeps the "look" without motion).
  - `navigator.connection?.saveData` (Chromium-only **[bg]**) → skip.
  - `navigator.hardwareConcurrency <= 4` or `navigator.deviceMemory <= 4` (Chromium-only for deviceMemory **[bg]**) → lower quality.
  - `matchMedia('(pointer: coarse)')` → disable cursor effects.
  - Use a WebGL2 context with `powerPreference: 'low-power'` for ambient effects.
  - Treat a failed context creation or a `webglcontextlost` event as "fall back to static".
- **Runtime hygiene:**
  - Run a single rAF loop: drive Lenis from `gsap.ticker` and render GL in the same tick.
  - Pause the loop on `visibilitychange` and when the canvas is off-screen.
  - Clamp DPR to 1.5–2.
  - Run a frame-time watchdog: if average frame time stays above ~20 ms for 1–2 s, drop resolution or switch to static. This is a better "low-power" proxy than the Battery API.
- **INP:** keep pointermove handlers trivial (write to a variable, read it in rAF), avoid layout reads during scroll (cache rects, update on resize/ResizeObserver), and avoid long tasks from shader compilation by compiling during idle time.
- **CLS:** reserve canvas and image dimensions. SplitText re-wrapping after fonts load can shift lines, so split after `document.fonts.ready`, or use SplitText's `autoSplit` **[bg]**.
- **Reduced-motion checklist:**
  - Disable Lenis smoothing (default in ≥1.3.26).
  - Use `gsap.matchMedia()` to register motion-only animations.
  - Wrap CSS scroll-driven animations and view-transition keyframes in `no-preference`.
  - Stop autoplaying canvases. Give any looping animation over 5 s a visible pause control (WCAG 2.2.2).
  - Don't hide content behind animations. The no-JS/reduced-motion state must show everything.

### Gaps
- Could not retrieve current (2026) min+gz sizes for GSAP 3.15 core/ScrollTrigger/SplitText and Lenis from bundlephobia/pkg-size this session.
- No 2026 primary data found on the Compute Pressure API as a cross-browser low-power signal. It was not researched due to tool-call limits.
- No published CWV field data specific to WebGL-heavy portfolio sites was found.
