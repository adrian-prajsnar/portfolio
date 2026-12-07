# Award-winning and widely praised minimal personal portfolios (2025–2026): signature details and fit with a technical-drawing portfolio

Research note: about 17 tool calls (searches and fetches). WebFetch converts pages to text, so motion, cursor, sound and hover behavior on live sites mostly could **not** be observed. Claims about interactions are limited to what the text shows. Many search results were SEO listicles (Colorlib, Hostinger, B12 and similar) and are treated as weak signals.

## Which personal portfolios won or were featured in 2025–2026, and what detail made each stand out?

### Takeaway
Awwwards' 2025–2026 portfolio winners are mostly studios, agencies and heavy WebGL/motion sites (for example Bruno Simon's 3D portfolio, Site of the Month January 2026). Few are minimal personal sites. The best-documented minimal winner in this set is Elliott Mangham (SOTD Dec 2, 2025). Its memorable details are small "operational" touches (a pre-filled brief email, keyboard hints, an availability badge, numbered section markers), not spectacle.

### Cited Findings
- Awwwards' "Portfolio Honors" listing, page 1, for 2025–2026 includes: Jesper Landberg (SOTD Sep 29, 2026), NOTHIN' / noth.in by Thomas Carré (SOTD Aug 10, 2026), Pacôme Pertant (SOTD Jun 9, 2026), Bruno Simon (Portfolio Honors Dec 2025, SOTM Jan 2026), Artiom Yakushev (SOTD Dec 27, 2025), Elliott Mangham (SOTD Dec 2, 2025), Olha Lazarieva (SOTD Oct 2, 2025), and Gianluca Gradogna (SOTD Jan 23, 2025). Most of the others are studios or agencies (Lama Lama, Studio Null, Phantom.Land, Fiddle.Digital, Form&Fun, and more). Nearly all also carry the Developer Award. — [Awwwards portfolio winners](https://www.awwwards.com/inspiration_search/winner_category_portfolio/)
- Elliott Mangham (elliott.mangham.dev, SOTD Dec 2, 2025) has the following details, per the page text:
  - a 0–80% percentage preloader
  - an expandable "CREDENTIALS OPEN[+]" control that reveals credentials and awards
  - superscript numbered section markers ("Projects ①", "Awards ②")
  - uppercase micro-labels
  - a local-time line ("England — UK time [--:--]")
  - an availability badge ("Booking from December 2026")
  - a keyboard hint next to project links ("RETURN KEY [ENTER] ↵")
  - a mailto that opens a **pre-filled brief template** (name, company, scope, budget, timeline, timezone)
  - a stats disclaimer ("Figures describe our clients, not value created")

  — [elliott.mangham.dev](https://elliott.mangham.dev)
- Rauno Freiberg (rauno.me) has a deliberately sparse homepage:
  - a typographic manifesto made of repeated sentences ("Make it fast." "Make it beautiful." … "Make it soulful." "Make it.")
  - click-to-copy email with a "Copied" state
  - **year links (2023, 2022) to archived earlier versions of the site** on subdomains
  - a footer that repeats the navigation as icons

  — [rauno.me](https://rauno.me)
- Lynn Fisher's site labels itself with a version number ("v. XIX") that links home, alongside an Archive section. She is described as known for her "yearly portfolio refresh." I could not confirm what the 2025 or 2026 versions look like. — [lynnandtonic.com](https://lynnandtonic.com/); [web.dev community highlight](https://web.dev/community-highlight-lynn-fisher/)
- Paco Coursey (paco.me) runs a single text page with sections: Building / Projects / Writing / **Now** / Connect. The footer carries a motto plus a year ("Pray at the altar of hard work." "2025"). The Now section mixes personal notes with playlists. — [paco.me](https://paco.me)
- Emil Kowalski (emilkowal.ski) has a text-first homepage with a "**Today**" status block ("Currently taking a break from work"), short project lines, and an essay list with one-line deks. A top banner shows a live enrollment countdown for his course. — [emilkowal.ski](https://emilkowal.ski)

### Inferences
- Minimal personal sites rarely win Awwwards SOTD. The jury favors motion and WebGL. "Widely praised" minimal sites (Rauno, Paco, Emil, Lynn Fisher) earn their reputation through craft depth and writing, not awards. Use awards as a loose signal only for this concept.
- Elliott Mangham's details translate well to a technical-drawing site:
  - The pre-filled brief maps to a "Request for Quote / RFQ form" or an "Engineering Change Request" mailto with fields.
  - The numbered section markers map to drawing sheet numbers, which the site may already partly echo through its balloon callouts.
  - The keyboard hint maps to a keymap legend in the title block.

### Gaps
- I could not observe interactions on Jesper Landberg, noth.in, Pacôme Pertant or Olha Lazarieva. The fetched text gives no reliable detail, and the Awwwards detail pages returned 404.
- minimal.gallery and Godly category pages could not be fetched (404 or no results). I found no 2025–2026 SiteInspire, CSS Design Awards or FWA personal-portfolio winners with verifiable details.
- Page 2 of the Awwwards portfolio listing was not checked.

## Which "signature details" recur in minimal winners, and which now read as template?

### Takeaway
Live local time, click-to-copy email, a Now/Today status block, a colophon/uses/now page trio, and percentage preloaders are everywhere. A Sep 2026 GitHub redesign PR copies the "live clock + copy-email" pair explicitly from other portfolios, which is good evidence that these read as template. What still reads as distinctive is **a version/revision history of the site itself**, **a dense dated archive of experiments**, and **specific copy** (manifestos, disclaimers, a pre-filled brief).

### Cited Findings
- A Sep 25, 2026 portfolio redesign PR describes a "quieter, editorial design-engineer look" drawn from three other portfolios. It adds "live Pune time", a copy-email button with an animated check, a "focus list" and a writing list. The detail set is being cloned between sites. — [GitHub PR bprathamesh20/portfolio#3](https://github.com/bprathamesh20/portfolio/pull/3)
- Many independent implementations of a "Spotify now playing" plus local-time widget exist, including a ready-made Framer marketplace component. The widget is now a commodity. — [Mazagonzalez/portfolio PR #10](https://github.com/Mazagonzalez/portfolio/pull/10); [Framer marketplace component](https://www.framer.com/marketplace/components/spotify-now-playing/)
- Now pages are an IndieWeb convention, credited to Derek Sivers (a single newsletter source). The indie web revival also brought back guestbooks. — [Alex Hyett newsletter](https://www.alexhyett.com/newsletter/the-indie-web-is-the-new-and-the-old-web/); [deadparrotbbs](https://deadparrotbbs.com/why-personal-websites-are-coming-back/)
- In a Hacker News "Ask HN: Do you have a colophon?" thread, developers share colophon, now and uses pages, a tech-stack page, and a `human.json` file. Nobody debated whether these are cliché. — [HN thread](https://news.ycombinator.com/item?id=48248141)
- One commenter describes a colophon as a page or footer section that describes how the site is made and with what tools, often published at /colophon. — [HN thread](https://news.ycombinator.com/item?id=48248141); example: [Maggie Appleton colophon](https://maggieappleton.com/colophon)
- Elliott Mangham's 2025 SOTD site uses three of these at once: a local-time clock, a percentage preloader and an availability badge. They are acceptable even on award sites. — [elliott.mangham.dev](https://elliott.mangham.dev)

### Inferences
- **Overused or template:** a generic live clock, Spotify now-playing, an "available for work" pill, copy-email toasts, percentage preloaders, and custom blob cursors. These are inference from cloning evidence, not from a survey. Each is fine only if recast in the drawing idiom, for example time printed as a drawing **DATE / CHECKED** field, not as a floating clock.
- **Still distinctive:**
  - a **revision history of the site** (Rauno's year subdomains, Lynn's "v. XIX"). This maps directly onto a drawing **revision block** (REV A/B/C, date, description, approver) that links to archived builds.
  - a **dated experiment archive** (Rauno /craft)
  - **voice-heavy microcopy** (manifesto, disclaimers)
- A colophon is low-risk and fits the concept almost too well: a "Bill of Materials / Specification" sheet. It is common, though, so its value lies in being generated (exact dependency versions and build hash), not hand-written. The existing X-ray mode already shows git revision and page weight, so the colophon should add new information (fonts with licenses, build time, hosting, carbon/weight budget history) rather than repeat it.

### Gaps
- I found no article or survey that explicitly ranks portfolio clichés for 2025–2026. The "overused" judgments above rest on observed cloning, not on a published critique.
- Sound toggles, cursors and easter eggs could not be verified on any 2025–2026 winner via text fetch.

## What do craft-known design engineers do on their personal sites that is distinctive?

### Takeaway
Their homepages are almost aggressively plain text. The distinction lives in a **separate dated lab or craft index** (Rauno: about 80 experiments, 2021–2026), **archived past versions** (Rauno, Lynn Fisher), **teaching products** (Emil's and Josh Comeau's interactive courses), and **voice** (manifestos, Now/Today notes, a footer motto). Notably, Rauno's craft index already contains "X-Ray Interaction" (May 2024) and "Minimap" (Apr 2024). The target site's X-ray mode and minimap echo known Rauno experiments, so new ideas should avoid more of that lineage.

### Cited Findings
- Rauno's /craft lists about 80 dated items. Examples include Hold Enter to confirm (Nov 2021), Command Menu (Nov 2021), Precision/Fractional/Graph sliders (2023), **X-Ray Interaction (May 2024)**, **Minimap (Apr 2024)**, Inline Conversion (Nov 2024), Word Lookup (Jan 2024), Focus Reading (Jul 2022), Sidebar (Feb 2025), Testimonials (Sep 2025), Combobox (Dec 2025), History of Software Design (Feb 2026), DD System (Jun 2026) and Vercel Agent (May 2026). — [rauno.me/craft](https://rauno.me/craft)
- Rauno launched Devouring Details (Jul 2025 per /craft), described by a third party as 23 chapters with downloadable React components focused on interaction details. — [yespress profile](https://yespress.io/rauno-freiberg) (third-party, unverified); [rauno.me/craft](https://rauno.me/craft)
- Paco Coursey's homepage is text-only, with a "Craft — Implementing interfaces and interactions" link, a Now section and a dated motto footer. — [paco.me](https://paco.me)
- Emil Kowalski's homepage is text-only, with a Today status, projects (Sonner, Vaul, animations.dev, aiforui.dev) and essays such as "You Don't Need Animations". — [emilkowal.ski](https://emilkowal.ski)
- Josh W. Comeau launched Whimsical Animations in early access on Sep 24, 2025. It is an interactive course in which you learn "by editing live demos rather than watching screencasts". The first module covers DOM-node particle effects. A third-party page lists a different date, which conflicts. — [Josh's newsletter](https://www.joshwcomeau.com/email/2025-09-25-secret-ingredient/); [whimsy.joshwcomeau.com](https://whimsy.joshwcomeau.com/)

### Inferences
Ideas that are new to the target site, with their fit, effort and risk:

1. **Revision block plus archived builds.**
   - What it is: add a drawing-style REV table (rev letter, date, change description, "DRN/CHK" initials) and deploy each major version to a permanent URL.
   - Evidence: Rauno's year subdomains, Lynn Fisher's v. XIX.
   - Fit: excellent, since title blocks always carry revisions.
   - Effort: low to medium (static deploy per tag).
   - Risk: low. Keep old builds `noindex`.
2. **Engineering Change Request contact.**
   - What it is: a mailto or form pre-filled as an ECR/RFQ with fields (scope, constraints, timeline, timezone).
   - Evidence: Elliott Mangham's pre-filled brief.
   - Fit: excellent.
   - Effort: low.
   - Risk: low. Keep the plain email visible as well.
3. **Drawing-notes manifesto.**
   - What it is: a "GENERAL NOTES: 1. MAKE IT FAST. 2. …" block in the style of drawing notes.
   - Evidence: Rauno's repeated-sentence manifesto.
   - Fit: excellent.
   - Effort: trivial.
   - Risk: derivative if the wording mirrors Rauno, so write it in your own voice.
4. **Dated lab / detail sheets index.**
   - What it is: a "Detail A, B, C…" list of small dated interaction studies, each a mini drawing sheet.
   - Evidence: Rauno /craft, Paco "Craft".
   - Fit: strong ("DETAIL A — SCALE 2:1").
   - Effort: ongoing.
   - Risk: an empty or abandoned lab reads worse than none, so launch with 5 or more entries.
5. **Status as a drawing field.**
   - What it is: replace any Now/Today idea with title-block fields (STATUS: IN SERVICE / AVAILABLE FROM; DATE; SHEET n OF m).
   - Evidence: Emil's Today, Paco's Now, Elliott's booking badge.
   - Fit: strong.
   - Effort: low.
   - Risk: stale dates; generate them from the build or from a single config.
6. **Interactive, editable demos inside case studies.**
   - What it is: a parameter slider on an architecture diagram, for example load versus latency.
   - Evidence: Josh's "learn by editing live demos" philosophy.
   - Fit: good ("adjustable dimension").
   - Effort: medium to high.
   - Risk: JS weight, which conflicts with the site's "JS shipped" metric. Island-load these demos.
7. **Keymap legend.**
   - What it is: a small keyboard legend in the title block.
   - Evidence: Elliott's "RETURN KEY [ENTER] ↵" hints; Rauno's "Hold Enter to confirm" and command-menu work.
   - Fit: good.
   - Effort: low to medium.
   - Risk: shortcuts can collide with screen readers and browsers, so avoid single-letter keys without modifiers or make them toggleable (WCAG 2.1.4).
8. **Microcopy disclaimers / tolerances.**
   - What it is: honest qualifiers on stats, such as "± tolerances" next to impact numbers ("Figures describe our clients, not value created").
   - Fit: excellent (dimension tolerances).
   - Effort: trivial.
   - Risk: none.

### Gaps
- I could not verify the current personal sites of Linear or Vercel design-team members beyond Emil and Paco, Brittany Chiang's latest version, or whether Josh Comeau's blog uses sound in 2025–2026. The search returned only his separate `use-sound` package, without a citable page.
- I could not verify Lynn Fisher's 2025 or 2026 refresh concepts; the thoughts URL returned 404.
- I could not observe how sites behave with motion, cursors and sound, since text-only fetching cannot capture them. A browser-based pass would be needed to confirm hover, cursor and audio details.
