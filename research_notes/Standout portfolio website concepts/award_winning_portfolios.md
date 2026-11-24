# Award-winning personal portfolio websites, 2024–2026: concepts, signature moments, and clichés

Research date: 2026-11-22. Method: Awwwards site pages, which list awards, scores, tags, "featured elements" and palette, and are reliable. Codrops case studies could not be fetched directly because they returned HTTP 403, so the Codrops details below come from search-engine summaries of those articles plus creators' and GSAP's social posts. I did not visit the live sites myself, so none of the interactions below were checked by hand. Every Awwwards site page I opened had **numeric jury scores but no written jury comments**. "Why it won" therefore has to come from score patterns and from creator write-ups, not from jury text.

## Which personal portfolios won SOTD/SOTM/SOTY or similar 2024–2026, and what was each one's central idea?

### Takeaway
Personal portfolios get many Awwwards SOTDs but rarely reach SOTM or SOTY. In 2024–2026 the standout is Bruno Simon's rebuilt driving-game portfolio, SOTM January 2026. The 2025 SOTY went to Lando Norris's site, which is personal but built by an agency. Winners split into two groups. "World/metaphor" sites use a car, a sculptor's workshop, a paper archive, a black hole, or a dream space. "Editorial/typographic" sites use near-black and white, Swiss grids, and polished transitions.

### Cited Findings

**Catalogue (personal or individual portfolios)**

