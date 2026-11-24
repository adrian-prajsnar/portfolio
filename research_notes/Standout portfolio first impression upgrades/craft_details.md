# Signature micro-interactions and craft details for a design-document portfolio

Scope note: 17 tool calls (searches and fetches). Primary sources read in full: Rauno Freiberg's "Invisible Details of Interaction Design", Vercel's Web Interface Guidelines, Emil Kowalski's "Great Animations" and "You Don't Need Animations", Josh Comeau's "Whimsical Animations", Gwern.net's sidenote survey, and Profy.dev's hiring-manager survey. Everything else comes from search-result summaries and is marked as such. Platform-support facts already in `reports/Standout portfolio website concepts.md` (cross-document view transitions, anchor positioning, scroll-driven animations) are not repeated here.

## Q1. Which details do the named practitioners recommend or demonstrate, and what is the full craft catalogue?

### Takeaway
The practitioners stress restraint more than effects. Animate rarely-used things, never animate frequent or keyboard-driven actions, make every motion interruptible, and spend the effort on typography, focus, URLs and anchors, which visitors notice without being told. The details engineers single out (Gwern's sidenote hover-linking, Rauno's scroll landmarks and minimap, Josh's expiring "boop" hovers and randomised sounds, Vercel's tabular numbers and `scroll-margin`) are cheap to build. They stand out because they are executed exactly, not because they are spectacular.

### Cited Findings

