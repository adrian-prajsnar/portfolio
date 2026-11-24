# Cutting-edge web platform features (CSS/HTML/JS) for a static design-document portfolio — support as of 2026-11-23

Research date: 2026-11-23. Scope: native features only (no heavy libraries) for an Astro 7 static, Tailwind 4, MDX site styled as an engineering design document / blueprint. The site already uses cross-document VTs, a same-document clip-path VT for "X-ray" mode, IntersectionObserver scroll-step diagrams, and a PerformanceObserver Web Vitals ledger. Prior notes in `Standout portfolio website concepts/technical_feasibility.md` cover basic VT, scroll-driven, anchor and popover status and are not repeated here.

**Method and data sources (read this first):**
- Per-browser versions come from two machine-readable datasets pulled live on 2026-11-23:
  - **webstatus.dev API**, which gives the web-features Baseline status and dates. All 1,235 features were downloaded from [api.webstatus.dev/v1/features](https://api.webstatus.dev/v1/features). Human-readable pages are at `https://webstatus.dev/features/<feature_id>`.
  - **MDN browser-compat-data (BCD) v8.1.10**, timestamp 2026-11-19, for exact sub-feature keys — [unpkg @mdn/browser-compat-data data.json](https://unpkg.com/@mdn/browser-compat-data/data.json).
- The web.dev monthly posts were fetched, but their text is mostly cut off by badge markup, so they serve only as confirmation.
- **Current stable releases on 2026-11-23 (from BCD browser data):**
  - Chrome 158 (2026-11-17)
  - Edge 157 (2026-11-05)
  - Safari 27.2 (2026-10-26)
  - Firefox 160 (2026-11-10)
  - **Safari 27.3 is still beta.** **Firefox 161 is beta and scheduled for 2026-11-24 (tomorrow).** Anything marked "Sf 27.3" or "Fx 161" below is **not yet in a stable release**.
- Where webstatus.dev and BCD/web.dev disagree, both are listed. webstatus "feature groups" often include stragglers (sub-features), which can make a feature read "limited" even when the core is everywhere.
- Items marked **[bg]** come from prior knowledge and were not re-verified this session. Treat them as lower confidence.

Notation: Cr = Chrome, Ed = Edge, Sf = Safari (desktop/iOS identical unless noted), Fx = Firefox. "—" = not supported in stable.

---

## 1. Scroll-linked animation family: scroll-driven animations, scroll-triggered animations, scroll-state container queries

### Takeaway
Scroll-driven animations (`animation-timeline: scroll()/view()`, `animation-range`) have been **Baseline Newly available since 2026-10-27** (Firefox 159). They are now the default way to tie blueprint "drawing" effects to scroll with zero JS. Scroll-triggered animations (`timeline-trigger`/`animation-trigger`) and scroll-state queries (`stuck`/`snapped`/`scrollable`/`scrolled`) are **Chromium-only**, so use them only as progressive enhancements.

### Cited Findings
- **Scroll-driven animations:**
  - Support: Cr/Ed 115, Sf 26, Fx 159. Baseline Newly available, low date 2026-10-27 — [webstatus.dev: scroll-driven-animations](https://webstatus.dev/features/scroll-driven-animations). BCD agrees: `animation-timeline` (scroll/view), `animation-range`, `scroll-timeline` and `view-timeline` are all Cr 115 / Sf 26 / Fx 159 — [BCD 8.1.10](https://unpkg.com/@mdn/browser-compat-data/data.json)
  - web.dev: "With support in Chrome, Safari, and now Firefox 159, scroll-driven animations are Baseline Newly available." — [web.dev: New to the web platform in October 2026](https://web.dev/blog/web-platform-10-2026)
- **Scroll-triggered animations:**
  - Support: Cr/Ed 146 only. Sf and Fx have none. Status: limited — [webstatus.dev: scroll-triggered-animations](https://webstatus.dev/features/scroll-triggered-animations). BCD marks `animation-trigger` and `timeline-trigger-name` as Cr 146, experimental — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
  - Shipping-version conflict: the Chrome blog (Dec 12, 2025, Bramus) said Chrome 145, but the Chrome 146 release notes (stable 2026-03-10) list the feature — [Chrome blog: scroll-triggered animations](https://developer.chrome.com/blog/scroll-triggered-animations); [Chrome 146 release notes](https://developer.chrome.com/release-notes/146)
  - **Syntax**, per the Chrome blog — [Chrome blog](https://developer.chrome.com/blog/scroll-triggered-animations):
    - Trigger shorthand: `timeline-trigger: --t view() contain 15% contain 85% / entry 100% exit 0%`, i.e. activation range, then an optional active range after the slash. The default range is `cover`.
    - Attaching an animation: `animation-trigger: --t play-forwards play-backwards`. The first action runs on activate, the second on deactivate.
    - Repeated components: `trigger-scope: --t | all`.
  - **Gotchas** from the same post:
    - The active range must encompass the activation range.
    - Trigger names are global, and the last declaration wins, so use `trigger-scope` when one rule matches many elements.
    - The trigger and the animated element can differ.
    - The demo uses an IntersectionObserver fallback.
- **Scroll-state container queries:** Cr/Ed only. Sf and Fx have none.
  - BCD lists `@container scroll-state()` at Cr 133 (experimental) — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json). webstatus lists the feature group at Cr 144 — [webstatus.dev: container-scroll-state-queries](https://webstatus.dev/features/container-scroll-state-queries).
  - The version difference is probably because a later state (e.g. `scrolled`) was added to the group. That is an inference, not verified.
- Scroll snap is an Interop 2026 focus area, and so are scroll-driven animations — [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt)
- **Related scroll features, all Chromium-only** — [webstatus.dev](https://api.webstatus.dev/v1/features):
  - `scroll-snap-type: pair`: Cr 156.
  - Scroll snap events (`scrollsnapchange`/`scrollsnapchanging`): Cr 129.
  - `scrollend` has been Baseline Newly available since 2025-12-12 (Sf 26.2).

### Inferences
- **Creative ideas, scroll-driven (Baseline):**
  1. **"Pen-plotter" diagrams.** Draw SVG system diagrams with `stroke-dashoffset` keyed to `animation-timeline: view()`, with `animation-range: entry 10% cover 50%`. Lines, then dimension arrows, then labels, staggered via `animation-range` offsets or `sibling-index()` (section 5). This can replace part of the existing IntersectionObserver step logic for purely visual progress. Keep IO for step *state* such as ARIA/captions.
  2. **Drafting-ruler reading progress.** A fixed top or margin "scale bar" with tick marks fills via `animation-timeline: scroll(root)`. Pair it with a "Sheet 3 of 7" counter (CSS counters plus discrete steps).
  3. **Revision cloud / title-block reveal.** A margin "REV B" revision cloud scales in as each section enters. Section numbers "ink in" (opacity + `font-weight` axis, see section 6).
- **Scroll-triggered (Cr only):** use it for one-shot "stamp" effects that should *play once at a threshold* rather than scrub. Examples: an "APPROVED" rubber-stamp on a project card, or a "CHECKED BY" initials stamp. In Safari and Firefox the element is simply visible, or the existing IO handles it.
- **Scroll-state (Cr only):** a sticky title block (drawing-sheet header) that collapses to a compact strip when `scroll-state(stuck: top)` and gains a hairline rule. A `scrollable` query can show "scroll →" hints on overflow tables (BOMs) only when they actually overflow.
- **Fallback strategy:**
  - Wrap scroll-driven rules in `@supports (animation-timeline: view())`, and author the *final* state as the default so unsupported browsers show finished drawings.
  - Wrap all motion in `@media (prefers-reduced-motion: no-preference)`.
  - Detect triggers with `@supports (timeline-trigger: --t view())` **[bg: syntax-based @supports should work for any parsed property; not tested]**.
  - Use `@container scroll-state(...)` blocks as pure enhancement. Unsupported browsers ignore the whole block.
- **Gotchas:**
  - **[bg]** The `animation` shorthand resets `animation-timeline`, so declare `animation-timeline` *after* the shorthand.
  - **[bg]** Firefox needs a non-zero or auto `animation-duration` in some cases. Set `animation-duration: auto` explicitly for scroll-driven animations to be safe.
  - **[bg]** `view()` resolves against the nearest scroll container. An ancestor with `overflow: hidden/auto`, common in Tailwind layouts, silently changes the timeline. Use `overflow: clip` where you only need clipping.
  - The earlier note's Firefox support thread reports inconsistent `view()` behaviour, so test Fx 159+ explicitly.
  - If Lenis is ever added, CSS timelines follow its interpolated scroll. It isn't in the current stack.

### Gaps
- I could not verify which scroll-state states (`stuck`, `snapped`, `scrollable`, `scrolled`) shipped in which Chrome version. BCD has a single key.
- No Safari or Firefox position on scroll-triggered animations was retrieved this session.

---

## 2. View Transitions Level 2: view-transition-class, types, match-element, element-scoped/nested transitions, pageswap/pagereveal

### Takeaway
Most of VT Level 2 is now **cross-browser for same-document transitions**:
- `view-transition-class`: Baseline 2025-10-14.
- Types (`:active-view-transition-type`, `startViewTransition({types})`): Baseline 2026-01-13.
- `view-transition-name: match-element`: Cr 137 / Sf 18.4 / Fx 144.

The **cross-document** parts (`@view-transition { types }`, `pageswap`/`pagereveal`) are still missing from stable Firefox. **Element-scoped** `element.startViewTransition()` and nested `view-transition-group` are Chrome-only.

### Cited Findings
- **`view-transition-class`:** Cr/Ed 125, Sf 18.2, Fx 144. Baseline Newly available, 2025-10-14 — [webstatus.dev: view-transition-class](https://webstatus.dev/features/view-transition-class)
- **Active view transition / types:**
  - "Active view transition": Cr 125, Sf 18.2, Fx 147. Baseline Newly available, 2026-01-13 — [webstatus.dev: active-view-transition](https://webstatus.dev/features/active-view-transition)
  - BCD: `:active-view-transition-type()` is Cr 125 / Sf 18.2 / Fx 147. `document.startViewTransition` options parameter (`{update, types}`) is Cr 125 / Sf 18.2 / Fx 147 — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **`view-transition-name: match-element`:** Cr 137, Sf 18.4, Fx 144 — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json). No separate webstatus entry was found, but all three engines ship it.
- **Cross-document:**
  - `@view-transition` (including the `navigation` and `types` descriptors): Cr 126, Sf 18.2, **Fx "preview" (Nightly only)** — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json). webstatus: cross-document view transitions Cr 126 / Sf 18.2 / Fx — (limited) — [webstatus.dev: cross-document-view-transitions](https://webstatus.dev/features/cross-document-view-transitions)
  - Conflict: the earlier note cited caniuse as "Firefox 144–163 partial". BCD says not in stable Firefox. Treat Firefox as **no cross-document VT** in production.
- **`pageswap` / `pagereveal`:** `pageswap` Cr 124, Sf 18.2 (partial). `pagereveal` Cr 123, Sf 18.2. Fx Nightly only — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **Element-scoped view transitions:**
  - `Element.startViewTransition()` is Cr 147, experimental. Sf and Fx have none — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json); [webstatus.dev: view-transitions-element-scoped](https://webstatus.dev/features/view-transitions-element-scoped)
  - Chrome 147 "enables concurrent and nested view transitions". Transitions with different scopes can run simultaneously.
  - During the transition the scope root gets `contain: layout` and `view-transition-scope: all`, and `::view-transition-group-children()` clips if the root clips overflow. It also fixes z-index problems with `position: fixed` content — [Chrome blog: element-scoped view transitions](https://developer.chrome.com/blog/element-scoped-view-transitions); [Chrome docs guide](https://developer.chrome.com/docs/css-ui/view-transitions/element-scoped-view-transitions)
- **Nested view-transition groups:** the `view-transition-group` property (`nearest`/`contain`/`normal`) is Cr 140 only, experimental — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **`:navigation-source`** (a new pseudo-class): Cr 156 only — [webstatus.dev: navigation-source](https://webstatus.dev/features/navigation-source). **[bg/unverified]** It appears to target the element (e.g. the link) that initiated a navigation, which would be useful for VT source styling. Not verified.
- View transitions are an Interop 2026 focus area — [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt). Which sub-features are in scope (e.g. cross-document in Firefox) was not verified.

### Inferences
- **Creative ideas:**
  1. **Direction-aware "sheet flip".**
     - In browsers with cross-document VT (Chromium, Safari), set types in `pageswap`/`pagereveal` from `navigation.activation.from` vs `entry` index, or use URL depth.
     - Use `forward` → the new sheet slides in from the right like turning a drawing set; `back` → the reverse; `up` → zoom-out to an "index sheet".
     - Style with `html:active-view-transition-type(forward) ::view-transition-old(root) {…}`.
     - Same-document X-ray mode can pass `types: ['xray-on']` / `['xray-off']` so the circle wipe expands or contracts from the click point. The same type selectors also work in Fx 147+.
  2. **`view-transition-class` + `match-element` for "exploded assembly" layouts.** Give every BOM/spec-table row `view-transition-name: match-element; view-transition-class: part`. One set of `::view-transition-group(*.part)` keyframes then animates every row when the user toggles sort, filter, or "exploded view" density. No per-item names in Astro templates, and no GSAP Flip needed for simple reorders. GSAP Flip stays useful for Firefox-identical behaviour or complex staggering.
  3. **Element-scoped (Cr 147):** run a *local* transition inside a single figure, e.g. switching a diagram between "logical" and "physical" views, while the rest of the page stays interactive and a concurrent page-level VT is unaffected. Feature-detect with `'startViewTransition' in Element.prototype`. Otherwise fall back to `document.startViewTransition` or no animation.
- **Fallback:**
  - Feature-detect `document.startViewTransition`, and wrap type usage in `try {…}`. Old engines threw on an object argument **[bg]**, so check `typeof ViewTransition !== 'undefined' && 'types' in ViewTransition.prototype` **[bg]**.
  - Firefox gets plain navigations for MPA.
  - Respect reduced motion with `@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation: none } }`.
- **Gotchas:**
  - `view-transition-name` values must be unique per document at snapshot time, and duplicates abort the transition **[bg]**.
  - `match-element` names are not stable across documents, so **use it only for same-document transitions**. Cross-document morphs still need explicit names (the existing CSS-var approach) **[bg]**.
  - `pagereveal` listeners must be registered before first render: a classic inline script in `<head>`, not a deferred module **[bg]**. Astro's bundled `<script>` is a module, so use `is:inline`.
  - Add `<link rel="expect" href="#main" blocking="render">` to keep the hero from snapshotting before it renders **[bg]**. Use it sparingly, because it can delay LCP.

### Gaps
- I could not confirm what Firefox's caniuse "partial" covers, or when Firefox plans to ship cross-document VT in stable. BCD only says "preview".
- `:navigation-source` semantics were not verified against a primary doc.

---

## 3. Anchor positioning, anchor-size, position-try, anchored container queries

### Takeaway
The core of CSS anchor positioning (`anchor-name`, `position-anchor`, `anchor()`, `anchor-size()`, `position-area`, `position-try-fallbacks`) is in **all three engines** (Cr 125–129, Sf 26, Fx 147). That makes it safe for annotation callouts and footnotes. webstatus still labels the whole group "limited" because of later sub-features. Anchored container queries (`@container anchored(fallback: …)`) are **Chrome 143 only**.

### Cited Findings
- **BCD:**
  - `anchor-name`: Cr 125 / Sf 26 / Fx 147.
  - `anchor()`: Cr 125 / Sf 26 / Fx 147.
  - `anchor-size()`: Cr 125 / Sf 26 / Fx 147.
  - `position-area`: Cr 129 / Sf 26 / Fx 147. Logical/physical single keywords are Fx 148.
  - `position-try-fallbacks` (incl. `flip-block`, `flip-inline`): Cr 128 / Sf 26 / Fx 147. `flip-x`/`flip-y` are Cr 144 / Sf 26.2 / Fx 147.
  - `position-anchor: auto`: Cr 127 / Sf 26 / Fx 147. `position-anchor: normal`: Cr 151 / Sf 27 / Fx 151.
  - Not in Firefox: animatable `anchor()`/`anchor-size()` (Cr 125 / Sf 26 / Fx no) and `anchor-name` "position_after_layout" (Cr 144 / Sf 27 / Fx no) — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **webstatus `anchor-positioning`:** limited, Cr 157 / Sf 27 / Fx —. Also listed: anchor positioning animations (Cr 125 / Sf 26 / Fx —) and anchor positioning transforms (Cr 144 / Sf 27 / Fx —) — [webstatus.dev: anchor-positioning](https://webstatus.dev/features/anchor-positioning)
- **Conflict:** web.dev (Jan 2026) called anchor positioning Baseline Newly available with Firefox 147 — [web.dev: January 2026](https://web.dev/blog/web-platform-01-2026). webstatus now shows "limited" because the group expanded to include newer keys. **Inference:** the core is interoperable, while newer bits such as anchored transforms and animated anchors are not.
- **Anchor position container queries:** Cr/Ed 143 only — [webstatus.dev: container-anchor-position-queries](https://webstatus.dev/features/container-anchor-position-queries); BCD `@container` anchor_position_queries Cr 143, experimental — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- Anchor positioning is an Interop 2026 focus area — [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt)

### Inferences
- **Creative ideas:**
  1. **Drawing callouts / leader lines.** In MDX, a `<Callout for="cache-layer">` component renders a small balloon label ("⑦ CACHE — see §4.2") anchored to a diagram part with `position-area: top span-right` and `position-try-fallbacks: flip-block, flip-inline`. Draw the leader line as a pseudo-element sized with `anchor()` insets between the label and the anchor. This is classic engineering-drawing "balloon" numbering with no JS positioning.
  2. **Margin footnotes / side notes** (Tufte-style), anchored to their reference marks in the body text. On narrow screens `position-try` falls back to below the paragraph, or a popover handles it (section 4).
  3. **Dimension lines.** Use `anchor-size(width)` to size a "⟵ 1200 px ⟶" dimension annotation to exactly match a figure's width. With anchored container queries (Cr 143), flip the arrowhead or the text side when the fallback position activates.
- **Fallback:**
  - `@supports (anchor-name: --a)` for the anchored layout. Otherwise render callouts inline or as a numbered legend list below the figure, which is semantically better anyway.
  - The numbered legend should exist in the DOM for screen readers regardless. Anchored labels can be `aria-hidden` duplicates, or the real labels referenced by `aria-describedby`.
- **Gotchas:**
  - Anchor names are tree-scoped and global. Repeated components need `anchor-scope` **[bg: anchor-scope support not checked in BCD this session]**.
  - The anchor must come before the positioned element in layout order or be in a containing-block-compatible position **[bg]**.
  - Don't animate anchors in Firefox, since animatable `anchor()` isn't there.

### Gaps
- `anchor-scope` per-browser support was not queried.
- I did not verify whether Tailwind 4 has utilities for anchor positioning. Assume raw CSS / arbitrary properties.

---

## 4. Popover, popover="hint", interest invokers, invoker commands, customizable select, dialog closedby

### Takeaway
- **Baseline:** `popover` (2025-01-27) and **invoker commands** (`command`/`commandfor`, 2025-12-12).
- **Not yet in all engines:**
  - `popover="hint"`: Cr 151 + Fx 153, Safari only in 27.3 beta.
  - `<dialog closedby>`: Cr 134 + Fx 141, Safari 27.3 beta.
  - Customizable `<select>` (`appearance: base-select`): Cr 135 + Sf 27, Fx behind a flag.
  - Interest invokers (`interestfor`): Chromium only.
- All degrade gracefully when built as enhancements.

### Cited Findings
- **Popover:** Cr 116, Sf 17 (iOS 18.3), Fx 125. Baseline Newly available, 2025-01-27 — [webstatus.dev: popover](https://webstatus.dev/features/popover)
- **Invoker commands:** Cr/Ed 135, Sf 26.2, Fx 144. Baseline Newly available, 2025-12-12 — [webstatus.dev: invoker-commands](https://webstatus.dev/features/invoker-commands). `command="request-close"`: Cr 139 / Sf 26.2 / Fx 144 — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **`popover="hint"`:**
  - BCD: Cr 151 / Sf 27.3 (beta) / Fx 153 — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json). webstatus: Cr 151, Fx 153, Sf —, limited — [webstatus.dev: popover-hint](https://webstatus.dev/features/popover-hint)
  - Possible conflict **[bg]**: I recall `popover="hint"` shipping in Chrome 133 (early 2025). BCD/webstatus now say Cr 151, which may reflect a re-ship or a spec change. Treat Cr 151 as the authoritative current figure.
  - When Safari 27.3 ships, hint becomes Baseline.
- **Interest invokers (`interestfor`):** BCD `button.interestfor` Cr 142, experimental, Sf/Fx none — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json). webstatus "interest-invokers" is Cr/Ed 149, limited — [webstatus.dev: interest-invokers](https://webstatus.dev/features/interest-invokers). The version difference is probably because the group includes later pieces (e.g. CSS `interest-delay`). Not verified.
- **Customizable `<select>`:**
  - webstatus: Cr/Ed 135, Sf 27, Fx —, limited — [webstatus.dev: customizable-select](https://webstatus.dev/features/customizable-select). BCD `appearance: base-select`: Cr 135 / Sf 27 / **Fx 149 behind a flag** — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
  - Firefox 153 added the parser change ("all nested elements can be parsed into the DOM inside `<select>`") — [web.dev: July 2026](https://web.dev/blog/web-platform-07-2026)
- **`<dialog closedby>`:** Cr 134, Fx 141, Sf 27.3 (beta). webstatus: limited — [webstatus.dev: dialog-closedby](https://webstatus.dev/features/dialog-closedby); [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json). `dialog.requestClose()` is Baseline Newly available, 2025-05-27 — [webstatus.dev: requestclose](https://webstatus.dev/features/requestclose)
- `:open` pseudo-class: Baseline Newly available, 2026-05-11 (Cr 133, Sf 26.5, Fx 136) — [webstatus.dev: open-pseudo](https://webstatus.dev/features/open-pseudo)
- "Dialogs and popovers" is an Interop 2026 focus area. WebKit names `closedby` as part of it — [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt); [9to5Mac on WebKit's Interop 2026 post](https://9to5mac.com/2026/02/12/apples-webkit-team-outlines-browser-interoperability-priorities-for-2026/)
- **`focusgroup`** (arrow-key navigation within a group): Cr/Ed 150 only — [webstatus.dev: focusgroup](https://webstatus.dev/features/focusgroup)

### Inferences
- **Creative ideas:**
  1. **"Spec reference" hover cards.** Links like `[REQ-014]` or `[ADR-3]` in MDX get `interestfor="ref-adr3"` and a `popover="hint"` card styled as a cropped excerpt of that spec sheet, anchored with section 3.
     - Chromium: hover/focus opens it.
     - Elsewhere: the link still navigates, and a `popovertarget` toggle button can be added.
     - Zero JS in every case.
  2. **Command palette / "Drawing index" dialog** with `command="show-modal" commandfor="index"` (Baseline, no JS for opening). Add `closedby="any"` for light-dismiss where supported. In Safari < 27.3, Esc still closes a modal dialog.
  3. **Custom `<select>` for "Revision" / "View" pickers.** A "REV A / REV B / REV C" picker or "Sheet size A4/A3" toggle styled as a drawing-title-block field, with `<option>` content containing small SVG glyphs and `::picker(select)` animated via `@starting-style`. Firefox gets the native select, which is still functional.
- **Fallback:**
  - Popovers/dialogs: native-only behaviour. Unsupported attributes are ignored.
  - `interestfor`: always pair it with a click path, since touch and keyboard users still need access.
  - Custom select: it *is* the fallback, because unsupported engines render a normal select.
  - For `command`/`commandfor`, Baseline is recent (Dec 2025). Optionally add a tiny click handler polyfill for Safari < 26.2 and Fx < 144.
- **Gotchas:**
  - `popover="hint"` closes other hints but not `auto` popovers, while opening an `auto` popover closes hints **[bg]**.
  - `interestfor` on touch uses long-press **[bg]**, and is easy to discover poorly.
  - Customizable select needs `appearance: base-select` on **both** `select` and `select::picker(select)` **[bg]**.
  - Top-layer elements cause no CLS, which helps the CLS budget.

### Gaps
- The `popover="hint"` Chrome-version discrepancy (133 vs 151) was not resolved with a primary Chrome source.
- The Safari 27.3 release date is unknown. It is beta as of 2026-11-23.

---

## 5. Motion primitives: @starting-style, transition-behavior: allow-discrete, interpolate-size / calc-size(), linear() easing, sibling-index()/sibling-count(), random(), progress(), typed arithmetic

### Takeaway
- **Baseline and ready:**
  - `@starting-style` and `transition-behavior` (Baseline 2024).
  - `linear()` easing (Baseline *Widely* since 2026-06-11).
  - `sibling-index()`/`sibling-count()` (Baseline Newly available 2026-08-18).
  - `progress()` (Baseline 2026-09-01).
- **About to be Baseline:** `random()` (Cr 156, Sf 26.2, Fx 161 out 2026-11-24, per BCD).
- **Chromium only:** `interpolate-size`/`calc-size()` (animate to `height: auto`).

### Cited Findings
- **`@starting-style`:** Cr 117 / Sf 17.5 / Fx 129. Baseline 2024-08-06 — [webstatus.dev: starting-style](https://webstatus.dev/features/starting-style)
- **`transition-behavior`:** Cr 117 / Sf 17.4 / Fx 129. Baseline 2024-08-06 — [webstatus.dev: transition-behavior](https://webstatus.dev/features/transition-behavior)
  - **BCD gotcha:** transitionable `display` and `content-visibility` are Cr 117 / Sf 18 / **Fx no**, and Firefox's `transition-behavior` is marked partial — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **`linear()` easing:** Cr 113 / Sf 17.2 / Fx 112. Baseline Widely available, 2026-06-11 — [webstatus.dev: linear-easing](https://webstatus.dev/features/linear-easing)
- **`interpolate-size`:** Cr 129 only. BCD shows Sf "preview" — [webstatus.dev: interpolate-size](https://webstatus.dev/features/interpolate-size); [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json). **`calc-size()`:** Cr 129 only — [webstatus.dev: calc-size](https://webstatus.dev/features/calc-size)
- **`sibling-count()` / `sibling-index()`:** Cr 138, Sf 26.2, Fx 154. Baseline Newly available, 2026-08-18 — [webstatus.dev: sibling-count](https://webstatus.dev/features/sibling-count); [web.dev: August 2026](https://web.dev/blog/web-platform-08-2026)
- **`random()`:**
  - BCD: Cr 156, Sf 26.2, Fx 161 (beta, scheduled release 2026-11-24). `element-scoped`/`property-scoped` variants are Cr preview only — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
  - web.dev: "Chrome 156 adds support for the random() CSS function." — [web.dev: October 2026](https://web.dev/blog/web-platform-10-2026)
  - **Conflict:** the webstatus `random-function` entry lists no browsers (likely a stale grouping) — [webstatus.dev: random-function](https://webstatus.dev/features/random-function)
- **`progress()`:** Cr 138, Sf 26, Fx 155. Baseline Newly available, 2026-09-01 — [webstatus.dev: progress-function](https://webstatus.dev/features/progress-function); [web.dev: September 2026](https://web.dev/blog/web-platform-09-2026)
- **CSS typed arithmetic** (e.g. dividing lengths to get unitless numbers): Baseline Newly available with Fx 158 (Cr 140, Sf 26.x) — [web.dev: October 2026](https://web.dev/blog/web-platform-10-2026)
- **`@property` (registered custom properties):** Cr 85, Sf 16.4, Fx 128. Baseline 2024-07-09 — [webstatus.dev: registered-custom-properties](https://webstatus.dev/features/registered-custom-properties)

### Inferences
- **Creative ideas:**
  1. **Zero-JS staggered "parts list".** `animation-delay: calc(sibling-index() * 40ms)` on BOM rows, tech-stack chips, and timeline entries. Combined with scroll-driven `view()`, rows "print" in sequence like a plotter. `sibling-count()` can also lay out radial "gear" diagrams: `rotate: calc(360deg / sibling-count() * sibling-index())`.
  2. **Hand-drafted imperfection with `random()`.** Tiny per-element rotation (±0.4°) on "sticky-note" review comments and "stamp" marks, or jitter on sketch-mode line dashes. Use it in the X-ray mode to make each element look hand-inked. Guard it with `@supports (rotate: random(-1deg, 1deg))` **[bg: syntax per spec; exact accepted grammar not verified]**.
  3. **Spring physics without GSAP.** Generate a `linear()` spring or bounce curve, e.g. with Jake Archibald's linear() generator **[bg]**, for X-ray toggle, popover entry and card hover. Combine with `@starting-style` and `allow-discrete` for popovers/dialogs that "unfold" like a folded drawing sheet.
  - Also: `@property --sweep { syntax: '<angle>' }` animating a conic-gradient "progress ring" around the Web Vitals ledger numbers.
- **Fallback:**
  - `sibling-index()`: unsupported → the declaration is invalid → no delay (everything appears together). Acceptable.
  - `interpolate-size: allow-keywords` on `:root` is a one-liner progressive enhancement for `<details>` accordions (Chromium animates, others snap).
- **Gotchas:**
  - Firefox can't transition `display`, so popover exit animations snap closed in Firefox. Entry animations via `@starting-style` still work.
  - `random()` values are fixed per element/property at computed-value time by default, not per frame **[bg]**. Fine for "jitter", wrong for "flicker".
  - Avoid `random()` in layout-affecting properties, because it can cause CLS if values change across style recalcs **[bg]**.

### Gaps
- I did not verify whether Tailwind 4's Lightning CSS pass preserves or minifies `random()`, `sibling-index()`, `if()`, or `@function` correctly. Test the build output.
- The exact `random()` grammar shipped in each engine was not verified beyond the BCD sub-keys.

---

## 6. Typography: Custom Highlight API, ::search-text, text-box-trim, text-wrap balance/pretty, hanging-punctuation, initial-letter, variable fonts (IBM Plex Sans)

### Takeaway
- **Baseline:**
  - Custom Highlight API (2026-03-24, with Firefox 149's `::highlight()`).
  - `text-box-trim`/`text-box-edge` (Firefox 154, Aug 2026, per web.dev and BCD; webstatus disagrees).
  - `text-wrap: balance` (Baseline Widely since 2026-11-13).
- **Not in Firefox:** `text-wrap: pretty`, `initial-letter` (Firefox also lacks `hanging-punctuation`).
- **Safari only:** `hanging-punctuation`.
- **Chrome only:** `::search-text`.
- **IBM Plex Sans on Google Fonts is variable** with `wght` 100–700 **and** `wdth` 75–100. IBM Plex Mono and Serif have **no** variable axes on Google Fonts.

### Cited Findings
- **Custom highlights:**
  - webstatus: Cr 105, Sf 17.2, Fx 149. Baseline Newly available, 2026-03-24 — [webstatus.dev: highlight](https://webstatus.dev/features/highlight)
  - BCD: `Highlight` API is Fx 140, but `::highlight()` is Fx 149 — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
  - Custom highlights are an Interop 2026 focus area — [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt)
  - "Custom highlights from point" (`highlightsFromPoint()`): Cr 140, Fx 150, Sf — — [webstatus.dev: highlightsfrompoint](https://webstatus.dev/features/highlightsfrompoint)
- **`::search-text`** (style find-in-page matches): Cr 144 only, experimental — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **`text-box-trim` / `text-box-edge`:**
  - BCD: Cr 133, Sf 18.2, Fx 154. `ideographic` edges are Fx-only. Trimming on inline elements is Fx 154 / Sf 26.5 partial / Cr no — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
  - web.dev: Firefox 154 makes "the `text-box` properties … now Baseline Newly available" — [web.dev: August 2026](https://web.dev/blog/web-platform-08-2026)
  - **Conflict:** webstatus `text-box` still shows Fx — / limited — [webstatus.dev: text-box](https://webstatus.dev/features/text-box)
- **`text-wrap`:**
  - `text-wrap: balance`: Baseline Widely available, 2026-11-13 (Cr 114, Sf 17.5, Fx 121) — [webstatus.dev: text-wrap-balance](https://webstatus.dev/features/text-wrap-balance)
  - `text-wrap: pretty`: Cr 117, Sf 26, Fx — — [webstatus.dev: text-wrap-pretty](https://webstatus.dev/features/text-wrap-pretty)
- **`hanging-punctuation`:** Safari only (webstatus: Sf 26.5; BCD values `first`/`last`/`allow-end` since Sf 10) — [webstatus.dev: hanging-punctuation](https://webstatus.dev/features/hanging-punctuation); [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **`initial-letter`:** Cr 110, Sf 9 (iOS partial), Fx none — [webstatus.dev: initial-letter](https://webstatus.dev/features/initial-letter); [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **`text-indent: hanging`:** Baseline Newly available, 2026-03-13 — [webstatus.dev: text-indent-hanging](https://webstatus.dev/features/text-indent-hanging)
- **Variable fonts:**
  - `font-variation-settings`: Baseline Widely (since 2018–2021) — [webstatus.dev: font-variation-settings](https://webstatus.dev/features/font-variation-settings)
  - **`font-width` property** (the new name for `font-stretch`): Firefox 155 added it, and Chrome 154 added the `@font-face` descriptor/`FontFace.width` per web.dev — [web.dev: September 2026](https://web.dev/blog/web-platform-09-2026)
  - Conflict: webstatus lists `font-width` as Sf 18.4 only — [webstatus.dev: font-width](https://webstatus.dev/features/font-width). Use `font-stretch` (Baseline Widely), which drives the same `wdth` axis **[bg]**.
- **IBM Plex Sans on Google Fonts (metadata API):**
  - IBM Plex Sans axes: `wdth` 75–100 (default 100) and `wght` 100–700 (default 400). Last modified 2025-09-08.
  - IBM Plex Mono, IBM Plex Serif, and IBM Plex Sans Condensed: no axes, i.e. static only — [Google Fonts metadata](https://fonts.google.com/metadata/fonts)
- **Text-adjacent extras:**
  - `text-fit` (fit text to container width): Cr 150 only — [webstatus.dev: text-fit](https://webstatus.dev/features/text-fit)
  - `text-decoration-inset`: Cr 157, Fx 146 — [webstatus.dev: text-decoration-inset](https://webstatus.dev/features/text-decoration-inset)
  - `font-size-adjust`: Baseline 2024 — [webstatus.dev: font-size-adjust](https://webstatus.dev/features/font-size-adjust)

### Inferences
- **Creative ideas:**
  1. **"Redline review" mode with the Custom Highlight API.**
     - A toggle ("Show reviewer markup") paints highlights over ranges without touching the DOM: red strikethrough-style on "rejected alternatives", amber on "assumptions", green on "decisions".
     - Ranges are computed from `data-` markers or a build-time JSON of text offsets.
     - It also makes a great in-page "search the spec" (`/` key) that highlights all matches live, like an IDE.
     - Cost: tens of lines of JS. No CLS, because highlights don't affect layout.
  2. **Precision typesetting as a signature.**
     - `text-box: trim-both cap alphabetic` on title-block cells, sheet numbers, and button labels makes text optically centered and gives exact baseline-to-rule spacing, the "engineered" feel.
     - Add `text-wrap: balance` for headings and `text-wrap: pretty` for body (Chromium/Safari).
     - Use `hanging-punctuation: first last` for pull-quotes in Safari, and `initial-letter` drop caps on section openers in Chromium/Safari. These are invisible-when-unsupported refinements.
  3. **Variable-axis motion with Plex Sans.**
     - Animate `wdth` 75→100 and/or `wght` on scroll (scroll-driven `view()`) so section headings "expand" from condensed to normal as they enter, like a title stamped into place.
     - On hover, nav labels tighten from 100 to 87.5 width.
     - In X-ray mode, transition body text to `wdth: 75; wght: 300` for a "technical annotation" voice.
     - This costs zero extra bytes **if** the site already loads the variable Plex Sans file with both axes. Load the full `wdth,wght` range, which is larger than a single-axis subset **[bg]**.
  4. **Chrome-only easter egg:** style `::search-text` so Ctrl+F matches render as blueprint-blue highlight boxes instead of yellow.
- **Fallback:** all of these are ignored or degrade to defaults when unsupported, with no `@supports` needed except for JS highlight usage (`if (CSS.highlights)`).
- **Gotchas:**
  - `::highlight()` only accepts a limited property set: color, background-color, text-decoration, text-shadow, etc. No borders or layout **[bg]**.
  - Animating `font-variation-settings`/`font-stretch` triggers text layout and repaint every frame, which is not compositor-only, so it can hurt INP on long pages.
  - Animating `wdth` reflows text, which **causes layout shift** if done on in-flow text after load. Use it on isolated headings with fixed-width containers, or only on hover. Keep it out of the LCP element.
  - Plex Mono (code blocks) can't animate axes on Google Fonts.

### Gaps
- Whether IBM's own Plex distribution (e.g. the npm `@ibm/plex` package) ships variable Mono/Serif files was not checked. Only Google Fonts metadata was queried.
- The Google Fonts variable file size for the wdth+wght range was not measured.
- The webstatus vs web.dev/BCD conflict on `text-box` in Firefox is unresolved. BCD (2026-11-19) and web.dev both say Fx 154.

---

## 7. CSS functions, shapes and color: if(), @function, typed attr(), shape(), corner-shape, @property, color-mix/relative color, light-dark(), contrast-color(), alpha(), @scope, style queries

### Takeaway
- **Baseline now:**
  - `shape()` (2026-02-24).
  - `contrast-color()` (2026-04-10).
  - `@scope` (2026-03-24).
  - Container style queries (2026-05-19).
  - `alpha()` (2026-09-14).
  - `light-dark()` (Widely, 2026-11-13).
  - Relative color and `color-mix()`.
- **Chromium now, Safari 27.3 beta, Firefox none:** `if()`, `@function`, `corner-shape`. Typed `attr()` is Cr 133 + Fx 155 + Sf 27.3 beta. All of these should be treated as enhancements until Safari 27.3 ships, and Firefox (or Firefox Nightly only, for `corner-shape`) still lacks them.

### Cited Findings
- **`shape()`:** Cr 135, Sf 18.4, Fx 148. Baseline Newly available, 2026-02-24. An Interop 2026 focus area — [webstatus.dev: shape-function](https://webstatus.dev/features/shape-function); [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt)
- **`contrast-color()`:** Cr 147, Sf 26, Fx 146. Baseline Newly available, 2026-04-10 — [webstatus.dev: contrast-color](https://webstatus.dev/features/contrast-color). WebKit: "Safari and Firefox both shipped support in 2025, and now Interop 2026 will ensure this powerful function works consistently" — [9to5Mac / WebKit Interop 2026](https://9to5mac.com/2026/02/12/apples-webkit-team-outlines-browser-interoperability-priorities-for-2026/)
- **`if()`:** Cr 137, Sf 27.3 (beta), Fx no — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json); [webstatus.dev: if](https://webstatus.dev/features/if)
- **`@function`:** Cr 139, Sf 27.3 (beta), Fx no — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json); [webstatus.dev: function](https://webstatus.dev/features/function)
- **Typed `attr()`:**
  - `type()` function: Cr 133, Sf 27.3 (beta), Fx 155. Fallback/declaration-value: Cr 133 / Sf 18.4 / Fx 119 — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
  - webstatus `attr`: Cr 133, Fx 155, Sf —, limited — [webstatus.dev: attr](https://webstatus.dev/features/attr)
  - `attr()` is an Interop 2026 focus area — [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt)
- **`corner-shape`:** Cr 139, Sf 27.3 (beta), Fx preview. Values: `round`, `scoop`, `bevel`, `notch`, `square`, `squircle` (plus `superellipse()`) — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json); [webstatus.dev: corner-shape](https://webstatus.dev/features/corner-shape)
- **`polygon()` `round` keyword:** Cr 150 only — [webstatus.dev: shapes-polygon-round](https://webstatus.dev/features/shapes-polygon-round)
- **Color:**
  - Relative colors: Baseline 2024-09-16 — [webstatus.dev: relative-color](https://webstatus.dev/features/relative-color)
  - `color-mix()`: Baseline Widely, 2025-11-09 — [webstatus.dev: color-mix](https://webstatus.dev/features/color-mix)
  - `color-mix()` with 3+ colors: Sf 27, Fx 150, Cr — — [webstatus.dev: color-mix-variadic](https://webstatus.dev/features/color-mix-variadic)
  - `light-dark()`: Baseline Widely, 2026-11-13. `light-dark()` image values: Baseline Newly, 2026-09-14 — [webstatus.dev: light-dark](https://webstatus.dev/features/light-dark); [webstatus.dev: light-dark-image](https://webstatus.dev/features/light-dark-image)
  - `alpha()`: Cr 152, Sf 27, Fx 155. Baseline Newly, 2026-09-14 — [webstatus.dev: alpha](https://webstatus.dev/features/alpha)
- **`@scope`:** Cr 143 (BCD core 118), Sf 26.4, Fx 146. Baseline Newly, 2026-03-24 — [webstatus.dev: scope](https://webstatus.dev/features/scope)
- **Container style queries:** Cr 111, Sf 18, Fx 151. Baseline Newly, 2026-05-19. Range syntax for style queries is Cr 142 only — [webstatus.dev: container-style-queries](https://webstatus.dev/features/container-style-queries); [webstatus.dev: style-query-range-syntax](https://webstatus.dev/features/style-query-range-syntax)

### Inferences
- **Creative ideas:**
  1. **Drawing-sheet geometry with `shape()` (Baseline).**
     - `clip-path: shape(...)` with responsive `%`/`calc` segments, for chamfered title-block corners, sheet "fold" corners, and cut-out notches where callout leaders enter a card.
     - Animate between two `shape()`s with the same command structure for the X-ray wipe. For example, a technical "shutter" iris instead of a circle.
     - Unlike `path()`, which is px-only and not responsive, `shape()` scales with the element.
  2. **`corner-shape: notch | bevel`** on cards and buttons for an "engineering plate" look. Chromium and Safari 27.3+ get bevelled plates; others get the plain `border-radius` (rounded or square), which is still fine. Zero bytes of SVG.
  3. **Theme-aware blueprint palette:**
     - `light-dark()` for paper-white vs blueprint-cyan sheets.
     - Relative color (`oklch(from var(--ink) l c calc(h + 180))`) to derive annotation accents.
     - `contrast-color(var(--stamp-bg))` so revision stamps and tag chips always pick legible text.
     - Use `@scope (.xray) to (.figure)` to restyle only the prose inside X-ray mode without specificity wars.
  4. **Data-driven styling with typed `attr()`** (Chromium/Firefox): `<div data-load="0.72">` → `width: attr(data-load type(<percentage>))` for bar meters in the Web Vitals ledger, or `--rev: attr(data-rev type(<integer>))`. Provide the inline `style="--v:…"` fallback from Astro at build time, which works everywhere and is simpler. Typed `attr()` mainly reduces markup.
- **Fallback:**
  - For `if()`/`@function`/typed `attr()`, always put a plain declaration first, then the enhanced declaration. Invalid-at-parse declarations are dropped, which leaves the fallback in place.
  - Beware *invalid at computed-value time*: e.g. `attr()` with a bad type resolves to `unset`, not the previous declaration **[bg]**. In that case use `@supports (width: attr(x type(<length>)))` **[bg]**.
- **Gotchas:**
  - `@function` and `if()` are Chromium-first. Tailwind 4 / Lightning CSS may not understand `@function`, so verify the build output preserves it (see Gaps).
  - `contrast-color()` returns only black or white in Level 5 **[bg]**.
  - `clip-path: shape()` also clips focus outlines, so put focus rings on a wrapper.

### Gaps
- Tailwind 4 (Lightning CSS) handling of `@function`, `if()`, `corner-shape`, `shape()`, and `random()` was not tested. This is a real risk for a Tailwind build pipeline.
- The Safari 27.3 release date is unknown, which matters for when `if()`/`@function`/`corner-shape`/`popover=hint`/`closedby` reach Safari stable.

---

## 8. Navigation and loading: Speculation Rules (prerender), Navigation API, startViewTransition with types

### Takeaway
- **Navigation API:** Baseline Newly available since 2026-01-13 (Firefox 147, Safari 26.2).
- **Speculation Rules `prerender`:** **Chromium-only**. Safari 27.3 beta and Firefox Nightly support **prefetch** only.
- For an MPA portfolio with cross-document VTs, a small speculation-rules block makes Chromium navigations near-instant, so the morph looks crisp. That comes at the cost of double-counted analytics and Web Vitals unless handled.

### Cited Findings
- **Navigation API:** Cr 102, Sf 26.2, Fx 147. Baseline Newly available, 2026-01-13 — [webstatus.dev: navigation](https://webstatus.dev/features/navigation); BCD sub-keys (incl. `navigation.activation`, Cr 123 / Sf 26.2 / Fx 147) — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json). An Interop 2026 focus area — [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt)
- **Navigation precommit handlers:** Cr 146, Fx 148, Sf — — [webstatus.dev: navigation-precommit-handlers](https://webstatus.dev/features/navigation-precommit-handlers)
- **Speculation rules:**
  - webstatus: Cr/Ed 109, Sf —, Fx —, limited — [webstatus.dev: speculation-rules](https://webstatus.dev/features/speculation-rules)
  - BCD per rule type:
    - `prerender`: Cr 105 only.
    - `prefetch`: Cr 110 / Sf 27.3 (beta) / Fx preview.
    - `eagerness`: Cr 121 / Sf 27.3 / Fx preview (partial).
    - Document rules (`where`): Cr 121 / Sf 27.3 / Fx no.
    - `source` (list/document): Cr 109 / Sf 27.3 / Fx preview (partial). Source: [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **Soft navigation performance entries:** Cr 151 only. Navigation timing confidence: Cr 145 only — [webstatus.dev: soft-navigations](https://webstatus.dev/features/soft-navigations); [webstatus.dev: navigation-timing-confidence](https://webstatus.dev/features/navigation-timing-confidence)
- Cross-document VT types and `pageswap`/`pagereveal` support is in section 2.

### Inferences
- **Creative ideas:**
  1. **Instant sheet-to-sheet navigation.**
     - Add `<script type="speculationrules">{"prerender":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>`, which prerenders on hover (~200 ms) in Chromium **[bg: moderate = hover/pointerdown heuristics]**.
     - Combined with `@view-transition`, the project-card → case-study morph starts with a fully rendered destination.
     - Safari 27.3+/Firefox can later use `prefetch` from the same block.
     - Astro has a built-in `prefetch` config with an experimental `clientPrerender` option that emits speculation rules **[bg: verify in Astro 7 docs]**.
  2. **Navigation-aware transition types.**
     - In `pageswap` (outgoing) and `pagereveal` (incoming), read `navigation.activation.from.url` / `entry.url`. Set `e.viewTransition.types.add('to-project')` / `'back-to-index'` so the X-ray, sheet-flip and morph animations differ by route.
     - The Navigation API is Baseline, but `pageswap`/`pagereveal` are not in Firefox stable, which has no MPA VTs anyway, so no harm.
  3. **"Navigation ledger" in the Web Vitals panel.** Show whether the current page was prerendered (`performance.getEntriesByType('navigation')[0].activationStart > 0`), giving a nerdy "this page loaded in 0 ms because it was prerendered" line. This fits the design-doc instrumentation theme.
- **Gotchas (important for the existing Web Vitals ledger):**
  - Prerendered pages run JS before the user sees them. Gate the PerformanceObserver/ledger rendering and any analytics on `document.prerendering` / the `prerenderingchange` event **[bg]**.
  - Subtract `activationStart` from LCP/FCP timestamps, otherwise the ledger shows misleading numbers **[bg]**. web-vitals.js does this automatically **[bg]**, and the custom observer must too.
  - Don't prerender links with side effects (e.g. a `/logout`, though a static portfolio has none).
  - Moderate eagerness wastes bandwidth on mobile hover-less devices less often than `eager` does **[bg]**.
- **Fallback:** speculation rules are ignored where unsupported, and the Navigation API is used only for reading entries, so feature-detect `window.navigation`.

### Gaps
- Astro 7's current `prefetch`/`clientPrerender` behaviour was not verified this session.
- No Safari 27.3 release notes were fetched to confirm the scope of its speculation-rules prefetch.

---

## 9. Other notable 2025–2026 features: gap decorations, reading-flow, CSS carousels (::scroll-marker/::scroll-button), field-sizing, grid-lanes (masonry), HTML-in-canvas, text-fit, content-visibility

### Takeaway
- **Baseline and immediately useful:** `field-sizing` (2026-06-16), `content-visibility` (2025-09-15), and `@scope` (section 7).
- **Visually striking but single-engine:**
  - **Gap decorations** (`row-rule`/`column-rule` on grids), Cr 149 only. Ideal for blueprint grid rules.
  - **CSS carousels** (`::scroll-marker`, `::scroll-button`, `scroll-target-group`), Cr 135–142 only.
  - **`reading-flow`**, Cr 137 only.
  - **HTML-in-canvas**, Cr 157 only.
  - **`text-fit`**, Cr 150 only.
  - **`grid-lanes`** (masonry), Safari 27.2 only.

### Cited Findings
- **Gap decorations:** Cr/Ed 149 only — [webstatus.dev: gap-decorations](https://webstatus.dev/features/gap-decorations). BCD `row-rule` and `column-rule-break` (incl. `intersection`): Cr 149, experimental — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
- **`reading-flow`:** Cr 137 only, experimental. Values: `flex-visual`, `flex-flow`, `grid-rows`, `grid-columns`, `grid-order`, `source-order` — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json); [webstatus.dev: reading-flow](https://webstatus.dev/features/reading-flow)
- **Scroll markers / scroll buttons:** Cr 135. Scroll-marker target pseudo-classes (`:target-current`): Cr 135 BCD / Cr 142 webstatus. `scroll-target-group`: Cr 140. All Chromium-only — [webstatus.dev: scroll-markers](https://webstatus.dev/features/scroll-markers); [webstatus.dev: scroll-buttons](https://webstatus.dev/features/scroll-buttons); [webstatus.dev: scroll-target-group](https://webstatus.dev/features/scroll-target-group)
- **`::column` pseudo-element:** Cr 135 only — [webstatus.dev: column-pseudo](https://webstatus.dev/features/column-pseudo)
- **`field-sizing`:** Cr 123, Sf 26.2, Fx 152. Baseline Newly, 2026-06-16 — [webstatus.dev: field-sizing](https://webstatus.dev/features/field-sizing)
- **`content-visibility`:** Baseline Newly, 2025-09-15 (Sf 26, Fx 130) — [webstatus.dev: content-visibility](https://webstatus.dev/features/content-visibility)
- **Grid lanes (masonry):** Sf 27.2 only — [webstatus.dev: grid-lanes](https://webstatus.dev/features/grid-lanes)
- **HTML-in-canvas:** Cr/Ed 157 only — [webstatus.dev: canvas-html](https://webstatus.dev/features/canvas-html). **[bg/unverified]** It lets DOM content be drawn into a canvas (e.g. for WebGL effects on real HTML). Semantics were not verified this session.
- **`text-fit`:** Cr 150 only — [webstatus.dev: text-fit](https://webstatus.dev/features/text-fit)
- **`stretch` sizing keyword:** Cr 138, Sf 27, Fx — — [webstatus.dev: stretch](https://webstatus.dev/features/stretch)
- **JPEG XL:** Chrome 155 and Firefox 158 enable `image/jxl` by default (not Edge) — [web.dev: October 2026](https://web.dev/blog/web-platform-10-2026). JPEG XL is an Interop 2026 *investigation* area — [web.dev: Interop 2026](https://web.dev/blog/interop-2026.md.txt)
- **Scoped custom element registries:** Baseline Newly available, 2026-10-27 — [webstatus.dev: scoped-custom-element-registries](https://webstatus.dev/features/scoped-custom-element-registries)

### Inferences
- **Creative ideas:**
  1. **Gap decorations = blueprint grid for free (Cr 149).**
     - `column-rule: 1px dashed var(--grid-ink); row-rule: 1px solid var(--grid-ink); column-rule-break: intersection` on the project grid or spec tables draws the lines *between* grid cells without border hacks or pseudo-elements.
     - Fallback: the existing borders, or `background` gradients.
     - One of the highest-"wow" lines of CSS, but Chrome-only.
  2. **CSS-only "sheet index" carousel (Cr 135+).**
     - A horizontally snapping strip of case-study "sheets", with `::scroll-marker` dots styled as sheet numbers ("A-101, A-102…") and `::scroll-button(left/right)` arrows.
     - Other browsers get a scroll-snapping strip (scroll snap is Baseline Widely) with native scrolling.
     - Accessibility: scroll markers are focusable and get tab semantics automatically **[bg]**.
  3. **`reading-flow: grid-rows`** if the design uses visual reordering in a drawing-style grid (e.g. title block placed bottom-right but read first). In Chromium it makes tab order match visual order. Elsewhere, keep DOM order = visual order to be safe.
  4. **`content-visibility: auto`** on long case-study sections below the fold improves rendering cost (pair it with `contain-intrinsic-size` to avoid CLS). **`field-sizing: content`** on any "contact / request a review" textarea lets it grow like a form field on a spec sheet.
- **Gotchas:**
  - `content-visibility: auto` hides content from find-in-page until rendered in older engines, and can interfere with scroll-driven `view()` timelines measuring off-screen content **[bg]**.
  - Carousels built with `::scroll-marker` need `scroll-marker-group` on the container **[bg]**.

### Gaps
- HTML-in-canvas API shape and gotchas not researched (Chromium-only, Cr 157).
- No Safari/Firefox positions retrieved for gap decorations or `reading-flow`.

---

## 10. Ranking: top 8 by "wow per byte" for this design-document portfolio

### Takeaway
The best wow-per-byte picks are **Baseline (or near-Baseline) CSS-only features that turn the existing static markup into "live drafting"**:
- scroll-driven plotter lines
- VT Level 2 types/classes
- anchored callouts
- `sibling-index()` staggers
- highlight-API redlines
- `shape()` sheet geometry
- variable-axis Plex type
- speculation-rules prerender for instant morphs

Chromium-only showpieces (gap decorations, scroll-state, scroll-triggered stamps, `corner-shape`, carousels) are good *bonus layers*, not foundations.

### Cited Findings
- **Support basis for the ranked items:**
  - Scroll-driven animations: Baseline 2026-10-27 — [webstatus.dev](https://webstatus.dev/features/scroll-driven-animations)
  - `view-transition-class`: Baseline 2025-10-14, and active VT types: Baseline 2026-01-13 — [webstatus.dev](https://webstatus.dev/features/view-transition-class); [webstatus.dev](https://webstatus.dev/features/active-view-transition)
  - Anchor positioning core: Fx 147 / Sf 26 / Cr 125–129 — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)
  - `sibling-index()`: Baseline 2026-08-18 — [webstatus.dev](https://webstatus.dev/features/sibling-count)
  - Custom highlights: Baseline 2026-03-24 — [webstatus.dev](https://webstatus.dev/features/highlight)
  - `shape()`: Baseline 2026-02-24 — [webstatus.dev](https://webstatus.dev/features/shape-function)
  - IBM Plex Sans `wdth` 75–100 + `wght` 100–700 — [Google Fonts metadata](https://fonts.google.com/metadata/fonts)
  - Speculation rules prerender: Cr only — [BCD](https://unpkg.com/@mdn/browser-compat-data/data.json)

### Inferences
Ranking (byte estimates are rough, unmeasured inferences; "reach" = share of engines with full effect):

| # | Feature | Signature effect for this site | Approx. cost | Reach | Why it ranks here |
|---|---|---|---|---|---|
| 1 | **Scroll-driven animations** (`view()`, `animation-range`) | "Pen-plotter" diagrams: SVG strokes, dimension lines and labels ink in as you scroll. Drafting-ruler progress bar. | ~0.5–1 kB CSS, 0 JS. Can *remove* some IO JS | Cr, Sf, Fx (Baseline) | Biggest visual payoff, zero JS, fits the blueprint metaphor exactly, now cross-browser |
| 2 | **VT L2: types + `view-transition-class` + `match-element`** | Direction-aware "sheet flip" between pages. Typed X-ray on/off wipe. Exploded-assembly reorder of BOM rows | ~1 kB CSS + ~20 lines JS in `pageswap`/`pagereveal` | Types/class: all three (same-doc). MPA types: Cr+Sf | Builds on what's already there, so marginal cost is tiny and the result feels authored |
| 3 | **Anchor positioning (+ popover / `popover=hint` / `interestfor`)** | Numbered balloon callouts with leader lines on diagrams. Margin side-notes. Spec-reference hover cards | ~1–2 kB CSS, 0 JS | Core: all three. Hint/interest: Cr (+Fx hint) | Literal engineering-drawing vocabulary. Replaces Floating UI. No CLS (top layer) |
| 4 | **`sibling-index()` / `sibling-count()`** | Zero-JS staggered "printing" of parts lists, timelines and chips. Radial gear layouts | A few lines | All three (Baseline Aug 2026) | Removes per-item `style="--i:n"` plumbing. Pairs with #1 |
| 5 | **Custom Highlight API** | "Show reviewer markup" redline mode and live in-page search that paints ranges without DOM mutation | ~1–2 kB JS | All three (Baseline Mar 2026) | Unique, on-theme (design-review culture), no layout or CLS cost |
| 6 | **Variable Plex Sans axes (`wdth`/`wght`) + `text-box-trim` + `text-wrap`** | Headings expand from condensed to regular on entry. X-ray "annotation voice". Optically exact title-block typesetting | 0 extra bytes if the variable font is already used (both axes) | All three (text-box: BCD/web.dev say Fx 154) | Typography *is* the brand of a design doc. Watch reflow/CLS |
| 7 | **`shape()` (+ `corner-shape` bonus)** | Chamfered and notched title blocks, folded sheet corners, iris/shutter X-ray wipe instead of a circle | ~0.3–1 kB CSS | `shape()` all three. `corner-shape` Cr (+Sf 27.3 beta) | Responsive clip geometry with no SVG assets. Animates |
| 8 | **Speculation Rules prerender** | Near-instant page loads so cross-document morphs start on a fully painted page. "Prerendered: 0 ms" ledger line | ~150 B inline JSON | Cr only (prefetch: Sf 27.3 beta) | Pure perceived-performance win with tiny bytes. Must fix the ledger's `activationStart` handling |

**Honourable mentions (Chromium-first bonus layers):**
- Gap decorations (blueprint grid rules, Cr 149)
- `scroll-state(stuck)` collapsing title block (Cr 133/144)
- Scroll-triggered "APPROVED" stamps (Cr 146)
- Element-scoped VTs for in-figure view switching (Cr 147)
- `random()` hand-drafted jitter (near-Baseline once Fx 161 ships 2026-11-24)
- `linear()` spring easings (Baseline Widely, could arguably be in the top 8 at ~0 bytes)
- `@property` animated conic progress rings
- Typed `attr()` meters
- CSS carousels for a "sheet index"
- `::search-text` (Ctrl+F styled as blueprint markup, Cr 144)

**Cross-cutting rules for implementation:**
- Author the final, static state first.
- Gate motion with `@media (prefers-reduced-motion: no-preference)`.
- Gate syntax with `@supports`.
- Never animate the LCP element's layout or font axes.
- Keep IntersectionObserver for *state/ARIA* while moving purely visual progress to CSS timelines.
- Test Tailwind 4's CSS output for the newest syntax.

### Gaps
- Byte costs are estimates, not measured. Measure with the Astro/Rolldown build.
- No user-research data on which effects visitors perceive as most impressive. The ranking is a judgment call, weighted toward on-theme, Baseline, near-zero-JS features.
- Several webstatus vs BCD/web.dev conflicts remain: anchor positioning group, `text-box`, `random()`, `interestfor` version, and `popover=hint` version. BCD 8.1.10 (2026-11-19) was preferred for sub-feature versions.