1. **Bruno Simon — "Bruno's Portfolio" (Folio 2025)** — bruno-simon.com. Awwwards SOTD Jan 21, 2026 (8.11/10), then **SOTM January 2026**, plus Portfolio Honors (Dec 2025) and the Developer Award. Creativity scored 8.62, Accessibility 6.60. The Awwwards description reads "Discover the world of Bruno Simon in this creative and immersive 3D experience… And please don't break anything!" — [Awwwards](https://www.awwwards.com/sites/brunos-portfolio); [Awwwards portfolio winners](https://www.awwwards.com/websites/winner_category_portfolio/)
   - **Concept and navigation:** a driving game in a 3D world, where the car is the navigation. It supports keyboard, mouse, touch and gamepad, with boost, brake, jump, hydraulics and a map. It adds achievements, a timed circuit with a daily leaderboard, and "whispers": short public messages visitors leave, with the 30 most recent kept. Physics run on Rapier (the 2019 version used Cannon.js), and Three.js TSL renders with WebGPU and falls back to WebGL. The site is open source under the MIT licence — [search summary of HN/X/GitHub](https://news.ycombinator.com/item?id=46206531); [Bruno Simon on X](https://x.com/bruno_simon/status/1998361646939689235)
   - Simon on the effort: "6 years of thinking I can make a better portfolio. 1 year of actually building it." — [X](https://x.com/bruno_simon/status/1998361646939689235)
   - Signature moment: driving around and knocking things over, plus social traces (leaderboard, whispers) that make a portfolio multiplayer-ish.

2. **Jesper Landberg** — jesperlandberg.com. Awwwards SOTD Sep 29, 2026, Portfolio Honors (Aug 2026) and the Developer Award — [Awwwards portfolio winners](https://www.awwwards.com/websites/winner_category_portfolio/). A teardown site gives Awwwards 7.73 and FWA 84 points — [rickcreates.com](https://rickcreates.com/)
   - **Concept:** the page as a deformable material. It "bends, bulges under the cursor and can be swallowed by a black hole." The eight featured projects form "one curved ribbon" of rounded cards in black space, and text is kept very short — [rickcreates.com](https://rickcreates.com/)
   - Landberg is a two-time Awwwards Independent of the Year (2022 and 2024) — [OKAY DEV](https://okaydev.co/u/Jesperlandberg/portfolio/jesper-landberg-portfolio)

3. **Léo Parpeix — Portfolio 2026.** Awwwards SOTD Sep 14, 2026 and FWA winner. Parpeix did design and 3D; Thoma Lecornu did development — [FWA](https://thefwa.com/cases/leo-parpeix-portfolio-2026-p3); [rickcreates.com](https://rickcreates.com/)
   - **Concept:** a mascot as a stand-in for the designer. The site "is built around a moustached daisy" that stands for "his character and way of working." The first view is a 3D sculptor's workshop with the daisy in plaster on a plinth, arched windows, and its design drawing in the same frame. The goal: "balance between an immersive 3D experience and a clean 2D environment, allowing visitors to explore projects in a single scroll and understand the skill set in under 10 seconds" — [FWA via search summary](https://thefwa.com/cases/leo-parpeix-portfolio-2026-p3); [rickcreates.com](https://rickcreates.com/)

4. **Gil Huybrecht** (freelance designer and art director, Belgium). Awwwards SOTD Sep 21, 2026; Jesper Landberg is credited on it. Teardown scores are Awwwards 7.66 and FWA 83 — [rickcreates.com](https://rickcreates.com/); [Awwwards](https://www.awwwards.com/sites/gil-huybrecht)
   - **Concept:** client-first. Availability, services and awards appear on the first screen. The 19 projects sit on "one full-screen canvas, so an image can fly straight from the grid into an open project." A switch in the bottom-right corner turns the site into a **Star Wars edition** (a themed easter egg) — [rickcreates.com](https://rickcreates.com/)

5. **Stefan Vitasović — Portfolio25.** Awwwards SOTD Sep 20, 2025 (7.25). He is Lead Creative Developer at 14islands, Stockholm — [Awwwards](https://www.awwwards.com/sites/stefan-vitasovic-portfolio25); [Codrops case study (via search summary)](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
   - **Concept:** Swiss print design meets shaders. It uses offset grid layouts, open whitespace and a strong typographic focus.
   - Signature moment: a **WebGL video grid**. Videos are WebGL textures, and a fragment shader adds an **LED overlay and noise grain**, which also hides compression artifacts so the videos can ship smaller. A shared scroll engine drives both the WebGL grid and the DOM pages — [Codrops (via search summary)](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)

6. **Stas Bondar '25** — stabondar.com, with design by Dev Potapov. GSAP Site of the Week (Jan 2025), a Codrops case study (Mar 2025) and an Awwwards case study (Apr 2025). Bondar posted that it was "nominated for Site of the Year", but I could not confirm the year or result — [GSAP on X](https://x.com/greensock/status/1884645051537514496); [Codrops](https://tympanus.net/codrops/2025/03/25/stas-bondar-25-the-code-techniques-behind-a-next-level-portfolio/); [LinkedIn](https://www.linkedin.com/in/stabondar/)
   - **Signature moments:** (a) the "About Me" text **breaks apart with physics as you scroll** (GSAP SplitText, Matter.js and ScrollTrigger), with each character reacting to gravity and collisions; (b) a **3D cube showcasing his awards**, built with pure CSS 3D transforms and GSAP, that responds to both mouse and scroll. GSAP: "The rubix-cube grid was our favourite, but the text cascade was excellent too" — [Codrops on X](https://x.com/codrops/status/1905896308759531740); [GSAP on X](https://x.com/greensock/status/1884645051537514496)

7. **Roman Jean-Elie — Portfolio '25** — romanjeanelie.com. Awwwards SOTD Nov 2, 2025 (7.21). He did design, development and motion himself. Tags: Fullscreen, Infinite Scroll, Storytelling, 3D, Three.js, Next.js. Animations scored 8.20 but Responsive Design only 5.80 — [Awwwards](https://www.awwwards.com/sites/portfolio-25-1)
   - **Navigation:** a single page of sections with hash routing (Home, Projects, About, Contact). A "fold" effect syncs DOM bounds to WebGL coordinates. Project titles are WebGL textures with a **stretch effect driven by scroll velocity**. He writes that the feature he first thought would be the centerpiece "almost became optional" as the process reshaped the site — [Codrops (via search summary)](https://tympanus.net/codrops/2025/11/27/letting-the-creative-process-shape-a-webgl-portfolio/)

8. **Gianluca Gradogna — Portfolio '25** — gianlucagradogna.com, developed by Gabriel Norman. Awwwards SOTD Jan 23, 2025 (7.4), the Developer Award, Portfolio Honors, and FWA of the Day. Palette: #0D0D0D and #FFFFFF. Featured elements: loading transition, project gallery, page transition, menu, hover image effect, clip animation — [Awwwards](https://www.awwwards.com/sites/gianluca-gradogna-portfolio)
   - **Concept:** design and photography "coexist and influence each other". An **infinite-scroll homepage** mixes both, and a separate **horizontal-scroll travel-photography** page tells the stories behind the images. Norman aimed for "a confident and editorial feel with a strong focus on typography" — [Codrops (via search summary)](https://tympanus.net/codrops/2025/01/30/case-study-gianluca-gradogna-portfolio-25/)

9. **Wildy Riftian Portfolio** — wildyriftian.com, credited with Surd Studio and Agnes Andreyana. Awwwards SOTD Sep 12, 2025 (7.25). Built in Framer.
   - **Concept:** an **archive or stationery metaphor**: papers, folders and keychains. Featured elements: interactive keychains, a card-flip interaction, work folders, an archive gallery.
   - **Palette:** yellow #FFE430 and #212121 — [Awwwards](https://www.awwwards.com/sites/wildy-riftian-portfolio)

10. **Antoine Wodniack — AW Portfolio** — wodniack.dev. Awwwards SOTD Dec 12, 2024 (7.56), the Developer Award (7.58) and Portfolio Honors; Creativity scored 7.96. Tags: Experimental, Minimal, **Retro**, Single page, Typography.
    - **Palette:** red #f40c3f on near-black #160000.
    - **Featured elements:** intro animation, work gallery, **3D image gallery**, about scroll interaction, hero animation, contact hover animation — [Awwwards](https://www.awwwards.com/sites/aw-portfolio)
    - The launch post asked visitors to turn the sound on ("New portfolio alert! (sound on)") — [X](https://twitter.com/AntoineW/status/1856268437791584272)
    - Built with Astro, GSAP and Lenis and later open-sourced on GitHub. Wodniack was a CSSDA Designer of the Year 2024 nominee — [The Colophon](https://thecolophon.com/websites/antoine-wodniack/); [GitHub](https://github.com/AntoineW/AW-2025-Portfolio); [CSSDA](https://www.cssdesignawards.com/doty2024/nominees/antoine-wodniack)

11. **Cyd Stumpel — Portfolio 2025** — cydstumpel.nl. Awwwards SOTD Mar 9, 2025 (7.22), with a Dev Award score of 7.74; most dev sub-scores were 7.80, including Accessibility.
    - **Concept:** a site "built with the newest CSS techniques: View Transitions and Scroll Driven Animations." Featured elements: home to work-detail transitions, page loading, default page transition.
    - **Palette:** periwinkle #8082F8 and #FFF5EE — [Awwwards](https://www.awwwards.com/sites/cyd-stumpel-portfolio-2025)
    - Most animations are pure CSS, with GSAP as a fallback marked by a 🦖 in unsupported browsers — [search summary of X/blog](https://cydstumpel.nl/a-deep-dive-into-how-i-set-up-view-transitions/)

12. **Rauno Freiberg — Portfolio 2025** — rauno.me. Estonian interaction designer; **Honorable Mention** only, Sep 1, 2025.
    - Tags: Clean, Interaction Design, React, Next.js.
    - **Featured elements:** Hero Reveal, Horizontal Scroll, Philosophy (illustration), Contact, and **Minimap (navigation)**.
    - **Palette:** #FFFFFF and #FFFF02; the page's hex values are inconsistent — [Awwwards](https://www.awwwards.com/sites/portfolio-2025)

13. **Olha Lazarieva** — olhalazarieva.com, a creative designer; Max Milkin is credited. Awwwards SOTD Oct 2, 2025 (7.29) and Portfolio Honors.
    - Self-description: "An elegant, minimal system that translates ideas into visual solutions."
    - **Palette:** #101010 and #F7F7F7.
    - **Featured elements:** about, 404, gallery, thank-you page, services — [Awwwards](https://www.awwwards.com/sites/olha-lazarieva)

14. **Max Milkin Portfolio** — maxmilkin.com. Awwwards SOTD Dec 13, 2025 (7.21), Dev Award 7.7, with Animations 8.40 and Accessibility 7.80; Olha Lazarieva is credited.
    - "A performance-first developer portfolio blending precision and storytelling… motion supports meaning."
    - Stack: Three.js, React, Blender.
    - **Palette:** sage-grey #C2CABB and #10120F — [Awwwards](https://www.awwwards.com/sites/max-milkin-portfolio)

15. **Pacôme Pertant Portfolio** — pacomepertant.com, a Paris motion and sound designer; built by Louis Bocquet and Colin Demouge. Awwwards SOTD Jun 9, 2026 (7.76, among the highest in this set); Creativity 8.09, Animations 8.60. Tags include Music & Sound.
    - **Signature moment:** a **"Spiral View" of projects that morphs into a "List View"** ("Spiral to List"). Other elements: a mouse trail, footer scroll transition, video player.
    - **Palette:** #0a0a0a and #fafafa — [Awwwards](https://www.awwwards.com/sites/pacome-pertant-portfolio)

16. **Grégory Lallé — '24** — gregorylalle.com, a creative developer in Lyon; Thomas Monavon is credited. Awwwards SOTD Oct 30, 2024 (7.48), Dev 7.57.
    - Tags: Minimal, Transitions.
    - **Palette:** one colour, #111111.
    - **Featured elements:** homepage loader reveal, homepage grid layout, works "focus view", works page transition, 404 — [Awwwards](https://www.awwwards.com/sites/gregory-lalle-24)

17. **bleibtgleich'25** — bleibtgleich.com, Maksym Bleibtgleich. Awwwards SOTD Mar 23, 2025 (7.45); Creativity 7.8.
    - **Tagline:** "refined by obsession, driven by hate."
    - **Palette:** warm grey #DED7D8 and pure red #FF0000.
    - Tags: Storytelling, Gestures/Interaction. Featured elements: a homepage scroll effect, mobile index, 404 — [Awwwards](https://www.awwwards.com/sites/bleibtgleich25)

18. **Artiom Yakushev** — art-yakushev.com. Awwwards SOTD Dec 27, 2025 (7.28).
    - Built with Webflow and GSAP. Tags: Parallax, Filters and Effects.
    - **Palette:** a single colour, #000000.
    - **Featured elements:** main page, info, 404, work — [Awwwards](https://www.awwwards.com/sites/artiom-yakushev)

19. **Daiki Fujita — Portfolio 2025**, a Tokyo designer marking ten years in practice; built in Framer with custom React components. It has a Codrops case study (Sep 30, 2025); I did not verify any award.
    - **Concept:** "abstract feelings, concrete forms". Each project is distilled into a **morphing key object**, with a pixel-reveal effect on project content — [Codrops (via search summary)](https://tympanus.net/codrops/2025/09/30/abstract-feelings-concrete-forms-daiki-fujita-portfolio-2025/)
    - An unofficial GitHub clone describes two modes: an "Awake" editorial showcase with a 3D crystal shard, and a "Dream" mode where you fly through 3D space to unlock projects. This is secondary and unverified — [GitHub clone](https://github.com/CW-Ankit/daikifujita-clone)

20. **G. Colombel — Portfolio 2024**, Guillaume Colombel, a creative developer. Awwwards SOTD Oct 20, 2024. I did not research concept details — [Awwwards](https://www.awwwards.com/sites/g-colombel-portfolio-2024)

21. **Federico Pian / Portfolio 2024**, a creative developer and co-founder of Overpx. Awwwards SOTD Sep 28, 2024. I did not research concept details — [Awwwards](https://www.awwwards.com/sites/federico-pian-portfolio-2024)

22. **Elliott Mangham** — elliott.mangham.dev. The Awwwards portfolio list shows SOTD Dec 2, 2025, Portfolio Honors (Nov 2025) and the Developer Award — [Awwwards portfolio winners](https://www.awwwards.com/websites/winner_category_portfolio/). His Awwwards profile attributes the Dec 2, 2025 SOTD to "Aspen Search", which conflicts with the list — [Awwwards profile (via search summary)](https://www.awwwards.com/elliottmangham/). I did not research the concept.

23. **Henry Heffernan** (classic reference, 2022). The site is a Three.js 3D desk scene in which the computer screen runs a separate 2D "OS" site in an iframe. It is widely copied: a Three.js forum project credits its camera controls and iframe technique to it — [landing.love](https://www.landing.love/sites/henryheffernan/); [three.js forum](https://discourse.threejs.org/t/3d-portfolio-inspired-by-henry-heffernans-portfolio/84457). **I could not verify any awards.**

**Boundary cases (not strictly individual-made portfolios)**
- **Lando Norris** (the F1 driver's personal site, built by the agency OFF+BRAND) is listed by Awwwards as **Site of the Year 2025**, with Messenger as Developer Site of the Year — [Awwwards annual winners (via search summary)](https://www.awwwards.com/annual-awards/winners). A secondary blog conflicts on the categories — [Spinx Digital](https://www.spinxdigital.com/blog/best-website-design/)
- **Martin Briceno — Portfolio**: a search snippet listed SOTD Aug 29, 2025, but the Awwwards page I fetched shows SOTD **Jun 24, 2022** (Webflow, built by Ilja van Eck; #000, #9C9C9C, #fff). Treat it as 2022 or as a possible re-award; this is unresolved — [Awwwards](https://www.awwwards.com/sites/martin-briceno-portfolio)
- Many 2024–2026 "Portfolio Honors" winners are studio portfolios rather than personal ones, e.g. Phantom.Land, Studio Null, Form&Fun, Metalab, and NOTHIN' (a Paris studio). I excluded them — [Awwwards portfolio winners](https://www.awwwards.com/websites/winner_category_portfolio/); [Awwwards NOTHIN'](https://www.awwwards.com/sites/nothin)

### Inferences
- The only personal portfolios that broke past SOTD here are full "worlds" (Bruno Simon's SOTM), or personal sites built by agencies (Lando Norris's SOTY). Editorial portfolios cluster tightly at roughly 7.2–7.6 SOTD. That suggests polish alone reaches SOTD, while a strong single metaphor or a game is what reaches the higher tiers.
- The 2026 winners (Landberg, Parpeix, Huybrecht, Pertant) score higher (7.66–7.76) than most 2025 editorial winners (7.2–7.4). In each of them one project-display mechanic is the concept: a ribbon, a spiral, a canvas wall, or a mascot.

### Gaps
- No written jury comments exist on any Awwwards site page I opened, so the jury's reasons are inferred.
- I could not read full Codrops articles because of the 403. Quotes from them are from search summaries.
- I did not obtain a full list of Awwwards SOTY 2024/2025 nominees, or the FWA and CSSDA year winners for personal portfolios.
- Godly, Siteinspire and One Page Love were not covered.

## What signature interactions recur, and which are now overused?

### Takeaway
The same building blocks appear on almost every winner. These are a loader or intro reveal, page transitions (often image-to-detail "flip" transitions), a custom 404, hover image effects, a near-black and white two-colour palette, and GSAP (often with Three.js). They are now the baseline for winning, not what makes a site stand out. Physics text, scroll-velocity distortion and WebGL image grids are trending toward overuse. Sites stand out with a unique way of showing projects (spiral, ribbon, canvas wall, folders) or a world metaphor.

### Cited Findings
- **Loader or intro animation** appears in the featured elements of Wodniack (intro animation), Gradogna (loading transition), Lallé (homepage loader reveal), Stumpel (page loading) and Pertant (loading) — [Awwwards AW](https://www.awwwards.com/sites/aw-portfolio); [Gradogna](https://www.awwwards.com/sites/gianluca-gradogna-portfolio); [Lallé](https://www.awwwards.com/sites/gregory-lalle-24); [Stumpel](https://www.awwwards.com/sites/cyd-stumpel-portfolio-2025); [Pertant](https://www.awwwards.com/sites/pacome-pertant-portfolio)
- **Page transitions** are featured on Gradogna, Lallé, Stumpel and Pertant. **Image flying from the grid into the project** appears on Huybrecht ("an image can fly straight from the grid into an open project") and on Stumpel (home to work-detail view transitions) — [rickcreates.com](https://rickcreates.com/); [Awwwards Stumpel](https://www.awwwards.com/sites/cyd-stumpel-portfolio-2025)
- A **custom 404 page** is a featured element on Lallé, Lazarieva, bleibtgleich and Yakushev — Awwwards pages cited above.
- **Two-colour palettes** dominate: near-black and white on Gradogna (#0D0D0D/#FFF), Lazarieva (#101010/#F7F7F7), Pertant (#0a0a0a/#fafafa) and Lallé (#111111 only); black plus one accent on Wodniack (red on #160000), bleibtgleich (#FF0000 on grey), Wildy Riftian (yellow on #212121) and Rauno (yellow on white); Yakushev uses #000 only — Awwwards pages cited above.
- **Stack:** GSAP appears on nearly every winner, and Three.js and WebGL on most 3D ones (Bruno Simon, Jean-Elie, Milkin, Pertant). Webflow and Framer power several (Yakushev, Wildy Riftian, Fujita) — Awwwards pages cited above.
- **Hover image effect, clip animation** (Gradogna) and a **mouse trail** (Pertant) are also listed — [Gradogna](https://www.awwwards.com/sites/gianluca-gradogna-portfolio); [Pertant](https://www.awwwards.com/sites/pacome-pertant-portfolio)
- **Physics or split text:** Bondar's About text breaks apart with Matter.js — [Codrops on X](https://x.com/codrops/status/1905896308759531740). **Scroll-velocity stretch on WebGL titles:** Jean-Elie — [Codrops (via search)](https://tympanus.net/codrops/2025/11/27/letting-the-creative-process-shape-a-webgl-portfolio/). **Shader video grid:** Vitasović — [Codrops (via search)](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
- **Infinite and horizontal scroll:** Gradogna uses both, Jean-Elie is tagged Infinite Scroll, and Rauno has horizontal scroll — Awwwards pages cited above.
- Outside commentary on convergence is weak and non-authoritative. One template author lists the "Awwwards look" as GSAP scroll reveals, custom cursors, magnetic buttons and smooth scrolling — [Medium](https://medium.com/@a18355692523/i-made-a-free-portfolio-template-that-looks-like-an-awwwards-site-heres-why-7b77520a24ef). GitHub hosts many "awwwards-inspired" clone repos — [GitHub topic](https://github.com/topics/awwwards-inspired). Copies of famous portfolios are common, e.g. a "study copy" of Henry Heffernan's site and a full rebuild video of Bruno Simon's — [GitHub](https://github.com/Sol-momma/portfolio-web); [YouTube](https://www.youtube.com/watch?v=R6j5n66bs60)

### Inferences
- **Cliché tier**, so common in winners it no longer differentiates: loader or intro reveal; smooth scroll (Lenis); GSAP split-text reveals; image-to-detail page transition; hover image reveal; custom cursor or mouse trail; a custom 404 as a "featured element"; a near-black and off-white palette with one saturated accent (red or yellow); infinite or horizontal scroll galleries; and the "3D room with a monitor" metaphor, after Heffernan's many clones.
- **Rising toward cliché:** physics-driven text (Matter.js); WebGL image and video grids with scroll-velocity distortion; shader grain or noise overlays; Framer or Webflow sites with stock-feeling transitions.
- **Still differentiating, as of 2026:** a distinctive *project display geometry* (Pertant's spiral to list, Landberg's ribbon, Huybrecht's canvas wall), a *mascot or object metaphor* (Parpeix's daisy, Wildy Riftian's folders and keychains, Fujita's morphing objects), *social or persistent features* (Bruno Simon's whispers and leaderboard), and *browser-native techniques* such as Stumpel's CSS View Transitions.
- **Recurring weakness:** Accessibility is the lowest or near-lowest Dev sub-score on many winners (Bruno 6.60, Wodniack 6.20, bleibtgleich 6.40, Lallé 6.60). Juries still reward these sites, so there is room to differentiate on accessible motion.

### Gaps
- I found no authoritative essay (Awwwards, Codrops, or a named critic) that names overused portfolio patterns for 2024–2026. The cliché list is my synthesis from the frequency of featured elements.
- I could not count how often cursor followers or marquees appear among winners, because Awwwards featured-element lists don't always tag them.

## Which winners stand out by being restrained or minimal yet still memorable, and how?

### Takeaway
The restrained winners rely on one colour or two, strict type and grids, and one well-engineered transition. The clearest examples are Lallé (single colour #111111, focus view), Lazarieva ("elegant, minimal system"), Yakushev (#000 only), Rauno Freiberg (clean, with a minimap) and Stumpel (CSS-native transitions with high accessibility scores). Sound is the other lever: Wodniack's "sound on", and Pertant as a sound designer.

### Cited Findings
- Lallé '24 is tagged Minimal, uses the single colour #111111, and its featured moments are a "works focus view" and a homepage grid layout — [Awwwards](https://www.awwwards.com/sites/gregory-lalle-24)
- Olha Lazarieva describes her site as "An elegant, minimal system that translates ideas into visual solutions" (#101010 and #F7F7F7) — [Awwwards](https://www.awwwards.com/sites/olha-lazarieva)
- Rauno Freiberg (rauno.me) is tagged Clean and Interaction Design. A **minimap navigation** and a "Philosophy" illustration section are featured; it earned an Honorable Mention, not SOTD — [Awwwards](https://www.awwwards.com/sites/portfolio-2025)
- Cyd Stumpel used CSS View Transitions and Scroll-Driven Animations with GSAP only as a fallback. Her dev sub-scores were 7.80 across Accessibility, WPO and Semantics, unusually even — [Awwwards](https://www.awwwards.com/sites/cyd-stumpel-portfolio-2025)
- Max Milkin positions his site as "performance-first… minimal, fast, and fluid design where motion supports meaning". Accessibility scored 7.80 — [Awwwards](https://www.awwwards.com/sites/max-milkin-portfolio)
- Stefan Vitasović pairs a minimalist Swiss-print layout with a single shader treatment (LED and grain on video) — [Codrops (via search)](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
- Sound: Wodniack's launch post said "(sound on)" — [X](https://twitter.com/AntoineW/status/1856268437791584272). Pertant's site is tagged Music & Sound and presents work as "rhythm and visual storytelling" — [Awwwards](https://www.awwwards.com/sites/pacome-pertant-portfolio)
- Voice and copy as differentiator: bleibtgleich's tagline "refined by obsession, driven by hate", paired with a pure red #FF0000 accent — [Awwwards](https://www.awwwards.com/sites/bleibtgleich25)

### Inferences
- Minimal winners still need one signature moment, such as Lallé's focus view, Rauno's minimap, Stumpel's view transitions or Vitasović's LED shader. "Minimal" here means a few elements built to a high standard, not a lack of features.
- Minimal and CSS-native builds score more evenly on the Dev Award. That is a credible angle for a developer portfolio that wants to signal engineering quality.

### Gaps
- I did not inspect typefaces; Awwwards "Font & Color" sections weren't captured. Typography choices for these minimal sites are unverified.

## How do the best ones present projects differently from a standard card grid?

### Takeaway
The strongest winners turn the project index into the main interaction. Examples: a spiral that collapses into a list (Pertant), a cursor-bending curved ribbon (Landberg), one canvas wall where thumbnails fly open (Huybrecht), folders in an archive (Wildy Riftian), a shader video grid (Vitasović), drivable world locations (Bruno Simon), morphing key objects (Fujita), and an infinite scroll mixing two disciplines (Gradogna).

### Cited Findings
- Pertant: "Spiral View", a "Spiral to List" morph, "List View" and a video player — [Awwwards](https://www.awwwards.com/sites/pacome-pertant-portfolio)
- Landberg: eight featured projects as "one curved ribbon" that bends under the cursor and can be swallowed by a black hole — [rickcreates.com](https://rickcreates.com/)
- Huybrecht: 19 projects on "one full-screen canvas", where images fly straight from the grid into an open project — [rickcreates.com](https://rickcreates.com/)
- Wildy Riftian: work folders, an archive gallery, card-flip and interactive keychains — [Awwwards](https://www.awwwards.com/sites/wildy-riftian-portfolio)
- Vitasović: a WebGL video grid with an LED and grain shader, and a shared scroll engine across pages — [Codrops (via search)](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/)
- Fujita: each project distilled into a morphing key object, with a pixel reveal — [Codrops (via search)](https://tympanus.net/codrops/2025/09/30/abstract-feelings-concrete-forms-daiki-fujita-portfolio-2025/)
- Gradogna: an infinite-scroll home mixing design and photography, plus horizontal-scroll travel stories — [Codrops (via search)](https://tympanus.net/codrops/2025/01/30/case-study-gianluca-gradogna-portfolio-25/)
- Wodniack: a "3D Image Gallery" alongside a standard work gallery — [Awwwards](https://www.awwwards.com/sites/aw-portfolio)
- Bondar: awards shown as a 3D CSS cube, rather than a list of badges — [Codrops (via search)](https://tympanus.net/codrops/2025/03/25/stas-bondar-25-the-code-techniques-behind-a-next-level-portfolio/)
- Parpeix: the explicit goal was to "explore projects in a single scroll and understand the skill set in under 10 seconds" — [FWA (via search)](https://thefwa.com/cases/leo-parpeix-portfolio-2026-p3)
- Huybrecht puts availability, services and awards on the first screen, writing for clients rather than other designers — [rickcreates.com](https://rickcreates.com/)

### Inferences
- A recurring pattern is a *dual view*: an expressive index (spiral, ribbon, canvas) plus a fallback list or focus view (Pertant's list view, Lallé's focus view). This keeps the "wow" without trapping recruiters.
- Few winners run long written case studies. Content is usually short (Landberg's text is "kept very short"), so in-depth case-study writing is an under-used differentiator in this set.

### Gaps
- I did not see inner case-study page structures; the live sites were not visited.

## What do jury comments or Codrops/Awwwards interviews say about why these sites won?

### Takeaway
Awwwards site pages publish only numeric jury votes, with no written comments. The evidence on "why" comes from score patterns and creator write-ups. Creativity and Animations/Transitions are consistently the top sub-scores, and Accessibility and SEO the lowest. Creators credit iterative process, a single clear concept, and speed of understanding.

### Cited Findings
- No written jury comments appeared on any Awwwards site page fetched: Bruno Simon, Wodniack, Gradogna, Jean-Elie, Wildy Riftian, Stumpel, Lazarieva, Milkin, Pertant, Lallé, bleibtgleich, Yakushev and Rauno — Awwwards pages cited above.
- Score pattern: Bruno Simon had Creativity 8.62 and Animations 8.60 against Accessibility 6.60. One juror gave Creativity 10 but Usability 5 — [Awwwards](https://www.awwwards.com/sites/brunos-portfolio). Jean-Elie had Animations 8.20 against Responsive 5.80 — [Awwwards](https://www.awwwards.com/sites/portfolio-25-1). Wodniack had Animations 8.40 against Accessibility 6.20 — [Awwwards](https://www.awwwards.com/sites/aw-portfolio)
- Awwwards SOTD weighting: Design 40%, Usability 30%, Creativity 20%, Content 10% — [Awwwards](https://www.awwwards.com/sites/brunos-portfolio)
- GSAP's Site of the Week praise for Bondar: "This site blew us away with the details… rubix-cube grid… text cascade… Creative coding at its best!" — [GSAP on X](https://x.com/greensock/status/1884645051537514496)
- Jean-Elie writes that the process reshaped the concept: the planned centerpiece "almost became optional", and features were cut that didn't fit the emerging visual direction — [Codrops (via search)](https://tympanus.net/codrops/2025/11/27/letting-the-creative-process-shape-a-webgl-portfolio/)
- Parpeix aimed for the skill set to be understood "in under 10 seconds", balancing immersive 3D with clean 2D — [FWA (via search)](https://thefwa.com/cases/leo-parpeix-portfolio-2026-p3)
- Bruno Simon spent six years thinking about and one year building the site, and open-sourced it — [X](https://x.com/bruno_simon/status/1998361646939689235)
- Several winners open-source their portfolios as a reputation move. Wodniack's GitHub repo says "Clone it, learn from it, build your own" — [GitHub](https://github.com/AntoineW/AW-2025-Portfolio). Bruno Simon's folio is MIT-licensed — [search summary](https://news.ycombinator.com/item?id=46206531)

### Inferences
- Juries reward creativity and motion, and they tolerate weak accessibility and responsiveness. A portfolio that matches the creativity while scoring well on accessibility and responsiveness would stand out on the scorecard, not just visually.
- Creator write-ups and open-source releases on Codrops, GitHub and X are part of how these portfolios build reputation beyond the award itself.

### Gaps
- I could not access the full Awwwards interview articles or the Codrops case-study text (403s), so creator quotes are limited to search-summary excerpts and social posts.
- FWA and CSSDA jury rationales were not found.
