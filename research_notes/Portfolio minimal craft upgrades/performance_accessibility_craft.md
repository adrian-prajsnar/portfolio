# Performance & Accessibility as Visible Craft (and where "wow" backfires)

Research date: 2026-11-24. Scope: ideas for a static Astro technical-drawing-style portfolio that already ships an X-ray perf ledger (weight, requests, CLS, LCP), ~4 kB JS, native view transitions, prefers-reduced-motion support, a skippable <2 s arrival animation, and self-hosted IBM Plex. ~15 tool calls; several expert sources (Roselli, Watson, Fisher) were not surfaced by search and are listed as gaps.

## Q1. Surfacing performance as a feature (size badges, page-weight readouts, speculation rules / instant navigation)

### Takeaway
Lightweight-web communities (512KB Club, 250KB Club, Low-tech Magazine's solar site) show that page weight works as an identity and a "sport", which the site's X-ray ledger already does. The biggest remaining perceived-speed gain is Speculation Rules prerendering. In late 2026 it is still Chromium-only and experimental in Astro, but it is cheap to add, degrades gracefully, and pairs well with an "instant navigation" annotation in the drawing.

### Cited Findings
- **512KB Club:** sites must keep total uncompressed resources under 512 KB and have real content. Tiers are green (<100 KB), orange (<250 KB) and blue (<512 KB). Membership is checked manually. — [512KB Club FAQ](https://512kb.club/faq/); founded by Kev Quirk per [member blog](https://eklausmeier.lima-city.de/blog/2023/05-19-member-of-512kb-club)
- **250KB Club:** inspired by 1MB.club. It lists URL, total weight and "content ratio", measured with YellowLabTools. — [250kb-club GitHub](https://github.com/nkoehring/250kb-club)
- The clubs measure page weight inconsistently: one asks "web pages or websites?" — [250kb-club discussion #414](https://www.github.com/nkoehring/250kb-club/discussions/414)
- A member site was dropped from the 250KB Club because Google Fonts added more than 330 kB, so font weight is the usual failure mode. This supports self-hosting subsetted Plex. — [member blog 2024](https://eklausmeier.lima-city.de/blog/2024/01-20-member-of-250kb-club)
- A third-party article titled "The 512KB Club makes page weight feel like a sport" frames page weight as gamified craft. I saw only the title and did not read the article. — [webiano.digital](https://webiano.digital/the-512kb-club-makes-page-weight-feel-like-a-sport/)
- **Low-tech Magazine (solar-powered website):** average page weight is below 0.5 MB, about a fifth of the old design. The server runs on a balcony solar panel and can go offline. The site shows battery status visibly. Its page headers render "Battery used / Battery charging"; I inferred the visible battery meter from those page titles. — [Low-tech Magazine: the solar website](https://solar.lowtechmagazine.com/about/the-solar-website/); [2023 rebuild](https://solar.lowtechmagazine.com/2023/06/rebuilding-a-solar-powered-website). Older info: the core design dates from 2018, with the theme rebuilt in 2023.
- **Speculation Rules support (Chrome docs, current):** prerender via the address bar has existed since Chrome/Edge 109. Speculation Rules `eagerness` arrived in Chrome/Edge 121. Firefox is listed as "Technology Preview supported" and Safari as "behind a flag". — [Chrome for Developers: Prerender pages](https://developer.chrome.com/docs/web-platform/prerender-pages)
- **Conflicting support data:** another Chrome page lists Firefox as unsupported. Caniuse lists the Safari iOS prerender key as unsupported and shows Chrome Android prerender from v148, not 109. — [Chrome blog](https://developer.chrome.com/en/blog/prerender-pages/); [caniuse](https://caniuse.com/mdn-html_elements_script_type_speculationrules_prerender). MDN marks the API experimental and not Baseline; detect it with `HTMLScriptElement.supports("speculationrules")`. — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API)
- **Eagerness behaviour (2025–2026 changes):**
  - `conservative` fires on pointer or touch down.
  - `moderate` fires after a 200 ms hover or on pointerdown on desktop. On mobile it fires 500 ms after scrolling stops, for anchors near the last pointer down (changed August 2025).
  - `eager` fires after a 10 ms hover on desktop (Chrome 143). On mobile it fires 50 ms after an anchor enters the viewport (changed January 2026).
  - Chrome limits for eager/moderate are 2 prerenders on desktop (FIFO), and 6 prefetches and 2 prerenders on mobile (mobile prefetch raised to 6 in Chrome 150).
  - — [Chrome for Developers](https://developer.chrome.com/docs/web-platform/prerender-pages)
- **Prerender risks:** prerendering uses extra memory and bandwidth, so sites should avoid over-prerendering. Chrome skips speculation under Save-Data, Energy Saver on low battery, memory pressure, when the user turns off "Preload pages", and for background tabs. Intrusive APIs are deferred until activation. Cross-origin iframes don't render until activation. The claimed benefit is "near zero LCP", reduced CLS and improved INP. These claims are qualitative; I found no numbers on the page. — [Chrome for Developers](https://developer.chrome.com/docs/web-platform/prerender-pages)
- A `prerender_until_script` origin trial is running from Chrome 144. It sits between prefetch and full prerender. — [Chrome blog](https://developer.chrome.com/blog/prerender-until-script-origin-trial?hl=en)
- **Astro integration:**
  - `prefetch` strategies are `hover` (default), `tap`, `viewport` and `load`. Slow connections and data-saver mode fall back to `tap`.
  - `<ClientRouter />` turns on `prefetchAll` by default.
  - Speculation-Rules prerender needs the **experimental** `clientPrerender` flag. `eagerness` was added in astro@5.6.0, and Astro recommends `moderate` for large link sets.
  - Safari has no `<link rel=prefetch>`, so Astro falls back to `fetch()`, which needs cache headers. Firefox may abort prefetches without cache headers.
  - — [Astro docs: Prefetch](https://docs.astro.build/en/guides/prefetch/)

### Inferences
- **Idea: "instant navigation" annotation.** Add a Speculation Rules `<script type="speculationrules">` block (or Astro's experimental `clientPrerender`) with `moderate` eagerness for same-site links. Then report it in the X-ray ledger, e.g. a row "NAV: prerendered (0 ms)" set from `document.prerendering` or the `activationStart` field of the navigation entry. These two APIs come from my own knowledge of the Prerender API and were not verified this session.
  - **Fit:** it reads like a drawing callout ("pre-fabricated").
  - **Effort:** low. It is one JSON block, needs no JS dependency, and has no effect on unsupported browsers.
  - **Risks:**
    - Wasted bandwidth and double-counted analytics. The site has no analytics, so this risk is minor.
    - Chromium-only benefit. Firefox and Safari users get nothing, but nothing breaks.
    - The site already uses native cross-document view transitions. Check that prerendered navigations still animate. I did not read the docs section on this (page truncated).
- **Idea: weight-tier stamp.** Show a drawing-style "revision stamp" with the 512KB Club tier (for example "CLASS: GREEN <100 KB"). It turns a number into a recognisable badge. Self-report it only if it is accurate under the club's uncompressed rule. Joining the club gives an external example URL and a backlink.
- **Idea: budget line.** Display the page weight against a declared budget, e.g. "4.1 kB / 15 kB JS budget". A tolerance/limit framing ("±") matches engineering drawings. Effort is low, because the ledger already measures weight.
- Keep the ledger's existing "live measurement" honesty. Static claims such as "loads in 0.3 s" go stale, while measured values build credibility.

### Gaps
- I found no measured study of how much Speculation Rules improve *perceived* speed on small static sites. Chrome's claims are qualitative.
- I could not confirm Firefox or Safari shipping status as of November 2026; the sources conflict. Check caniuse before writing copy that claims cross-browser instant navigation.
- I did not collect specific personal-portfolio URLs that display "this page weighs X kB" in a footer. Search found the clubs and Low-tech Magazine, not individual portfolios.

## Q2. Accessibility as craft (focus styles, shortcuts, skip links, reduced motion, forced colors, text resize, accessible diagrams)

### Takeaway
The craftsman-like moves are: a distinctive but WCAG-conformant focus indicator, which can be styled as a drafting "selection box"; no single-key shortcuts unless they can be disabled or remapped; reduced-motion alternatives built on crossfades rather than plain "off"; semantic HTML so forced-colors mode needs very little special CSS; and SVG diagrams that use role="img" with title/desc and aria-labelledby. The 2026 WebAIM Million shows the web getting *worse*, so visible a11y craft stands out more.

### Cited Findings
- **WebAIM Million 2026** (February 2026 scan, published March):
  - average errors per page rose from 51 to 56.1 (+10.1%), the first reversal in eight editions
  - 95.9% of home pages had detectable WCAG 2 failures, up from 94.8%
  - average elements per page reached 1,437 (+22.5% in a year)
  - more than 133 ARIA attributes per page, over 6x the 2019 figure
  - — via [Aaron Gustafson summary](https://www.aaron-gustafson.com/notebook/links/the-webaim-million-the-2026-report-on-the-accessibility-of-the-top-1000000-home-pages/), [Priority Pixels](https://prioritypixels.co.uk/insights/web-accessibility-is-getting-worse-according-to-the-2026-webaim-million-report/), [Agiledrop](https://www.agiledrop.com/blog/web-accessibility-just-got-worse-a-year-into-eaa-enforcement)
  - These figures come from secondary summaries. The primary report is at [webaim.org/projects/million](https://webaim.org/projects/million/), but I did not verify the full breakdown there.
- **Focus indicators:** Sara Soueidan's guide covers designing WCAG-conformant indicators. Non-text Contrast requires 3:1 against adjacent colours, and her guide includes a "universal" two-tone indicator example. — [Sara Soueidan](https://sarasoueidan.com/blog/focus-indicators/)
- In WCAG 2.2, Focus Appearance became **2.4.13 at Level AAA**; it was simplified and moved from AA during finalisation. 2.4.11 and 2.4.12 cover Focus Not Obscured. — [W3C Understanding 2.4.13](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance); [tempertemper](https://tempertemper.net/blog/focus-appearance-explained). Soueidan's guide was written against drafts, so its SC numbering may differ.
- **Keyboard shortcuts:** WCAG 2.1.4 Character Key Shortcuts (Level A) applies to single-character shortcuts. They must be turn-off-able, remappable to include a modifier, or active only on focus. Speech-input users trigger them by accident. Gmail is the cited example of an on/off setting. — [W3C Understanding 2.1.4](https://www.w3.org/WAI/WCAG21/Understanding/character-key-shortcuts); [Deque](https://dequeuniversity.com/resources/wcag2.1/2.1.4-character-key-shortcuts)
- **Reduced motion:**
  - Smashing recommends replacing large page transitions with a crossfade, i.e. swapping motion for an opacity fade, rather than removing them. — [Smashing 2020](https://www.smashingmagazine.com/2020/09/design-reduced-motion-sensitivities)
  - The "no-motion-first" approach starts from the static version and adds motion under `prefers-reduced-motion: no-preference`. — [Frontend Focus link](https://frontendfoc.us/link/105485/rss); see also [Josh Comeau](https://joshwcomeau.com/react/prefers-reduced-motion/) and [web.dev](https://web.dev/articles/prefers-reduced-motion)
  - These sources date from 2020–2021, but the guidance is stable.
- **Forced colors:**
  - Eric Bailey's central point: "How to design for Windows High Contrast / Forced Colors Mode: You don't." Semantic HTML does most of the work; check the places where it isn't used. — [Smashing 2022, Eric Bailey](https://smashingmagazine.com/2022/03/windows-high-contrast-colors-mode-css-custom-properties)
  - `forced-colors` replaces `-ms-high-contrast`. — [MDN forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)
  - Roselli covers WHCM and the CSS system colours (`CanvasText`, `Highlight`, etc.). — [Adrian Roselli 2021](https://adrianroselli.com/2021/02/whcm-and-system-colors.html)
  - Windows now calls the feature "Contrast Themes". — [Harvard HUIT, May 2026](https://accessibility.huit.harvard.edu/news/2026/05/deep-dive-contrast-themes)
  - Chrome DevTools can emulate it under Rendering > "Emulate CSS media feature forced-colors". — [Smashing 2022](https://smashingmagazine.com/2022/03/windows-high-contrast-colors-mode-css-custom-properties)
- **Accessible SVG diagrams:**
  - Pattern: `<svg role="img" aria-labelledby="t d">` with `<title id="t">` and `<desc id="d">`. `aria-labelledby` has better screen-reader support than `aria-describedby` here. — [CSS-Tricks](https://css-tricks.com/?p=243138); [TPGi](https://tpgi.com/using-aria-enhance-svg-accessibility)
  - Smashing's screen-reader comparison placed this pattern in the best-performing group for extended descriptions. — [Smashing 2021](https://smashingmagazine.com/2021/05/accessible-svg-patterns-comparison/)
  - Use `role="group"` for composite illustrations with meaningful parts. — [data.europa.eu guide](https://data.europa.eu/apps/data-visualisation-guide/accessible-svg-and-aria)

### Inferences
- **Idea: drafting-style focus ring.** Use a two-tone dashed "selection box" focus style, like a CAD selection marquee: dark outline plus light halo per Soueidan's universal pattern, with `outline-offset` and corner tick marks via `outline` or `box-shadow`.
  - **Fit:** high.
  - **Effort:** low (CSS only).
  - **Risk:** dashed outlines can fall below 3:1 at small sizes; check contrast. In forced-colors mode, `box-shadow` is removed, so rely on `outline` with `Highlight`/`CanvasText`.
- **Idea: keyboard-shortcut "legend".** Shortcuts shown in a drawing-style legend table, opened with `?`.
  - **Fit:** high, since drawings have legends.
  - **Effort:** low–medium, a few hundred bytes of JS.
  - **Risk:** `?` and single letters fall under 2.1.4, so either use modifier keys or provide a visible on/off toggle. Never hijack keys inside inputs. Discoverability needs a visible hint, e.g. "Press ? for keys" in the title block.
  - The value for recruiters is low (see Q3), so keep it optional and tiny.
- **Idea: annotated skip link.** A visible-on-focus skip link styled as a drawing leader line ("→ SECTION A"). Low effort, high fit, essentially no risk.
- **Idea: reduced-motion variant shown as a "static view".** Under reduced motion, crossfade the arrival animation (or show the final frame with a brief opacity fade) instead of dropping it. Optionally annotate it in the ledger ("MOTION: reduced — honoured"), which surfaces the accessibility work as craft.
- **Idea: forced-colors as an "alternate plot style".** Technical drawings are already monochrome line art, so the aesthetic can survive forced colors if lines use `currentColor`/`CanvasText` and SVG strokes avoid hard-coded fills. Test this in DevTools emulation. Effort is low if the CSS uses custom properties.
- **Text-size resilience.** Test at 200% text zoom (WCAG 1.4.4), 320 CSS px reflow (1.4.10) and text-spacing overrides (1.4.12). Fixed-geometry drawing frames and title blocks are the likely failure point. I did not fetch sources for these SC numbers this session; they come from my own knowledge of WCAG.
- **Accessibility ledger rows.** Add rows next to the perf rows, such as "Landmarks: 4 · Headings: h1→h3 no skips · Focusable: N · Motion: honoured". This makes accessibility visible in the same honest, measured voice as the performance figures. Risk: implying it is "fully accessible" from automated counts. Automated checks catch only a subset of issues (WebAIM states this regularly), so word the rows as measurements, not certification.

### Gaps
- I found no specific articles by Adrian Roselli on keyboard shortcuts, or by Léonie Watson or Carie Fisher on SVG, through search. Their positions are not represented beyond Roselli's WHCM post.
- I found no portfolio examples with a "personality" focus style or shortcut legend that I could cite by URL.
- I did not verify the full WebAIM 2026 breakdown (top failure types, percentages) from the primary source.

## Q3. How recruiters and hiring managers spend time on portfolios; animation-heavy portfolios backfiring

### Takeaway
Rigorous data is thin. The only well-known eye-tracking study covers résumés, not portfolios: about 7.4 s initial screen (Ladders, 2018), and the methodology has been criticised. Portfolio "30 seconds / 55 s / 90 s / 2–3 min" figures come from blogs and opinion pieces. For engineers, reviewers check GitHub or the work quickly and seldom read bios first. NN/g evidence says repeated or unskippable animation becomes annoying, so the arrival animation should stay short, skippable and first-visit-only, which the site already does.

### Cited Findings
- **Ladders 2018 eye-tracking:** recruiters' average initial résumé screen was 7.4 s, up from about 6 s in 2012. Almost 80% of review time went to name, current and previous title/company, dates and education. The 2012 study used 30 recruiters. — [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/); [Ladders PDF](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf)
- **Criticism:** the Ladders report doesn't disclose the recruiter count or experience for the update and reads as a how-to guide. — [ERE](https://www.ere.net/articles/is-the-6-second-resume-scan-a-myth). This is older info (2018), and it covers résumés, not portfolios.
- **Portfolio review-time claims:**
  - "30 seconds to reject" is an opinion piece, not a study. — [UX Collective](https://uxdesign.cc/only-30-seconds-to-reject-your-portfolio-8cb14ac70674)
  - A design-recruiter survey (100+ responses) on portfolio review exists. — [UX Collective](https://uxdesign.cc/ever-wonder-how-recruiters-look-at-your-design-portfolio-cc8dd1ecb698). Red-flag percentages attributed to a survey (low visual quality 55%, hard to navigate 48%, obvious AI overuse 43%, overly long 42%) came through search summaries, and I could not verify the original source.
  - Other figures (55 s, 90 s, 2–3 min averages) conflict and are unsourced.
- **Developer portfolios:**
  - Guides say reviewers spend about 30 s on a GitHub profile (pinned repos, contribution graph), recommend leading with work rather than a bio, and recommend a simple, fast, mobile-friendly site. — [DEV Community checklist](https://dev.to/_d7eb1c1703182e3ce1782/developer-portfolio-checklist-20-things-hiring-managers-look-for-388p); [devbio.me](https://devbio.me/blogs/developer-portfolio-guide-2026)
  - Some say a custom site adds polish but "is not the gate". — [job200](https://www.job200.com/blog/github-vs-personal-portfolio-website-what-tech-recruiters-actually-check)
  - These are SEO-style blogs with low evidential weight.
- **NN/g on animation** (Aurora Harley, "Animation for Attention and Comprehension", 2014; older but foundational):
  - Animation helps when it draws attention to something actionable, shows relationships, or gives feedback on user actions; feedback should start within 0.1 s.
  - It hurts when peripheral motion competes with content, when it repeats ("nice the first time, but now it's getting annoying"), when sequences are unskippable and purposeless (the Newton Running menu example), or when motion displaces text.
  - The evidence is qualitative observation from user testing, not a controlled study.
  - — [NN/g](https://www.nngroup.com/articles/animation-usability/)
- **Scroll-triggered animation:** NN/g testing is reported to show participants becoming impatient and assuming the system was slow ("I just want to see the info without having to wait for some cool movement"). — via secondary [Trevor Calabro Substack](https://trevorcalabro.substack.com/p/most-ui-animations-shouldnt-exist). I did not verify this against the primary NN/g article.
- **Stanford GSB (November 2025):** in a study of 100 sites, 59% had moving loading animations, with an average 5.7 s wait. In experiments with more than 1,400 participants, *moderate*-speed animations produced the lowest perceived wait. — [Stanford GSB Insights](https://gsb.stanford.edu/insights/wait-it-faster-isnt-always-better-when-online-content-loading); [Stanford News](https://news.stanford.edu/stories/2025/11/online-content-loading-animations-speed-research). This concerns *waiting* states, which matter less for a near-instant static site.
- Portfolio guides list "a full-screen animation that takes 4 seconds to load" as a mistake and note that visitors leave if a site takes 5 s or makes them guess where to click. — via search summaries of [fueler.io](https://www.fueler.io/blog/your-portfolio-has-7-seconds-what-recruiters-look-at-first) and [webdesignerdepot](https://webdesignerdepot.com/30-seconds-to-impress-8-expert-tips-to-ensure-your-portfolio-gets-noticed/). These are low-evidence blog sources.

### Inferences
- Assume reviewers give the site a few seconds to tens of seconds before deciding. The first viewport must show who, role, and best work plus a contact path, and no feature should delay that.
- The existing arrival animation fits the NN/g guidance (short, skippable, first visit only). Make sure it never replays on repeat visits or view-transition navigations, never blocks reading, and never displaces text.
- Perf and a11y features earn their place when they are *glanceable proof*: a stamp, a ledger row, a focus ring the reviewer notices while tabbing. Features that need discovery (shortcut menus, Easter eggs) help the small fraction of technical reviewers who explore, and do little for a 30-second skim.
- Developer-portfolio reviewers may value the X-ray ledger as evidence of engineering judgement. I found no data showing that hiring managers notice or reward it; that part is an assumption.

### Gaps
- I found no rigorous (peer-reviewed or large-sample) study of time-on-page or gaze on *software-engineer* portfolio sites from 2023–2026.
- I found no hiring-manager survey that specifically measures negative reactions to animation-heavy developer portfolios. The evidence is anecdotal or from the design field.

## Q4. Website carbon / sustainability badges: credible or gimmick?

### Takeaway
Carbon badges are directional at best. The dominant model (Sustainable Web Design v4, used by Website Carbon since July 2025) still uses data transfer as its main input, which critics call a weak proxy. Estimates fell about two-thirds versus v3, which shows how model-dependent the numbers are. The W3C Web Sustainability Guidelines are still a draft Group Note, not a standard. For a precision-themed site, a gram-CO2 figure risks looking like false precision. Showing bytes, requests and cache behaviour (already measured) is more honest.

### Cited Findings
- **SWDM v4 data input:** SWDM v4 keeps data transfer as the key input "for consistency with the previous iteration". — [Sustainable Web Design: estimating digital emissions](https://sustainablewebdesign.org/estimating-digital-emissions/)
- **Website Carbon v4 switch:** Website Carbon moved to v4 on 14 July 2025. v4 estimates are lower per page view, and a 2024 projection put the reduction at roughly two-thirds versus v3. — [Wholegrain Digital](https://www.wholegraindigital.com/blog/changes-to-the-sustainable-web-design-model-and-website-carbon/); [Website Carbon: how it works](https://www.websitecarbon.com/how-does-it-work)
- **Calculator inputs:** Website Carbon uses global average grid intensity and ignores device type. — [Website Carbon](https://www.websitecarbon.com/how-does-it-work)
- **Proxy criticism:** relying on data transfer as an emissions proxy is the biggest criticism of carbon estimation tools. — [DebugBear](https://www.debugbear.com/blog/website-carbon-emissions); [Web Performance Calendar 2023](https://calendar.perfplanet.com/2023/why-web-perf-tools-should-be-reporting-website-carbon-emissions/) (which nonetheless argues perf tools should report emissions)
- Calculators "provide an illusion of accuracy" that distracts from root causes; scans can't see data-centre efficiency or caching. — [Pixeled Eggs](https://www.pixeledeggs.com/are-website-carbon-calculators-misleading/)
- **Alternative models:** DIMPACT and GreenFrame exist. DIMPACT needs inputs that are rarely available in real time; GreenFrame measures actual pages. — [DebugBear](https://www.debugbear.com/blog/website-carbon-emissions)
- **W3C WSG status:**
  - Started as a Community Group draft (September 2023: 93 guidelines, 232 success criteria). — [W3C list](https://lists.w3.org/Archives/Public/public-sustyweb/2023Sep/0000.html)
  - Moved to the W3C Sustainable Web Interest Group in October 2024. — [W3C TR](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20260122/)
  - Latest found is a Group Note Draft (July 2026), "not endorsed by W3C or its Members", seeking wide review, with no implementation reports yet. — [W3C TR July 2026](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20260724/); [W3C WSG](https://www.w3.org/tr/web-sustainability-guidelines)

### Inferences
- **Verdict: mostly gimmick as a headline number.** If used at all, present it as an annotated estimate with tolerance and method. A drawing-style note fits: "≈0.0x g CO₂e/view (SWDM v4, data-transfer model, global grid avg — order-of-magnitude only)", with the model linked. That honesty matches the precision aesthetic, whereas a bare third-party badge (an external script or image) would add requests and conflict with the ~4 kB ethos.
- Better sustainability signals the site already controls: total bytes, cache-hit / repeat-visit weight (0 kB on a warm cache), no third-party requests, and self-hosted fonts. These are measurable facts, not modelled estimates.
- Citing WSG alignment is acceptable, provided it is not presented as compliance with a W3C standard.

### Gaps
- I found no source specifically on whether recruiters or hiring managers view carbon badges positively or negatively.
- I found no independent audit of SWDM v4 accuracy against measured energy use.

### Cross-question idea shortlist (inference, derived from all findings above)

| Idea | Why it works | Example | Fit with drawing concept | Effort | Main risks |
|---|---|---|---|---|---|
| Speculation Rules prerender (moderate) + ledger row "NAV: prerendered" | Near-instant navigations in Chromium; makes speed visible | [Chrome docs](https://developer.chrome.com/docs/web-platform/prerender-pages), [Astro prefetch](https://docs.astro.build/en/guides/prefetch/) | Callout or annotation | Low | Chromium-only; Astro flag experimental; interaction with view transitions untested; wasted bandwidth |
| 512KB-Club tier stamp / JS budget line | Turns a number into a recognisable badge; community-validated | [512kb.club](https://512kb.club/faq/) | Revision stamp, tolerance | Low | Must match the club's uncompressed rule; can go stale if not computed at build time |
| Drafting "selection box" focus ring | Noticed by every keyboard reviewer; meets 3:1 | [Soueidan](https://sarasoueidan.com/blog/focus-indicators/) | Very high (CAD marquee) | Low | Contrast of dashed lines; forced-colors drops box-shadow |
| Skip link as leader line | Basic a11y, made on-brand | — | High | Very low | None significant |
| Reduced-motion crossfade + "MOTION: honoured" ledger row | Delightful rather than "off"; shows the work | [Smashing](https://www.smashingmagazine.com/2020/09/design-reduced-motion-sensitivities) | High | Low | Over-annotating |
| Forced-colors "alternate plot" check | Line-art aesthetic survives naturally | [Bailey/Smashing](https://smashingmagazine.com/2022/03/windows-high-contrast-colors-mode-css-custom-properties) | High | Low | Hard-coded SVG fills |
| Accessible SVG drawings (role=img + title/desc) | Diagrams become content for screen-reader users | [Smashing 2021](https://smashingmagazine.com/2021/05/accessible-svg-patterns-comparison/) | Core | Low–medium | Verbose or duplicated descriptions |
| `?` shortcut legend | Power-user delight | [WCAG 2.1.4](https://www.w3.org/WAI/WCAG21/Understanding/character-key-shortcuts) | Legend table | Low–medium | 2.1.4 compliance; low reviewer reach; cut first |
| Carbon estimate | Sustainability signal | [Website Carbon](https://www.websitecarbon.com/how-does-it-work) | Only as a caveated note | Low | False precision; model-dependent; third-party badge adds weight. Recommend skipping or caveating |
