# Motion & Micro-interaction Techniques for a Minimal, High-Craft Technical-Drawing Portfolio (state as of Nov 2026)

Research date: 2026-11-24. Budget-limited pass (~19 tool calls). Several support claims come from caniuse/MDN snapshots or third-party blogs; where only secondary sources exist this is flagged. Content from the web was treated as data.

## 1. Modern CSS motion primitives: support in Chrome / Safari / Firefox and the effects they enable

### Takeaway
As of late 2026, scroll-driven animations, anchor positioning, same-document view transitions (including `view-transition-class`, `match-element` and types) are usable in all three engines, scroll-driven animations having just become Baseline with Firefox 159 (27 Oct 2026). Cross-document view transitions are full in Chrome/Safari but still "partial" in Firefox. Scroll-state container queries and `interpolate-size`/`calc-size()` remain Chromium-only and must be progressive enhancements.

### Cited Findings

**Interop 2026 framing**
- Interop 2026 has 20 focus areas plus 4 investigation areas. New-feature focus areas include cross-document View Transitions (incl. `rel="expect"` and `blocking="render"`), scroll-driven animations, container style queries, CSS `attr()`, custom highlights, `shape()`, `contrast-color`, `popover="hint"`, `dialog closedby`; reliability focus areas include CSS anchor positioning, same-document View Transitions, scroll snap and the Navigation API — [Mozilla Hacks: Launching Interop 2026](https://hacks.mozilla.org/2026/02/launching-interop-2026/)
- Interop 2025's View Transitions area was "narrowly defined to include same-document view transitions and view-transition-class"; 2026 expands to cross-document — [WebKit: Announcing Interop 2026](https://webkit.org/blog/17818/announcing-interop-2026/)
- Scroll-state queries, `@starting-style`, `interpolate-size`/`calc-size` are not mentioned in the Interop 2026 list — [Mozilla Hacks](https://hacks.mozilla.org/2026/02/launching-interop-2026/); one secondary source states scroll-state queries "were not selected for Interop 2026" — [web-standards.dev](https://web-standards.dev/news/2026/02/css-scroll-state-detects-scroll/) (secondary)

**Scroll-driven animations (`animation-timeline: scroll()/view()`, `animation-range`)**
- Safari shipped scroll-driven animations in Safari 26.0 (Sept 2025) — [WebKit: Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- Safari 26.4 moved scroll-driven animations to the compositor thread automatically for `scroll()` and `view()` — [WebKit: Safari 26.4](https://webkit.org/blog/17862/webkit-features-for-safari-26-4/); Safari 26.5 fixed animations not pausing when `animation-play-state` is set dynamically — [WebKit: Safari 26.5](https://webkit.org/blog/17938/webkit-features-for-safari-26-5/)
- "Firefox 159 shipped on October 27, 2026 with scroll-driven animations enabled by default"; Baseline Newly Available since that date — [DEV: Scroll-driven animations are Baseline at last](https://dev.to/richicodes/scroll-driven-animations-are-baseline-at-last-3c8g) (secondary; corroborated by [scroll-driven-animations.style demo page](https://scroll-driven-animations.style/demos/baseline-newly-available/css/)). Older posts (e.g. mid-2026) still say Firefox needed `layout.css.scroll-driven-animations.enabled` — these are outdated.
- Gotchas: Firefox needs a non-zero `animation-duration` (convention `1ms`); `animation` shorthand resets `animation-timeline`, so declare the timeline after it; CSSWG draft still "revising" — [DEV article](https://dev.to/richicodes/scroll-driven-animations-are-baseline-at-last-3c8g)
- Advice: "Baseline newly available means every engine ships it, not that every user has updated" — keep `@supports (animation-timeline: view())` gating — [same](https://dev.to/richicodes/scroll-driven-animations-are-baseline-at-last-3c8g)

**Anchor positioning**
- Safari 26.0 headline feature — [WebKit 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/); Safari 26.2 added `flip-x`/`flip-y` for `position-try-fallbacks` and `position-visibility` — [WebKit 26.2](https://webkit.org/blog/17640/webkit-features-for-safari-26-2/); Safari 26.5 fixed chains of 3+ anchored elements — [WebKit 26.5](https://webkit.org/blog/17938/webkit-features-for-safari-26-5/)
- Firefox enabled CSS anchor positioning by default in Firefox 147 — [MDN Firefox 147 release notes](https://developer.mozilla.org/en-US/Firefox/Releases/147); `position-anchor` default keyword later changed to `normal` (Firefox 151) — [MDN Firefox 151 notes](https://developer.mozilla.org/docs/Mozilla/Firefox/Releases/151). Sources disagree on default keyword naming (`none` vs `normal`); check MDN before relying on it.
- Anchor positioning is in Interop 2026 as a *reliability* area (cross-browser inconsistency still exists) — [Mozilla Hacks](https://hacks.mozilla.org/2026/02/launching-interop-2026/)

**`@starting-style`**
- Safari 26.4 fixed a bug where `@starting-style` entry animations "were only applied on the first transition, especially when interacting with anchor positioning or position fallbacks" — [WebKit 26.4](https://webkit.org/blog/17862/webkit-features-for-safari-26-4/) (implies it is shipped in Safari; relevant if anchored callout tooltips use it)

**View Transitions**
- Same-document view transitions became Baseline Newly Available with Firefox 144 (Oct 2025), initially without types — [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available) (2025, older)
- `view-transition-class`: Chrome/Safari 18.2/Firefox 144; `view-transition-name: match-element`: Chrome 137, Firefox 144, Safari 18.4 — [Chrome: What's new in view transitions (2025)](https://developer.chrome.com/blog/view-transitions-in-2025)
- `:active-view-transition-type()`: Safari 18.2; Firefox 147+ per caniuse — [caniuse](https://caniuse.com/mdn-css_selectors_active-view-transition-type)
- Cross-document view transitions (caniuse snapshot, Nov 2026): Chrome 126+, Edge 126+, Safari 18.2+ (incl. iOS), Firefox 144–163 "partial support" — [caniuse](https://caniuse.com/cross-document-view-transitions). A Mozilla bug was backed out for WPT failures; MPA transitions were reported unsupported at that time — [Bugzilla 2001878](https://bugzilla.mozilla.org/show_bug.cgi?id=2001878)
- Cross-document VT is an Interop 2026 new-feature area (so Firefox full support is targeted in 2026) — [Mozilla Hacks](https://hacks.mozilla.org/2026/02/launching-interop-2026/)

**Scroll-state container queries (`container-type: scroll-state`, `stuck`/`snapped`/`scrollable`/`scrolled`)**
- Chrome 133+; Safari through 26.5 and Firefox through 154 unsupported — [caniuse](https://caniuse.com/mdn-css_at-rules_container_scroll-state_queries)
- `scrolled` (scroll-direction) state added in Chrome 144 (Jan 2026) — [web-standards.dev](https://web-standards.dev/news/2026/02/css-scroll-state-detects-scroll/) (secondary)
- Recommended: wrap in `@supports (container-type: scroll-state)` and treat stuck/snapped styling as enhancement — [DEV: scroll-state queries](https://dev.to/grimicorn/css-scroll-state-queries-styling-stuck-snapped-and-scrollable-2oga); usage examples for sticky headers — [ICS MEDIA](https://ics.media/en/entry/250602/), [utilitybend](https://utilitybend.com/blog/is-it-scrolled-is-it-not-lets-find-out-with-css-container-scroll-state-queries)

**`interpolate-size` / `calc-size()` (animate to `height: auto`)**
- Chrome/Edge 129+; Safari (iOS through 26.6) not supported per caniuse; Firefox not supported — [caniuse interpolate-size](https://caniuse.com/mdn-css_properties_interpolate-size), [Chrome: Animate to height auto](https://developer.chrome.com/docs/css-ui/animate-to-height-auto)
- "Browsers that do not support them will perform an instant jump to the target size" — i.e. safe progressive enhancement — [Chrome for Developers](https://developer.chrome.com/docs/css-ui/animate-to-height-auto)

### Inferences (fit with the technical-drawing concept)
- **Dimension lines that draw on scroll** (`view()` timeline driving `stroke-dashoffset` or `scale` on a hairline with arrowheads/extension lines, `animation-range: entry 0% cover 30%`): now cross-engine and compositor-threaded in Safari 26.4+. Strongest fit — it literalises "dimensioning" each section. Effort: low (CSS-only). Reduced-motion: render lines fully drawn statically. Risk: animating SVG `stroke-dashoffset` may not be compositor-only; prefer `transform: scaleX()` on a line element where possible (unverified per-engine).
- **Scroll progress as a drawing "title block revision" bar or ruler tick on the contents rail** via `scroll()` timeline: low effort, replaces JS scroll listener for the existing minimap highlight.
- **Sticky contents rail / header changing state when stuck** (e.g. hairline border thickening, adding a "SHEET 2 OF 5" label): scroll-state queries are Chromium-only; acceptable as enhancement, or reuse an IntersectionObserver sentinel for parity.
- **Anchored callout tooltips** on the balloon callouts of the author illustration (`anchor-name` on each balloon, `position-area` + `position-try-fallbacks: flip-block`) combined with `popover="hint"` / `interestfor` and `@starting-style` entry: good fit (leader-line notes are native to drawings). Interop 2026 lists anchor positioning as a reliability area, so test Firefox/Safari edge cases and keep a fallback position.
- **View-transition types** let the site distinguish "X-ray toggle", "theme toggle", and "page nav" transitions so each has its own choreography without conflicting CSS; supported in all three for same-document.
- **`interpolate-size: allow-keywords`** for expanding project "detail" disclosures (`<details>`): Chromium-only smooth, others snap — acceptable.

### Gaps
- Could not confirm from a primary Mozilla source (Firefox 159 release notes) the scroll-driven animation ship; relies on secondary posts.
- Did not verify the exact nature of Firefox's "partial" cross-document VT support (e.g. whether `@view-transition { navigation: auto }` works but types/`pagereveal` don't).
- Did not verify `@starting-style` and nested view-transition groups (`view-transition-group: contain/nearest`) support tables; nested groups are believed Chromium-first (Chrome 140-ish) but no source was retrieved.
- `popover="hint"` / `interestfor` support in Safari/Firefox not retrieved (only Interop listing).

## 2. Typography motion: variable fonts, scramble/decode, split-flap, line reveals

### Takeaway
IBM Plex Sans has had a variable `wght` (100–700) + `wdth` build since 2019, so subtle weight/width interpolation is possible without new fonts; no reliable source was found confirming a variable IBM Plex Mono. No authoritative 2025–26 critique of scramble/split-flap effects was retrieved, so "tasteful vs cliché" judgments below are inference.

### Cited Findings
- IBM Plex Sans Variable released 7 April 2019 — [Wikipedia: IBM Plex](https://en.wikipedia.org/wiki/IBM_Plex)
- Weight axis 100–700; width axis listed as 85–100 in IBM's v2 notes vs 75–100 on Google Fonts — [Google Fonts variable list](https://fonts.google.com/variablefonts), [npm @ibm/plex-sans-variable](https://npmjs.com/package/@ibm/plex-sans-variable), [Fontsource](https://fontsource.org/fonts/ibm-plex-sans/install); a variable italic also exists — [v-fonts](https://v-fonts.com/fonts/ibm-plex-sans-variable)
- NN/g: frequent animations should be shorter and more subtle; simple feedback ~100 ms, larger changes 200–300 ms, entering slightly longer than exiting — [NN/g: Animation duration](https://nngroup.com/articles/animation-duration)
- Emil Kowalski: frequency decides whether to animate; never animate keyboard-initiated, high-frequency actions; animations lose impact when everywhere — [You don't need animations](https://emilkowal.ski/ui/you-dont-need-animations), [Great animations](https://emilkowal.ski/ui/great-animations)

### Inferences
- **Variable-weight hover on contents-rail entries** (e.g. `font-variation-settings`/`font-weight` 400→500 over ~120 ms) is minimal and fits; risk: weight change reflows width — Plex is not uniform-width across weights, so reserve width (e.g. grid with invisible bold copy) or animate only on Plex Mono, which is monospaced at all weights (static fonts, so no interpolation, just discrete).
- **Text "decode" for coordinates/IDs only** (e.g. drawing number, sheet revision, or a coordinate readout settling from random digits in Plex Mono) suits the instrument metaphor if confined to numerals, run once, ≤400 ms, with `aria-label` holding the final value and reduced-motion showing the final text. Applying scramble to headings/body copy reads as a 2019–2022 portfolio trope (opinion; no source retrieved).
- **Split-flap** fits departure boards, not technical drawings — low conceptual fit.
- **Line-by-line reveals** via `view()` timelines are cheap but ubiquitous; for this site a "plotter pass" (text revealed behind a moving 1px orange scan line, echoing the existing scan band) would be more on-concept, but should be used once at most (the arrival), per frequency guidance above.

### Gaps
- No verified source on whether IBM Plex Mono has an official variable build (believed not, as of IBM Plex v6; unverified).
- No authoritative 2025–2026 design-critique source found on scramble/split-flap being clichéd.

## 3. Cursor and hover details: crosshairs, coordinate readouts, magnetic buttons, hover previews, grid snapping

### Takeaway
Custom cursors carry real accessibility cost (they ignore OS cursor-size settings) and must be gated to `(hover: hover) and (pointer: fine)`; magnetic effects are defensible only if they suggest rather than capture. For this concept, an additive crosshair/coordinate overlay that leaves the native cursor intact is the defensible version.

### Cited Findings
- "Don't use custom CSS mouse cursors" — they add usability risk; test extensively before committing — [Eric Bailey](https://ericwbailey.design/writing/dont-use-custom-css-mouse-cursors)
- OS cursor-size enlargement doesn't apply to custom cursor images, hurting low-vision users — [web.dev Learn CSS: Cursors and pointers](https://web.dev/learn/css/cursors-and-pointers)
- `hover` and `pointer` media features detect the *primary* input only; `any-pointer`/`any-hover` check all inputs; `(hover: hover) and (pointer: fine)` targets laptops/desktops — [Smashing: Guide to hover and pointer media queries](https://smashingmagazine.com/2022/03/guide-hover-pointer-media-queries) (2022, still valid), [MDN @media/pointer](https://developer.mozilla.org/docs/Web/CSS/@media/pointer)
- Magnetic cursors: force should suggest direction and never trap the pointer; don't attach listeners under `prefers-reduced-motion: reduce`; element must be complete without the effect on touch — [Motion: Introducing magnetic cursors](https://motion.dev/blog/introducing-magnetic-cursors-in-motion-cursor) (vendor), [brainy.ink glossary](https://brainy.ink/paper/glossary/magnetic-cursor) (secondary)
- Rauno Freiberg's essay argues good interactions build on real-world metaphors, interruptibility and momentum — [Invisible Details of Interaction Design](https://rauno.me/craft/interaction-design)
- Survey of cursor experiments on the web — [CodePen: Chris' Corner: Cursors (Nov 2025)](https://blog.codepen.io/2025/11/17/chris-corner-cursors)

### Inferences
- **Crosshair + coordinate readout** (thin hairlines to the page rulers + `X 0412 / Y 1288` in Plex Mono, native cursor still visible) is the most concept-aligned "jaw-drop" detail. Gate: `(hover: hover) and (pointer: fine)` + not reduced-motion; limit to the hero sheet or X-ray mode (not site-wide) so it stays a reward rather than a constant. Implementation: one `pointermove` listener, rAF-throttled, writing `--x/--y` custom properties; `transform` only. `aria-hidden` on readout. Effort: low–medium.
- **Snap-to-grid readout**: round the displayed coordinate to the blueprint grid module (e.g. 8px) — visual "snapping" of the crosshair, not the real pointer. Never move the actual pointer target.
- **Magnetic buttons**: weak fit (playful, product-y) and few CTAs on a portfolio; skip or limit to ≤4px pull on a single primary link.
- **Hover previews of projects** (floating thumbnail following cursor): common on agency portfolios; on-concept variant is a "detail view" callout anchored to the row (anchor positioning) rather than cursor-following, which also works with keyboard `:focus-visible`. Touch: show nothing on hover; the row link must stand alone.

### Gaps
- No NN/g or controlled study found specifically on crosshair/coordinate cursors or magnetic buttons; evidence is opinion/vendor material.

## 4. Theme / dark-mode transitions with personality

### Takeaway
The circular clip-path reveal from the click point via `document.startViewTransition()` is the established pattern (MDN documents it), works in all three engines for same-document transitions, and degrades to an instant swap. It is now common enough to read as a template; a concept-specific variant (e.g. a ruled "wipe" along the drawing grid, which the site already does for X-ray) is more distinctive.

### Cited Findings
- MDN's `ViewTransition` docs show using the `ready` promise to animate a circular reveal from the cursor with the Web Animations API — [MDN ViewTransition](https://developer.mozilla.org/docs/Web/API/ViewTransition)
- Pattern: capture click coords into a custom property, animate `clip-path: circle()` on `::view-transition-new(root)` to radius ≈ `max(100vw,100vh)*sqrt(2)`, clean up on `finished` — [DEV: modern dark mode](https://dev.to/renekaesler/a-modern-approach-of-implementing-dark-mode-20f8)
- Feature-detect `document.startViewTransition`; otherwise swap instantly — demos by [Jhey Tompkins](https://codepen.io/jh3y/pen/MWzdvwL), [Adam Argyle](https://codepen.io/argyleink/pen/NWZZPLZ)
- Default view transition is a root cross-fade — [W3C CSS View Transitions L1](https://www.w3.org/TR/css-view-transitions/)

### Inferences
- Since X-ray mode already uses a grid-shutter clip-path, a theme toggle should share that vocabulary but differ in type (use `types: ['theme']` with `:active-view-transition-type(theme)`) — e.g. ink "plotted" left-to-right by a single orange scan line, or a diagonal hatch fill — so both remain distinguishable.
- Under `prefers-reduced-motion: reduce`, skip the view transition (direct swap) or use a ≤150 ms cross-fade.
- Toggle personality: label as a drawing-standard term ("PAPER / BLUEPRINT" or "POSITIVE / NEGATIVE") rather than sun/moon icons — on-concept and low effort.

### Gaps
- No usability evidence found on whether theatrical theme transitions annoy repeat users; frequency guidance (Kowalski, NN/g above) implies keep it short (~400–600 ms).

## 5. Sound design and haptics

### Takeaway
Web UI sound is acceptable only as strictly opt-in, off-by-default, with visual equivalents. The Vibration API remains Blink-only (Chrome/Android); WebKit opposes it and iOS Safari does not support it, so haptics are effectively Android-only and not worth building for this site.

### Cited Findings
- Josh Comeau's `use-sound` hook (built for his blog) includes a "Sound and accessibility" section acknowledging "not all users will appreciate it" — [joshwcomeau.com](https://joshwcomeau.com/react/announcing-use-sound-react-hook/)
- Guidance: sounds must never autoplay without consent; users must be able to opt out; persistent on/off toggle — [Yale Usability: Sound](https://usability.yale.edu/web-accessibility/articles/sound), [LogRocket: use-sound](https://blog.logrocket.com/rethinking-audio-feedback-usesound-hook)
- WCAG technique G171: play sounds only on user request — [W3C G171](https://www.w3.org/TR/WCAG20-SCRIPT-TECHS/G171.html)
- "Every audio cue must have a visual equivalent; sound never replaces visual feedback" — [userinterface-wiki: Sounds on the web](https://www.mintlify.com/raphaelsalaja/userinterface-wiki/audio/sounds-on-the-web) (secondary)
- Microsoft Research CHI 2022 paper on interactive sound design for auditory websites — [Microsoft Research](https://www.microsoft.com/en-us/research/?p=834016)
- Vibration API is implemented in a single engine (Blink); WebKit has not shipped it and opposes it — [W3C Vibration implementation report](https://w3c.github.io/vibration/reports/implementation.html), [web-features explorer: limited availability](https://web-platform-dx.github.io/web-features-explorer/features/vibration)
- Caniuse lists iOS Safari unsupported through 26.5 — [caniuse vibration](https://caniuse.com/vibration); one unverified MDN BCD issue claims it works on iOS — [mdn/browser-compat-data #29166](https://github.com/mdn/browser-compat-data/issues/29166) (unconfirmed)
- Discussion of why the web deliberately lacks native-grade haptics — [Software Mansion blog](https://swmansion.com/blog/haptic-feedback-on-the-web-why-the-web-deliberately-refuses-to-be-as-tactile-as-native-apps)

### Inferences
- If sound is added: one ~30–60 ms soft "pen click"/"plotter tick" on the X-ray toggle only, via Web Audio (synthesised, no asset, no dependency), behind an opt-in "AUDIO: OFF" switch in the title block; respect a persisted preference. Fit: moderate; risk of gimmick is high for a recruiter audience. Low priority.
- Haptics: skip.

### Gaps
- No NN/g article on web UI sound was retrieved; no quantitative user-acceptance data found.
- Did not verify claims about iOS Safari `<input type="checkbox" switch>` producing system haptics (a known workaround used by some libraries).

## Cross-cutting: reduced motion, performance, effort summary

### Takeaway
All recommended effects can be CSS-first with no new dependencies; gate every motion effect on `prefers-reduced-motion: no-preference` and pointer effects on `(hover: hover) and (pointer: fine)`, and use `@supports` for Chromium-only features.

### Cited Findings
- Durations: 100 ms feedback, 200–300 ms larger changes, shortest non-jarring time — [NN/g](https://nngroup.com/articles/animation-duration)
- Scroll-driven animations compositor-threaded in Safari 26.4+ — [WebKit 26.4](https://webkit.org/blog/17862/webkit-features-for-safari-26-4/)
- Progressive enhancement: `interpolate-size` jumps instantly without support — [Chrome for Developers](https://developer.chrome.com/docs/css-ui/animate-to-height-auto)

### Inferences (catalogue ranking for this site)
| Technique | Concept fit | Support | Effort | Main risk |
|---|---|---|---|---|
| Dimension lines drawn by `view()` timeline per section | Very high | All 3 (FF 159+) | Low | Overuse; keep one per section |
| Anchored leader-line callout notes on balloons (anchor pos + `@starting-style`) | Very high | All 3 (FF 147+) | Low–med | Engine inconsistencies (Interop reliability area) |
| Crosshair + coordinate readout, snapped to grid (fine pointer only) | High | Universal JS | Low–med | Gimmick if site-wide; keep native cursor |
| VT types to separate X-ray / theme / nav choreography | High | All 3 same-doc | Low | Firefox cross-doc partial |
| Scroll progress ruler on contents rail via `scroll()` | High | All 3 | Low | none notable |
| Stuck-state rail/header via scroll-state queries | Medium | Chromium only | Low | Needs fallback |
| Numeral-only decode on drawing no./revision | Medium | Universal | Low | Cliché if applied to prose |
| Smooth `<details>` via `interpolate-size` | Medium | Chromium only | Trivial | none (snaps elsewhere) |
| Circular theme reveal | Low–medium (generic) | All 3 | Low | Template feel |
| Magnetic buttons | Low | Universal JS | Low | Gimmick, motion sensitivity |
| UI sound (opt-in) | Low–medium | Universal | Low | Annoyance |
| Haptics | Low | Android only | Low | No iOS |

### Gaps
- No measured perf data comparing CSS scroll timelines vs JS in Firefox 159.