**Rauno Freiberg, "Invisible Details of Interaction Design" (July 2023)**
- **Frequency vs novelty.** Frequent keyboard actions and command menus can skip animation, because repeated animation "start[s] to feel more like cognitive burden". Rauno removed motion from the core interactions of his own bookmarking tool after the animations "became sluggish after a few days". macOS context menus and Cmd+Tab are his examples of deliberately unanimated UI. — [rauno.me](https://rauno.me/craft/interaction-design)
- **Interruptibility.** Page-flip animations must be interruptible. He contrasts the iOS Settings slide-in, which ignores a reverse swipe until it finishes and feels less responsive, with the App Switcher. — [rauno.me](https://rauno.me/craft/interaction-design)
- **Lightweight actions fire mid-gesture, destructive ones fire on release.** "dismissing an app is destructive, and it wouldn't feel nice if the app were to dismiss in the middle of the swipe." — [rauno.me](https://rauno.me/craft/interaction-design)
- **Spatial consistency.** A transition's origin should match the element's relationship to what it came from: apps launch from their icon, or slide in from the right to show their place in the stack. — [rauno.me](https://rauno.me/craft/interaction-design)
- **Scroll landmarks.** In a prototype, double-tapping the scrollbar saves the current position so the reader can scroll elsewhere and come back. A long-press makes the scrollbar draggable. He also floats a minimap as a "bird's-eye overview" for long pages. — [rauno.me](https://rauno.me/craft/interaction-design). The prior report notes that Rauno's 2025 portfolio uses minimap navigation ([Awwwards](https://www.awwwards.com/sites/portfolio-2025)).
- **Fitts's law and "magic corners".** "The target size is infinite because the pointer can't overshoot past the corner." — [rauno.me](https://rauno.me/craft/interaction-design)
- **Immediate feedback.** Apply the input delta straight away and start the animation only after a threshold. — [rauno.me](https://rauno.me/craft/interaction-design)
- **Context as implicit input.** Wallet brightens the screen for a pass, and some apps blur their content in the app switcher for privacy. — [rauno.me](https://rauno.me/craft/interaction-design)

**Vercel Web Interface Guidelines (vercel.com/design/guidelines)**
- "Every focusable element shows a visible, unobscured focus ring." Prefer `:focus-visible`. `:hover`, `:active` and `:focus` should have more contrast than the rest state. — [Vercel](https://vercel.com/design/guidelines)
- Persist state in the URL "so share, refresh, Back/Forward navigation work". Back/Forward should restore the prior scroll position. Use real `<a>` elements for navigation. — [Vercel](https://vercel.com/design/guidelines)
- Animation: honour `prefers-reduced-motion`. Prefer CSS, then WAAPI, then JS libraries. Animate only `transform` and `opacity`. "Never `transition: all`." Animations should be interruptible, choose easing "based on what changes (size, distance, trigger)", and anchor `transform-origin` to where the motion "physically" starts. Animate only "to clarify cause and effect or to add deliberate delight". Motion longer than 5 s needs pause, stop or hide controls. — [Vercel](https://vercel.com/design/guidelines)
- Loading states: wait about 150–300 ms before showing one, then keep it visible for at least 300–500 ms. — [Vercel](https://vercel.com/design/guidelines)
- Typography: curly quotes, the single "…" character, `font-variant-numeric: tabular-nums` in comparisons, non-breaking spaces in `10&nbsp;MB`, tidy rag with no widows or orphans, and `translate="no"` on brand names and code identifiers. — [Vercel](https://vercel.com/design/guidelines)
- Theming: `color-scheme: dark` on `<html>` in dark themes so scrollbars and native UI match, a `theme-color` meta tag so browser chrome matches, and borders, shadows and text tinted toward the background hue. — [Vercel](https://vercel.com/design/guidelines)
- Anchors: `scroll-margin-top` on headings. Use `overscroll-behavior: none` on `<html>` only inside `@media (pointer: fine)`. — [Vercel](https://vercel.com/design/guidelines)
- Keyboard shortcuts: "Account for non-QWERTY layouts and show platform-specific symbols." — [Vercel](https://vercel.com/design/guidelines)
- A "Skip to content" link and hierarchical headings. Status must not rely on colour alone. — [Vercel](https://vercel.com/design/guidelines)

**Emil Kowalski (emilkowal.ski; author of Sonner and Vaul)**
- "Your animations should also usually be shorter than 300ms." `ease-out` is the default for snappy UI. His Sonner-style toast deliberately uses `ease` and runs "a bit slower than usual" to feel elegant. — [Great Animations](https://emilkowal.ski/ui/great-animations)
- "never animate keyboard initiated actions", because they repeat "sometimes hundreds of times a day". A 500 ms enter animation on a frequently opened launcher is his example of too slow. — [Great Animations](https://emilkowal.ski/ui/great-animations)
- CSS transitions can be interrupted and redirected "even before the first transition has finished". Prefer CSS or WAAPI on a busy main thread, because rAF-driven JS animation lags. — [Great Animations](https://emilkowal.ski/ui/great-animations)
- "A 180ms dropdown animation feels more responsive than a 400ms one." A hover effect used several times a day "would likely benefit the most from having no animation at all." Delight works "as long as the user will rarely interact with it." Marketing pages can relax the speed rules. — [You Don't Need Animations](https://emilkowal.ski/ui/you-dont-need-animations)
- Tooltips: delay the first one. Once one is open, neighbouring tooltips should open instantly with no animation. — [You Don't Need Animations](https://emilkowal.ski/ui/you-dont-need-animations)

**Josh W. Comeau, "Whimsical Animations" (24 Feb 2025, updated 5 May 2026)**
- "A crucial ingredient for whimsy is *novelty*… A charming, delightful effect becomes mundane and annoying surprisingly quickly!" He teaches building blocks rather than "whimsy formulas" so effects stay distinctive. — [joshwcomeau.com](https://joshwcomeau.com/blog/whimsical-animations)
- **Boop:** a hover transform that expires on its own after a short time even while the pointer stays put, giving a burst of motion instead of a held state. — [joshwcomeau.com](https://joshwcomeau.com/blog/whimsical-animations)
- Randomise `animation-duration` and `animation-delay` so motion feels less choreographed. Use spring-derived curves via CSS `linear()`. — [joshwcomeau.com](https://joshwcomeau.com/blog/whimsical-animations)
- **Sound:** short effects tied to direct actions, each with several recorded variants picked at random. An ascending series of clicks makes a secret button feel tactile. He calls sound "a bit controversial", leaves continuous effects silent because sound there "would quickly become irritating", and says "we don't have to add sound effects to *everything!*" He wrote the `use-sound` package. — [joshwcomeau.com](https://joshwcomeau.com/blog/whimsical-animations); [Comeau newsletter](https://www.joshwcomeau.com/email/009)
- Cost: the landing page "took many weeks of full-time work". Moving sprites from PNG to WebP cut them from almost 500 kB to under 200 kB. — [joshwcomeau.com](https://joshwcomeau.com/blog/whimsical-animations)

**Sidenotes and footnote linking (Gwern.net survey by Gwern and Said Achmiz)**
- Gwern's `sidenotes.js`: hovering highlights both the sidenote and its anchor, and "too-long sidenotes are partially collapsed (the user clicks to expand them)". The drawback is that reflowing after load is "user-visible & distracting". — [gwern.net/sidenote](https://gwern.net/sidenote)
- Tufte CSS uses no JS: a `<label>` plus checkbox toggle, notes in the margin on desktop, collapsed pop-ins on narrow screens. It has no collision handling. Robert Nystrom moves `<aside>` elements inline below 800 px. Butterick shows left-margin asides inline below 520 px. — [gwern.net/sidenote](https://gwern.net/sidenote)
- Accessibility requirements from Koos Looijesteijn: sidenote content "may contain clickable elements that can receive keyboard focus" and "should be read by screen readers, in a flow that makes sense". — [gwern.net/sidenote](https://gwern.net/sidenote)
- Molly White's Annotate attaches notes to text ranges rather than single anchor points. Wikipedia and Justin Duke slide a footnote up from the bottom on tap, which avoids layout shift. — [gwern.net/sidenote](https://gwern.net/sidenote)
- Floating footnotes on hover "reduce the reader's effort but don't eliminate it". Native `title` tooltips hold only plain text. — [gwern.net/sidenote](https://gwern.net/sidenote)

**Platform features for typography and highlighting**
- The CSS Custom Highlight API (`CSS.highlights` with `::highlight()`) shipped in Firefox 140 on 24 June 2025, and MDN marks it Baseline 2025. The Japanese edition of a web.dev article flags some `::highlight` issues, an unresolved discrepancy. — [MDN Firefox 140](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/140); [MDN API](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API); [web.dev](https://web.dev/blog/web-platform-06-2025)
- `text-wrap: pretty` has "Limited availability". Chromium shipped a last-lines-only version in 2023 and Safari a fuller one in 2025; caniuse listed Firefox as unsupported. — [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/text-wrap-pretty); [WebKit](https://webkit.org/?p=16547); [caniuse](https://caniuse.com/mdn-css_properties_text-wrap_pretty)
- `hanging-punctuation` is Safari-only. caniuse lists Chrome as unsupported through version 145, and a CSSWG thread in July 2025 discussed a simplified first version. — [caniuse](https://caniuse.com/css-hanging-punctuation); [W3C archive](https://lists.w3.org/Archives/Public/public-css-archive/2025Jul/0279.html)

**Paco Coursey (paco.me)**
- The fetched text shows a sparse list layout (Building / Projects / Writing / Now / Connect, each entry a title plus a one-line description), the bio line "Experimenting with magical details in user interfaces", and a footer reading "Pray at the altar of hard work." ⌘K appears as a linked project (cmdk), not as a shortcut on the site. — [paco.me](https://paco.me)

### Inferences

**Catalogue of craft details.** For each: example · what it does · why praised · implementation and cost · accessibility.

1. **Section-anchor copy (§ link).** *Example:* Vercel guideline on anchors and URL state. *Does:* hovering or focusing a heading reveals a § link, and clicking it copies `url#section` and confirms with a margin note. *Praised because* it makes documents citable. *Build:* `scroll-margin-top`, `navigator.clipboard.writeText`, about 30 lines, 0 deps. *A11y:* a real `<a href="#id">`, with a visually hidden `aria-live="polite"` status for "Copied".
2. **Copy-email with feedback.** *Does:* the link keeps `mailto:` as its `href`, and an adjacent button copies the address and shows "Copied" for about 2 s. *Build:* trivial. Clipboard access needs a secure context, which the static host has. *A11y:* a `<button>` labelled "Copy email address", announced through a live region, with no motion on repeat clicks (Emil's frequency rule). No primary source evaluating this pattern was fetched; see Gaps.
3. **Bidirectional sidenote ↔ reference highlighting.** *Example:* Gwern. *Does:* hover or focus on either end highlights both. *Build:* CSS `:has()` or a small script. *A11y:* must also work on focus, not only hover. Notes stay in the DOM reading order (Looijesteijn).
4. **Range-annotated sidenotes using `::highlight()`.** *Example:* Molly White's Annotate does ranges, and the Highlight API is now Baseline. *Does:* the exact phrase a note comments on is painted with no wrapper spans, so text selection and copying stay clean. *Build:* small JS (`new Highlight(range)`). *A11y:* highlights are purely visual, so screen readers still need the text relationship from `aria-describedby` or an inline note.
5. **Collapsing long sidenotes.** *Example:* Gwern. Long notes start partly collapsed and expand on click. *A11y:* a `<details>` element or a disclosure button.
6. **Tabular figures and numeric alignment.** *Example:* Vercel. Use `tabular-nums` in the index table, years, metrics and the "% read" counter so digits do not jitter as they change. *Cost:* one CSS line, and IBM Plex supports `tnum`.
7. **Typographic hygiene.** *Example:* Vercel. Curly quotes, "…", non-breaking spaces before units, `translate="no"` on identifiers, and no widows. The remaining items are progressive enhancement: `text-wrap: pretty` and `hanging-punctuation: first` (Safari only).
8. **URL-addressable view state.** *Example:* Vercel. The index-to-map Flip writes `?view=map` with `history.replaceState`, so the view can be shared, survives a refresh, and Back restores scroll. *Cost:* small.
9. **Unanimated keyboard actions.** *Examples:* Rauno and Emil. Shortcut-triggered changes (theme, X-ray, next section) snap or run in about 100 ms or less. Pointer-triggered first-time reveals can animate.
10. **Interruptible transitions.** *Examples:* Rauno, Emil, Vercel. Flip, X-ray and theme transitions must reverse cleanly if retriggered mid-flight. GSAP Flip does this when the previous timeline is killed or reversed.
11. **Origin-aware motion.** *Examples:* Rauno and Vercel. Popovers and sidenotes grow from their anchor via `transform-origin`, and the case-study morph starts from its table row (view transitions already do this).
12. **Scroll landmark / bookmark in the minimap.** *Example:* Rauno's prototype. Double-clicking the minimap, or pressing a key, drops a tick at the current position and a second action returns to it. This is novel on personal sites. *A11y:* a keyboard command plus a visible button, announced through a live region.
13. **Focus rings as design elements.** *Example:* Vercel. A crisp 2 px outline with an offset, using `:focus-visible`, in the blueprint colour. It must not be hidden by the sticky header: use `scroll-padding-top` and check WCAG 2.2 SC 2.4.11 (not fetched this session).
14. **Browser-chrome theming.** *Example:* Vercel. Update `theme-color` and `color-scheme` when the paper/ink/blueprint palette switches, so the scrollbar and mobile toolbar change with the page. Few portfolios do this, but people notice it.
15. **Tooltip and preview timing.** *Example:* Emil. The first preview waits a short delay; neighbouring previews then open instantly with no animation. This applies to project-row hover previews.
16. **Loading thresholds.** *Example:* Vercel. Lazy content such as Web Vitals in X-ray should show a placeholder only after 150–300 ms and keep it for at least 300–500 ms, which avoids flashes.
17. **"Boop" micro-feedback.** *Example:* Josh. A transient, self-expiring transform on hover or click. It suits one rare element at most, such as the document seal. Honour reduced motion.
18. **Sound.** *Example:* Josh. Use randomised variants and short sounds tied to direct actions, and make it opt-in. On a hiring-oriented site it is a risk, given Josh's own "controversial" caveat. Recommend omitting it, or putting it behind an explicit X-ray "audio" switch at most.
19. **`::selection` theming.** No source was fetched. The low-cost idea is a selection colour that looks like a highlighter or redline in each palette. Check contrast for selected text.
20. **Print stylesheet producing a CV, a "view source" link per section, a colophon page, a 404 page, console messages, a dynamic favicon, a "last revised" stamp, per-page OG images.** These are ideas from the brief and from prior knowledge. Only OG images (Satori, in the prior report) and commit stamps (the prior report's X-ray concept) have sources. The rest are unsourced in this session; see Gaps.

### Gaps
- Rauno's and Paco's own sites could not be inspected interactively: WebFetch returns only text, so hover, keyboard and easter-egg details are unverified.
- No primary sources were fetched for Jhey Tompkins, Lynn Fisher (beyond the prior report), Maxime Heckel, Linear's or Vercel's design blogs, or Family / Benji Taylor, because of the tool-call budget. The report writer should not attribute specific details to them from these notes.
- No primary source was found that evaluates copy-to-clipboard email, print-to-CV stylesheets, 404 pages, console messages or favicon changes on personal sites.
- WCAG 2.2 SC 2.4.11 (Focus Not Obscured) and SC 2.1.4 (Character Key Shortcuts) were cited from general knowledge and were not fetched this session.

## Q2. Which details are now overused, and what is the evidence?

### Takeaway
Overuse is easiest to show through **commoditisation**: once an effect ships as a drop-in marketplace component, it no longer signals craft. By that test, the circle-reveal theme toggle, tab-title "come back" swaps, scramble text, custom cursors and ⌘K personal-site shells are all commodities. Direct critiques calling them annoying were not found.

### Cited Findings
- **Circle-reveal theme toggle.** It ships as ready-made components: Magic UI's "animated theme toggler", shadcn.io's theme toggle, and Framer's "Mask Theme Toggle". Many CodePens use the same `clip-path: circle()` view-transition recipe with click-position custom properties. — [Magic UI (mintlify)](https://www.mintlify.com/Max-Samson/magicui/components/animated-theme-toggler); [shadcn.io](https://www.shadcn.io/button/theme-toggle); [Framer](https://framer.com/marketplace/components/mask-theme-toggle/?via=elliot-li); [CodePen aaroniker](https://codepen.io/aaroniker/pen/raaMMGx); [DEV](https://dev.to/renekaesler/a-modern-approach-of-implementing-dark-mode-20f8)
- **Tab-title "come back" swap.** A Framer marketplace "Tab Title Switcher" swaps the title when the visitor leaves and restores it on return, to "create a subtle reason for visitors to come back". — [Framer](https://framer.com/marketplace/components/tab-title-switcher/?via=elliot-li)
- **Scramble text.** It appears as Framer components ("CursorScrambleFX") and in Awwwards "Creative Pass" inspiration entries ("scramble text on hover monospace", "scramble custom cursor"). — [Framer](https://www.framer.com/community/marketplace/components/cursorscramblefx/); [Awwwards](https://www.awwwards.com/inspiration/scramble-text-on-hover-monospace); [Awwwards](https://www.awwwards.com/inspiration/design-scramble-custom-cursor)
- **Custom cursors.** GitHub portfolio repos list a "Custom Cursor System" as a headline feature. The prior report cites a template author who names custom cursors, magnetic buttons and smooth scroll as the "Awwwards look". — [GitHub exadizon/portfolio](https://github.com/exadizon/portfolio); [Medium](https://medium.com/@a18355692523/i-made-a-free-portfolio-template-that-looks-like-an-awwwards-site-heres-why-7b77520a24ef)
- **⌘K on personal sites.** 21st.dev sells a "personal site kit" template built around a ⌘K command menu, inspired by colinlienard.com. A DEV post calls ⌘K "the new hamburger menu" for SaaS. In a CSS-Tricks thread, one commenter prefers "/" and warns against breaking an existing shortcut, while another says the pattern is here to stay. Supabase binds its demo to Cmd+J to avoid clashing with its own site's ⌘K. — [21st.dev](https://21st.dev/@serafimcloud/templates/personal-site-kit); [DEV](https://dev.to/thekitbase/cmdk-is-the-new-hamburger-menu-why-command-palettes-are-taking-over-saas-81d); [CSS-Tricks](https://css-tricks.com/?p=351868); [Supabase](https://supabase.com/design-system/docs/components/commandmenu)
- **Novelty decay.** Josh Comeau: a delightful effect "becomes mundane and annoying surprisingly quickly", which explains why widely seen effects stop delighting. — [joshwcomeau.com](https://joshwcomeau.com/blog/whimsical-animations)

### Inferences
- ⌘K is a cliché on a personal site with fewer than about 20 destinations: the template market treats it as a starter feature, and it adds little where a table of contents already exists. A **"Key to symbols"** legend opened with `?`, plus single-letter shortcuts that are announced and can be turned off, fits the design-document concept better and is far less common.
- A theme switch should be an **instant swap or a short (≤200 ms) root crossfade**, not a circle reveal. That also follows the "keyboard actions are not animated" rule when the theme is toggled by key.
- Leave out the tab-title swap, scramble text, custom cursor and magnetic buttons entirely. All are commoditised, and none tells a recruiter anything about engineering.
- Dimming other rows on hover (common on minimal sites) is probably also widespread, but no evidence was found. A stronger table affordance is a row focus state that works from the keyboard as well.

### Gaps
- No quantitative prevalence data was found, such as the share of portfolios using each effect. The evidence is the existence of marketplace components and templates, which shows commoditisation, not visitor annoyance.
- No designer or HN critique specifically calling ⌘K on personal sites a cliché was found.

## Q3. What animation timing and easing rules do these practitioners give?

### Takeaway
Keep UI motion under 300 ms with `ease-out` by default, and make it interruptible. Use only `transform` and `opacity`. Do not animate keyboard-triggered or high-frequency actions. Reserve slower `ease` motion or spring curves for rare, deliberate moments, and always ship a reduced-motion variant, a crossfade rather than nothing.

### Cited Findings
- Under 300 ms; 180 ms beats 400 ms for a dropdown; `ease-out` for snappy UI; `ease` and slower for elegant, rare elements such as toasts. — [Emil, Great Animations](https://emilkowal.ski/ui/great-animations); [Emil, You Don't Need Animations](https://emilkowal.ski/ui/you-dont-need-animations)
- Never animate keyboard-initiated actions; frequent hovers are best left unanimated. — [Emil](https://emilkowal.ski/ui/great-animations); [Emil](https://emilkowal.ski/ui/you-dont-need-animations)
- Interruptibility: CSS transitions retarget mid-flight; rAF-based JS lags on a busy main thread, so prefer CSS or WAAPI. — [Emil](https://emilkowal.ski/ui/great-animations)
- Reduced motion: for example, swap a 0.2 s movement for a 0.2 s fade. — [Emil](https://emilkowal.ski/ui/great-animations)
- Springs suit natural motion (tune stiffness, damping and mass). — [Emil](https://emilkowal.ski/ui/great-animations). Josh uses spring-derived `linear()` easing and randomised durations and delays. — [Josh](https://joshwcomeau.com/blog/whimsical-animations)
- Transform-origin follows the physical source; no `transition: all`; easing chosen by size, distance and trigger; motion over 5 s needs controls; loading show-delay of 150–300 ms and minimum visible time of 300–500 ms. — [Vercel](https://vercel.com/design/guidelines)
- Frequency and novelty: animations that felt good became sluggish within days; destructive actions commit on release, light ones mid-gesture; feedback is immediate and animation starts past a threshold. — [Rauno](https://rauno.me/craft/interaction-design)

### Inferences
Concrete budget for this site:
- **Theme or X-ray toggled by key:** 0–120 ms.
- **Theme or X-ray toggled by click:** 150–250 ms crossfade, `ease-out`.
- **Index↔map Flip:** 300–450 ms is acceptable because it is rare and explains spatial change. Make it interruptible and reversible.
- **Sidenote highlight:** instant colour change with no movement.
- **Hover previews:** first opens after about 300–500 ms; neighbours open instantly.
- **Reduced motion:** Flip becomes a crossfade and scroll-assembled diagrams render complete.

The figures above are a synthesis, not quotes. The 300–500 ms preview delay in particular is an assumption: Emil gives no number.

### Gaps
- Emil's paid course (animations.dev) and any custom cubic-bezier values he recommends were not accessed.
- No source gave a numeric tooltip delay.

## Q4. What do hiring managers and recruiters respond to on engineering portfolios?

### Takeaway
The evidence is thin and mostly informal. Hiring managers do open portfolio sites, but the site rarely changes the decision on its own. Visible problems hurt more than polish helps: broken links, stale content, poor design and overengineering are all named. Relevant case studies that explain problem, decisions and tradeoffs are the most cited positive signal. The craft layer should therefore stay invisible and fast, and the content should do the persuading.

### Cited Findings
- Profy.dev (Aug 2021; "60+ hiring managers" from 300+ recruiters and React leads contacted; informal, no published methodology): most hiring managers would look at a personal website, but it had little effect on a junior candidate's chances, and answers often amounted to "it depends". The author warns that a portfolio "is expected to look good", and reports seeing "broken links in portfolios that were only a few weeks or months old". The author also sells training, a conflict of interest. — [DEV / Profy.dev](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Quoting a respondent, the Profy author says personal sites "open the door for more interpretation and criticism because they'd naturally form an opinion". A commenter who hires reports rejecting portfolios that were "overengineered, using inappropriate technology for such a simple site, poor code etc." A career-coach commenter says recruiters form a first impression from the résumé in "60-90 seconds", before the portfolio. — [DEV / Profy.dev](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Secondary summaries report "65% would definitely look / 93% likely" for the Profy survey. A search summary notes that secondary sites cite these figures inconsistently, and the original renders results only as charts. — [Scrimba](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired); [soychristian.pages.dev](https://soychristian.pages.dev/contents/developer-portfolio-guide). Treat the figures as unverified.
- An aggregator claims "89% of reviewers think a relevant case study is the most important element". Its listed red flags are low visual quality (55%), confusing navigation (48%), obvious AI overuse (43%) and overly long or dense content (42%). These figures appear to come from design-portfolio research, not engineering, and were seen only in a search summary. — [soychristian.pages.dev](https://soychristian.pages.dev/contents/developer-portfolio-guide). Weak evidence.
- Engineering-portfolio guides say reviewers look for the problem solved, why an approach was chosen, the tradeoffs and what was learned, and that the first 10–20 seconds hinge on a clear title, a one-sentence summary and a visible outcome. These are vendor blogs. — [Underdog.io](https://underdog.io/blog/software-engineer-portfolio); search summary of [HN](https://hn.svelte.dev/item/43134745)
- NN/g covers what UX hiring managers look for (design roles, not engineering). — [NN/g](https://www.nngroup.com/videos/ux-portfolios-hiring/)

### Inferences
- "Overengineered for a simple site" is a real criticism, and the site already has X-ray, Flip, a minimap and diagrams. Every new craft detail should cost 0 kB by default, ship as progressive enhancement, and be justified by reading or navigation value. X-ray's disclosure of shipped JS size answers the overengineering critique directly.
- A print-to-CV stylesheet speaks directly to the "résumé first" finding: the portfolio becomes the résumé on paper. That is plausibly high-leverage, but no study tests it.
- With dense content named as a red flag, sidenotes should collapse and the first screen of each case study should carry a one-line outcome.

### Gaps
- No rigorous, recent (2024–2026) survey of software-engineering hiring managers on personal websites was found. CoderPad's and HackerRank's hiring reports were not checked.
- No evidence was found that micro-interactions themselves affect recruiter outcomes.

## Q5. Shortlist: 10–15 details that fit the design-document concept and are novel in combination

### Takeaway
Pick details that make the site behave like a well-engineered document: citable, annotated, revision-tracked and printable. Avoid app-like flourishes. Each item below is 0 kB to a few hundred bytes of JS, works from the keyboard, and has a reduced-motion path.

### Cited Findings
(Supporting sources are cited in Q1–Q3. This section is synthesis.)

### Inferences
1. **§-anchor citations.** Every numbered heading reveals a `§3.2` link on hover or focus. Clicking it copies a deep link and shows a margin note, "Copied §3.2 · link", through a polite live region. *Basis:* Vercel's guidance on anchors and URL state. *Cost:* tiny.
2. **Range-highlighted sidenotes.** Hover or focus on a sidenote or its marker paints the exact referenced phrase with `::highlight(note)` and outlines the marker. Long notes collapse into a `<details>` element, and mobile shows them inline. *Basis:* Gwern's bidirectional hover, Molly White's ranges, and Highlight API Baseline 2025. Highlighting must also trigger on focus.
3. **Revision block on every page.** "Rev. 14 · 2026-11-20 · `a1b2c3d`", built at build time from `git log`, links to the diff on GitHub. It doubles as the "last updated" stamp and feeds X-ray. *Basis:* the prior report's X-ray concept. It reads naturally as a document header, not a gimmick.
4. **Print stylesheet → one-page CV / "controlled copy".** `@media print` turns the site into a typeset CV: drop interactive chrome, set `@page` margins and a running header ("Uncontrolled when printed · Rev. 14"), expand link URLs, and fold sidenotes into footnotes. *Cost:* CSS only. Support for `@page` margin boxes in Chromium was not verified.
5. **URL-addressable index views.** `?view=map&domain=infra` restores the Flip state, Back restores scroll, and the Flip is interruptible mid-flight. *Basis:* Vercel and Rauno.
6. **"Key to symbols" legend instead of ⌘K.** `?` opens a legend styled as a drawing's key, listing single-letter shortcuts (`x` X-ray, `t` theme, `j`/`k` next and previous section, `m` minimap bookmark) with platform symbols. Shortcuts do not fire inside form fields, can be switched off (WCAG 2.1.4), and run unanimated. *Basis:* Vercel, Emil, Rauno, and the ⌘K commoditisation evidence.
7. **Minimap scroll landmark.** Press `m` or double-click the minimap to drop a pencil tick at the current position, and press again to jump back. The tick is also a focusable button. *Basis:* Rauno's scrollbar-landmark prototype. No personal site was found doing this.
8. **Row focus in the project index.** Hover and `:focus-within` on a `<tr>` reveal a margin "callout" with the year, role and outcome, without dimming the other rows. Numbers use `tabular-nums`, and Enter opens the case study through the existing view transition. *Basis:* Vercel and Emil's tooltip timing (delay the first, instant for neighbours).
9. **Palette-aware browser chrome and selection.** Each palette (paper, ink, blueprint, X-ray) updates `<meta name="theme-color">` and `color-scheme`. `::selection` reads as a yellow highlighter on paper and a red redline in X-ray mode. *Basis:* Vercel. Check contrast for selected text.
10. **Calm theme switch.** An instant swap when triggered by key, and a ≤200 ms root view-transition crossfade when clicked, explicitly not the circle reveal. *Basis:* Q2 commoditisation evidence and Emil's keyboard rule.
11. **Focus ring as a drafting mark.** A 2 px blueprint-coloured `:focus-visible` outline with offset, never covered by the sticky header (`scroll-padding-top`). *Basis:* Vercel and WCAG 2.2 SC 2.4.11.
12. **Typographic hygiene pass, enforced in CI.** Curly quotes, "…", `&nbsp;` before units, `translate="no"` on identifiers, `text-wrap: pretty` / `balance`, and `hanging-punctuation` in Safari. A build-time lint (for example a remark or Sätteri step) catches straight quotes. *Basis:* Vercel. It also gives X-ray something to show ("0 straight quotes").
13. **404 as an erratum notice.** "Erratum: §N not found in Rev. 14", with nearest-match links computed at build time from the sitemap, and the revision block shown. Unsourced idea, cheap, and on-concept.
14. **Colophon page.** Fonts, grid, build pipeline, page weight and the "rules this site follows" (the timing budget from Q3), linked from the footer and from X-ray. *Basis:* Lynn Fisher's habit of writing up each refresh (prior report). It turns craft into evidence for a recruiter without on-page spectacle.
15. **Optional: one rare "boop".** The document seal or stamp in the header gives a single self-expiring rotation on click, silent and disabled under reduced motion. *Basis:* Josh's boop. Include it only if nothing else on the page moves for delight.

**Explicitly excluded:** ⌘K palette, circle-reveal theme toggle, tab-title swap, scramble text, custom cursor or magnetic buttons, ambient sound (Josh's "controversial" caveat, plus the hiring "overengineered" risk), and console-message ASCII art. The last is common and low-signal, but harmless if kept to one line pointing to the colophon.

### Gaps
- None of the shortlist has been user-tested.
- "Novel in combination" is judged against the sources reviewed here and the prior report, not against a systematic survey of personal sites.
- `@page` margin-box support and `::highlight` edge cases need checking against current MDN compatibility data before implementation.
