# Notable Personal Websites of Software Engineers and Design Engineers

Research date: 2026-11-22. Sites were fetched directly where possible. Many are heavily client-rendered (WebGL/JS), so text fetches returned little for some (Henry Heffernan, Aristide Benoist, Poolsuite, Sarah Drasner). Those gaps are marked. Claims from memory or secondary sources are marked **[unverified]**.

## For each site: core concept, navigation metaphor, signature interaction, typography/color, and how projects/writing are presented

### Takeaway
The sites fall into four groups. (1) **World/game metaphors**: Bruno Simon's driveable world, Robby Leonardi's platformer résumé, Henry Heffernan's 3D computer with an OS inside, Poolsuite's retro desktop. (2) **Yearly or experimental art-directed redesigns**: Lynn Fisher. (3) **Minimal, text-first design-engineer profiles with a separate "craft" archive**: Rauno Freiberg, Paco Coursey, Emil Kowalski, Lee Robinson, Shu Ding, Jhey Tompkins. (4) **Interactive-explainer blogs**: Josh W. Comeau, Maxime Heckel, Adam Argyle. Two candidates are effectively gone: Cassie Evans's site is now a farewell note, and read.cv/posts.cv shut down in May 2025.

### Cited Findings

#### 1. Bruno Simon: bruno-simon.com (folio-2025, live)
- **Concept:** a 3D world you explore by driving a small vehicle. The homepage says: "Please drive around to learn more about me and discover the many secrets of this world." — [bruno-simon.com](https://bruno-simon.com)
- **Navigation metaphor:** the world is the menu. An icon row opens Map, Home, Options, Controls, Achievements, Circuit, Whispers, Behind the scene and Discord panels. Options include an audio toggle, a quality setting, an "I'm stuck!" respawn, an object reset, and a renderer choice (WebGPU). — [bruno-simon.com](https://bruno-simon.com)
- **Signature interactions:**
  - Full game controls: WASD/arrows, Shift to boost, Space to jump, H to honk, number keys for hydraulics, R to respawn, M for the map, L to mute.
  - Keyboard, mouse, touch and **gamepad** are all supported.
  - **Achievements** in six tiers, a timed **Circuit** with a daily top-10 leaderboard, and **"Whispers"**, a guestbook-style board (one per user, 30 characters, with a flag, 30 messages max). — [bruno-simon.com](https://bruno-simon.com)
- **Typography and stack:** Amatic SC and Nunito. Three.js (WebGL and WebGPU via TSL), Rapier physics, Howler.js audio, CC0 music by Kounine. Source is MIT-licensed on GitHub, but the server code is not shared. Devlogs are on YouTube. — [bruno-simon.com](https://bruno-simon.com)
- **Current state:** the site reported "server offline, scores and whispers can't be saved" at fetch time. The multiplayer and persistence layer can go down while the world still works. — [bruno-simon.com](https://bruno-simon.com)
- **History:**
  - Simon describes the new version as a rebuild "for the WebGPU era", started five years after the original, with a target of end-2025. — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html)
  - A repo mirror was created on 2025-12-10. — [Gitee mirror](https://gitee.com/hoppin/folio-2025)
  - The 2019 version reportedly drew 400,000+ visits. — [Pastel blog](https://usepastel.com/blog/how-a-design-portfolio-got-the-attention-of-400-000-visitors), [Creative Bloq](https://creativebloq.com/news/3d-car-portfolio)
  - A search summary says it won an Awwwards "Site of the Year" award. **[unverified exact award category]**

#### 2. Lynn Fisher: lynnandtonic.com (v. XIX, 2025 refresh)
- **Concept:** a full redesign every year since 2007. The archive lists v. I (2007, a three-column iframe layout) through v. XVIII (2024, lime green and blue with a horizontally stretched "S"). Other examples: v. XIII (2019) shows her head opening into nested heads; v. XII (2018) draws her as a Bob's Burgers character; v. XV (2021) is built around an elevator-lobby illustration. — [lynnandtonic.com/archive](https://lynnandtonic.com/archive/)
- **Navigation:** six numbered links (About, Work, Thoughts, Archive, RSS, Gifs) and a "v. XIX" version badge. — [lynnandtonic.com](https://lynnandtonic.com)
- **Signature interaction (2025):** a fixed-width (436px) site that **stretches and squishes like elastic when you resize the window**, then bounces back. Her line: "Resizing is futile—but fun!" Below 500px it falls back to a normal responsive layout. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
- **Technique:** a `ResizeObserver` computes a horizontal `scale()` from the change in window width. It uses `scale()` rather than `width` so text does not reflow. `Math.max()` stops the content from flipping, a debounced custom event resets it, and a cubic-bezier transition makes it bounce. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
- **Typography and color:** a printed-paperback theme. Light mode has a paper texture; dark mode is a "goth" version with dust. Internal pages use chapter-style headers and the landing page works as a table of contents. Fonts are Hubano Rough and Sydonia Atramentiqua. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
- **Scope management:** each year she rebuilds only the landing, Work and About pages. Thoughts, Archive, Gifs and 404 are not versioned. 2026 will be her 20th refresh. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
- **Earlier years:** past refreshes let her try CSS Grid, blend modes and filters. — [Adobe XD interview](https://xd.adobe.com/ideas/perspectives/interviews/lynn-fishers-annual-portfolio-redesign-skills-sharp/), [2017 case study](https://blog.andyet.com/2018/01/09/case-study-lynnandtonic-refresh/)

#### 3. Robby Leonardi: rleonardi.com/interactive-resume (2013)
- **Concept:** a side-scrolling platformer résumé inspired by Super Mario. You move through levels with arrow keys, touch or the scroll wheel, and each level reveals part of his experience. — [Awwwards](https://www.awwwards.com/sites/robby-leonardi), [The Next Web 2013](https://thenextweb.com/news/guys-resume-style-super-mario-world-probably-best-youll-see-long-time), [Kotaku](https://kotaku.com/a-resume-thatll-get-you-any-job-in-the-mushroom-kingdo-1453403102)
- **Recognition:** Awwwards Site of the Day on 29 Nov 2013. A 2014 net Awards nominee for Best Online Portfolio. Cited in academic work as the canonical early "game résumé". — [Awwwards](https://www.awwwards.com/sites/robby-leonardi), [Creative Bloq](https://creativebloq.com/netmag/robby-leonardi-his-zigzagging-path-success-31410874), [Press Start journal](https://press-start.gla.ac.uk/index.php/press-start/article/download/317/152)
- **Current state:** fetching the page on 2026-11-22 failed with **"certificate has expired"**, so the site is effectively unmaintained. Whether it loads past a browser warning was not verified.

#### 4. Henry Heffernan: henryheffernan.com ("Portfolio 2022")
- **Concept:** the page title is "Henry Heffernan - Portfolio 2022". — [henryheffernan.com](https://henryheffernan.com)
- **Structure:** two repos. The 3D outer scene is one; the second is a separate "2D OS" app that runs inside it. The 3D repo has about 2.6k stars and 363 forks. — [GitHub henryjeff/portfolio-website](https://github.com/henryjeff/portfolio-website)
- **Copies:** others have built portfolios "based on the personal portfolio site of henry heffernan". People cite his camera controls and his technique of putting the OS in an iframe on a 3D monitor, and some are building WinXP-style OS layers on the same idea. — [three.js forum](https://discourse.threejs.org/t/3d-portfolio-inspired-by-henry-heffernans-portfolio/84457), [three.js forum: CSS3D terminal in a CRT](https://discourse.threejs.org/t/perfectly-aligning-an-interactive-css3d-terminal-inside-a-curved-webgl-crt-monitor/90601)
- **[unverified, from memory]:** a desk scene with a retro computer. The camera zooms into the monitor, which runs a Windows-95-style OS with apps such as a showcase/portfolio "browser", plus ambient computer and keyboard sounds. The fetch returned no rendered content.

#### 5. Rauno Freiberg: rauno.me
- **Concept:** a design engineer (Vercel, Devouring Details) with a minimal homepage. Primary nav is Craft, Projects and Field Notes, plus an external link to "History of Software Design". Archived year sites (2022, 2023) are linked from the homepage. — [rauno.me](https://rauno.me)
- **Signature detail:** an email link that copies to the clipboard and shows "Copied" inline. — [rauno.me](https://rauno.me)
- **Craft page:** a card archive (preview image, title, date) with three typed actions: "Read Essay", "View Prototype" and "View Production". — [rauno.me/craft](https://rauno.me/craft)
  - Essays include "Invisible Details of Interaction Design" (Jul 2023), "Designing Depth" (Jul 2024) and "Novelty" (Feb 2026).
  - Prototypes include Precision Slider, Fractional Slider, Wheel Input, Radial Menu, Vanish Input, Exclusion Tabs, Flashlight Tabs, Graph Slider, Minimap and Logo Carousel.
  - Production work includes DD System (Jun 2026), Devouring Details, Vercel Design, X-Ray Interaction and Running Diary.
  - Many more image-only cards, back to "Browser History" (Apr 2021): ⌘K Breadcrumbs, Gooey Tooltip, SwiftUI Dock, Mirror Shader and others.

#### 6. Paco Coursey: paco.me
- **Concept:** one column of text with bold dash-underlined headings. Sections are a "Crafting interfaces" intro (Webmaster at Linear, previously Vercel's design system, site and dashboard), Building (a link to /craft), Projects, Writing, Now, and Connect. — [paco.me](https://paco.me)
- **Projects:** ⌘K (the cmdk command-menu library), Writer, and next-themes. Each is a link plus one sentence. — [paco.me](https://paco.me)
- **Delight details:**
  - The "Now" section links to his music playlists ("Deep", "Drum").
  - The footer motto reads "Pray at the altar of hard work". — [paco.me](https://paco.me)
- **Philosophy (Redesign 2021 post):** fonts are Inter, Söhne and Newsreader, for "typography that feels good". He deliberately skipped piling on "as many animations, features, and case studies as possible". The redesign "reflects my values of performance, simplicity, and craft", and the site **runs without JavaScript**. — [paco.me/writing/redesign-2021](https://paco.me/writing/redesign-2021)

#### 7. Emil Kowalski: emilkowal.ski
- **Concept:** a text-first single column with the sections Today, Projects, Writing and More. — [emilkowal.ski](https://emilkowal.ski)
- **Commerce:** a top banner promotes animations.dev with a live countdown ("11 hours left to join"). — [emilkowal.ski](https://emilkowal.ski)
- **Projects:** each is a link plus one line. They are Sonner (toast component), Vaul (drawer), animations.dev and aiforui.dev. — [emilkowal.ski](https://emilkowal.ski)
- **Writing:** pieces that pair with the components, such as "Building a Toast Component", "Building a Drawer Component" and "The Magic of Clip Path". Also taste essays: "Developing Taste", "Agents with Taste", "You Don't Need Animations". — [emilkowal.ski](https://emilkowal.ski)
- **Pattern:** the open-source components are the portfolio, and each has a "how I built it" essay.

#### 8. Brittany Chiang: brittanychiang.com (current) and v4 (Gatsby, widely forked)
- **Current site:** "Frontend Engineer". — [brittanychiang.com](https://brittanychiang.com)
  - Layout: a skip link, then name, title, tagline, in-page nav (About, Experience, Projects) and social icons. Main sections are About, Experience, Projects and Writing.
  - Experience: six roles, each with dates, title, company, a description and tech tags, then "View Full Résumé".
  - Projects: cards with screenshots and badges (for example "100k+ Installs" on Halcyon Theme), then "View Full Project Archive".
  - Colophon: "All text is set in the Inter typeface"; designed in Figma, coded in VS Code, built with Next.js and Tailwind, deployed on Vercel. A Tardis GIF labelled "Click to time travel" is an easter egg.
- **v4 fork count:** her own page describes v4 as having "6k+ stars and 3k+ forks". — [brittanychiang.com](https://brittanychiang.com)
- **Her stance:** the repo README says "I value keeping my site open source, but as you all know, plagiarism is bad. It's always disheartening whenever I find that someone has copied my site without giving me credit." — [GitHub bchiang7/v4](https://github.com/bchiang7/v4)
- **Copies:** many public forks and derivative repos exist, and several say they are "heavily inspired by" or "originally designed by" Brittany Chiang. — [Ecosyste.ms listing](https://awesome.ecosyste.ms/projects/github.com%2Fbchiang7%2Fv4), [example fork](https://github.com/dritani/v4), [example derivative](https://github.com/pycoder2000/portfolio-v4)
- **[unverified, from memory]:** v4's look is a dark navy background (about #0a192f), mint/teal accent (#64ffda), SF Mono/Fira Code labels, numbered section headings ("01. About Me"), a side-fixed social and email rail, and a tabbed "Where I've Worked" component.

#### 9. Josh W. Comeau: joshwcomeau.com
- **Concept:** a "whimsical" interactive blog that sells courses. The homepage lists courses (CSS for JS Developers, The Joy of React, Whimsical Animations). Posts are grouped into categories (CSS, React, Animation, Career, JavaScript, SVG, Next.js, General), with a "Popular Content" top-10. — [joshwcomeau.com](https://www.joshwcomeau.com)
- **Signature interactions:**
  - **Like button:** each visitor can click up to 16 times, and IDs are hashed IPs with a salt. He says it is purely "cute".
  - **Rainbow:** a cursor-reactive hero rainbow whose segments "bend towards it like iron shavings reacting to a magnet". A hidden "Rainbow Configurator" appears after hovering a few seconds, and changes were broadcast to all visitors. The post says the PartyKit service behind it shut down in **October 2026**, so it is now "a single-player experience".
  - **Icons:** "booped" Feather-based icons with React Spring micro-interactions.
  - **Search:** the clear-search trash icon "gobbles up" characters one at a time.
  - **Sound:** a "Disable sounds" toggle and a dark-mode toggle.
  - **View source:** production sourcemaps are enabled so readers can read the source in devtools.
  - **Code theme:** a downloadable custom code theme.
  - Source for all of the above: [How I Built My Blog v2](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- **Newsletter:** the signup form has an "Are you a human?" checkbox. — [joshwcomeau.com](https://www.joshwcomeau.com)
- **Stack:** Next.js App Router, MDX, Linaria, Shiki, Sandpack playgrounds, React Spring, Framer Motion, MongoDB. He says he puts a lot of effort into "contextual styles" and rem-based media queries for accessibility. — [How I Built My Blog v2](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)

#### 10. Maxime Heckel: blog.maximeheckel.com
- **Concept:** "Experiments and essays on the modern web". Nav is Index, Articles, **Cmd** (a command menu) and **Ask**. — [blog.maximeheckel.com](https://blog.maximeheckel.com)
- **Archive:** grouped by year, 2018–2026, about 60 posts. — [blog.maximeheckel.com](https://blog.maximeheckel.com)
- **Topics:** recent posts are shader- and 3D-heavy: a WebGPU/TSL field guide, raymarching, caustics, post-processing, dithering, halftone. Articles embed interactive playgrounds. — [blog.maximeheckel.com](https://blog.maximeheckel.com)
- **Footer:** Glossary and Work links, and "Designed & Built in NYC". — [blog.maximeheckel.com](https://blog.maximeheckel.com)
- What Cmd and Ask do was not verified. Ask may be an AI Q&A. **[unverified]**

#### 11. Jhey Tompkins: jhey.dev
- **Concept:** "Designer · Engineer · Tastemaker", "Crafting interfaces, prototypes, and experiments for the web". Currently at Shopify's Brand Design Studio, previously Google and Vercel. — [jhey.dev](https://jhey.dev)
- **Presentation:** a numbered "Latest" list of prototypes at /prototypes/2026/, such as "Impossible Toggle", "Flip to tip", "Hot Slice" and "Make it pop", with "View all". — [jhey.dev](https://jhey.dev)
- **Live status strip:** "Globe: Chillin in Split", live weather and time ("84.1°F · 17:23"), and the current Steam game and Spotify track. — [jhey.dev](https://jhey.dev)
- **Footer:** shows a build hash ("Rev a81cd7b"), which tells engineers which deploy they are looking on. — [jhey.dev](https://jhey.dev)
- **AMA:** hosted on GitHub. — [jhey.dev](https://jhey.dev)

#### 12. Adam Argyle: nerdy.dev
- **Concept:** a unified feed that mixes short **notes**, long **blog posts** and podcast episodes ("Whiskey Web and Whatnot"). — [nerdy.dev](https://nerdy.dev)
- **Feed controls:**
  - A keyboard-navigable search (arrows, Enter, Esc).
  - Filter chips by author, time window and topic (note, blog, ai, css, html, js, oss, shows, talks, tools), each with counts.
  - A "Nerdy Notebook" link. — [nerdy.dev](https://nerdy.dev)
- **Per entry:** a permalink, comment count, view count, and a native-share button that falls back to copy with a "Link copied!" toast. — [nerdy.dev](https://nerdy.dev)
- **Personality:** a skull mascot in a hot-pink hat and an 8-bit avatar "occasionally looking at you". — [nerdy.dev](https://nerdy.dev)

#### 13. Lee Robinson: leerob.com
- **Concept:** extremely minimal and document-like. A name and X handle, then the sections Bio (currently SpaceX, previously Cursor and Vercel), Notes (ten topic links such as "Understanding AI" and "Developer experience") and Blogs (title plus month/year). — [leerob.com](https://leerob.com)
- **Not on the site:** no images, view counts or projects section. The fetch did show a "DefaultLong" label that may be a bio-length toggle. **[unverified]** — [leerob.com](https://leerob.com)

#### 14. Shu Ding: shud.in
- **Concept:** a minimal text homepage with About, Thoughts, Projects and **Guestbook**. — [shud.in](https://shud.in)
- **Bio:** "Making things at Vercel": Next.js, AI SDK, v0. Background in competitive programming, Fudan CS (2017), Microsoft, then ZEIT/Vercel in 2018. — [shud.in](https://shud.in)
- Visual details were not captured by the fetch. **[unverified]**

#### 15. Olivier Larose: olivierlarose.com
- **Concept:** a studio-style "Folio" for an independent design engineer in Montreal. Labels include "Edition026", "St-Henri514" and "Folio ©2026". — [olivierlarose.com](https://olivierlarose.com)
- **Project table:** "Selected projects" is a table (Project / Category / Client / Year) of about 25 client projects from 2019 to 2026. Each row has a short paragraph about role and outcome plus a "See website" link. Some list agency collaborators such as Locomotive and Zypsy. — [olivierlarose.com](https://olivierlarose.com)
- **[unverified, from memory]:** he is widely known for free tutorials recreating Awwwards-style effects with GSAP, Framer Motion and Lenis, including tutorials replicating the Dennis Snellenberg site. Tutorials were not on the fetched homepage; the "Blog" link may hold them.

#### 16. Dennis Snellenberg: dennissnellenberg.com
- **Profile:** a Dutch freelance designer and developer. Awwwards Site of the Day in August 2022. — [Awwwards profile](https://www.awwwards.com/dennissnellenberg/)
- **Palette:** #1C1D20 and #FFD600. — [Awwwards collection](https://www.awwwards.com/sites/copy-dennis-collection)
- **Stack:** reported as GSAP, Barba.js (page transitions) and Lenis (smooth scroll). — [Webflow listing](https://webflow.com/made-in-webflow/website/nickvelten-8aeccc)
- **Clone industry:** a paid Gumroad course teaches recreating it (and warns not to publish the result as-is), and GitHub hosts practice clones. — [Gumroad](https://epofficial.gumroad.com/l/portfolio-site), [Ecosyste.ms clone](https://awesome.ecosyste.ms/projects/github.com%2Fthesiyhbrand%2Fdennis-snellenberg)
- **[unverified, from memory]:** magnetic buttons, a rounded "Get in touch" circle, and a curved page-transition overlay.

#### 17. Aristide Benoist: aristidebenoist.com
- The fetch returned only "Aristide Benoist — Independent developer" and a "0 0 1" fragment, probably a loader counter. The site is fully client-rendered. — [aristidebenoist.com](https://aristidebenoist.com)
- **[unverified, from memory]:** a WebGL-heavy, typographic, Awwwards-winning creative-developer site with a loading counter and image-distortion transitions.

#### 18. Poolsuite: poolsuite.net
- The fetch returned only the title "Poolsuite ☼" and a preload image `/boot/background.png`, which confirms a boot-screen intro. — [poolsuite.net](https://poolsuite.net)
- **[unverified, from memory]:** an internet-radio product styled as a classic Mac OS desktop, with draggable windows, a music-player window and summer-themed playlists. It is the reference for "retro OS" personal sites. It is a product, not a personal site.

#### 19. Cassie Evans: cassie.codes (gone, now a farewell note)
- The site now shows only a farewell note. She says maintaining it "no longer nourishes" her and that she is moving toward offline painting, reading and analogue video synthesizers. She points visitors to the GSAP community. — [cassie.codes](https://www.cassie.codes)
- **[unverified, from memory]:** the old site was known for animated, illustrated SVG self-portraits and playful SVG/GSAP demos.

#### 20. read.cv / posts.cv (shut down)
- Perplexity acquired Read.cv in January 2025. It went read-only on 28 Feb 2025 and closed fully on 16 May 2025, along with its Posts microblog. Data was exportable (posts and messages as Markdown), and .cv domains moved to hello.cv. — [TechCrunch](https://techcrunch.com/2025/01/17/perplexity-acquires-read-cv-a-social-media-platform-for-professionals/), [Neowin](https://www.neowin.net/news/readcv-announces-acquisition-by-perplexity-as-it-begins-winding-down-operations/), [IndieWeb wiki](https://indieweb.org/Read.cv)
- Its look, a calm CV-style list of roles and side projects with tiny metadata, lives on in the minimal sites of Lee Robinson, Paco Coursey and Emil Kowalski. That lineage is an inference.

#### 21. Daniel Destefanis: danield.design
- A product designer and developer in San Francisco. The portfolio's code is open as a Gatsby repo and the design is shared on Figma. — [GitHub destefanis/gatsby-portfolio](https://github.com/destefanis/gatsby-portfolio), [GitHub profile](https://fr.github.com/destefanis)
- The live site was not fetched. **[unverified]**

#### Not verified this session
- Sarah Drasner (sarahdrasnerdesign.com): the fetch returned an empty page, so its current state is unknown.

### Inferences
- Two navigation metaphors dominate memorable sites: **a place** (a world, desk, desktop or level) and **a document** (a CV, table of contents, feed or table). Lynn Fisher's 2025 "paperback, landing page as table of contents" sits in between: a document metaphor with a physical twist.
- Among design engineers (Rauno, Paco, Emil, Jhey), the standard structure is now a **minimal homepage plus a deep "craft" or "prototypes" archive**. The homepage says who you are; the archive proves it with dozens of small, dated, interactive pieces.
- Persistence-backed features (Bruno's leaderboard and whispers, Josh's multiplayer rainbow) break when the backing service fails, as both did here. A good design degrades gracefully to single-player.

### Gaps
- The rendered visuals of client-heavy sites could not be captured: Henry Heffernan, Aristide Benoist, Poolsuite, and Dennis Snellenberg's current version. Their visual descriptions come from memory.
- Sarah Drasner's current site state is unknown.
- Robby Leonardi's site may still load past a TLS warning; that was not checked.
- Bruno Simon's exact Awwwards award category for 2019/2020 was not confirmed from Awwwards itself.

## Which ideas make an engineer's site memorable *as an engineer* (craft, systems thinking, real data, attention to detail) rather than as a motion-design showcase?

### Takeaway
Engineer-memorable sites expose how things work: open source and devlogs, colophons, sourcemaps, build hashes, live data, and essays explaining the technique behind each interaction. They also show judgment, such as choosing to ship no JavaScript or to resize in a scoped way. Motion-showcase sites (Snellenberg-style GSAP, Barba and Lenis) win awards but are easily cloned and say little about engineering depth.

### Cited Findings
- **Open source plus a "behind the scenes" panel.**
  - Bruno Simon lists his whole stack in-site (Three.js WebGPU/TSL, Rapier, Howler), MIT-licenses the code and publishes YouTube devlogs. — [bruno-simon.com](https://bruno-simon.com)
  - Brittany Chiang's colophon names her tools and typeface. — [brittanychiang.com](https://brittanychiang.com)
- **Technique essays paired with artifacts.**
  - Lynn Fisher's case study walks through `ResizeObserver`, `scale()` vs `width`, `Math.max` clamping, debounced events and accessible focus rings. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
  - Emil Kowalski pairs Sonner and Vaul with "Building a…" essays. — [emilkowal.ski](https://emilkowal.ski)
  - Josh Comeau details hashed-IP like counting and his PartyKit sync. — [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- **Explicit engineering constraints as identity.**
  - Paco Coursey's site "runs without JavaScript" and reflects "performance, simplicity, and craft". — [paco.me/writing/redesign-2021](https://paco.me/writing/redesign-2021)
  - Lynn Fisher scopes her yearly rebuild to three pages to keep it maintainable. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
- **Real or live data.**
  - Jhey shows live weather and time, Steam and Spotify status, and a build revision hash. — [jhey.dev](https://jhey.dev)
  - Adam Argyle shows per-post views and comment counts and filter counts per tag. — [nerdy.dev](https://nerdy.dev)
  - Bruno Simon runs a daily leaderboard. — [bruno-simon.com](https://bruno-simon.com)
- **Typed, dated archive of prototypes vs production.** Rauno's craft page labels each item "Read Essay", "View Prototype" or "View Production", and dates go back to 2021. — [rauno.me/craft](https://rauno.me/craft)
- **Shipped libraries as the portfolio.**
  - Paco: ⌘K (cmdk) and next-themes. — [paco.me](https://paco.me)
  - Emil: Sonner and Vaul. — [emilkowal.ski](https://emilkowal.ski)
- **Interactive teaching.** Maxime Heckel embeds interactive shader playgrounds and keeps a glossary. — [blog.maximeheckel.com](https://blog.maximeheckel.com)
- **Readable production code.** Josh Comeau enables sourcemaps in production so readers can read his source. — [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- **Accessibility as craft.**
  - Josh Comeau uses rem-based media queries. — [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
  - Lynn Fisher reworked her skip link and focus rings. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
  - Brittany Chiang has a skip link. — [brittanychiang.com](https://brittanychiang.com)
- **Contrast: motion showcases.** Snellenberg's GSAP, Barba and Lenis site is popular enough that there is a paid recreation course. — [Gumroad](https://epofficial.gumroad.com/l/portfolio-site)

### Inferences
- The strongest engineer signal is **a visible artifact plus an explanation of how it works**: a demo, its source, and a write-up. A site that does a clever thing and also documents its internals beats one that only does the clever thing.
- Build hashes, live status and counters make a site feel like a running system rather than a brochure. They are cheap to build and read as engineering-native.
- Making a constraint visible ("no JS", "WebGPU renderer toggle", "quality: Low") is a form of systems-thinking storytelling.

### Gaps
- No large-scale data (surveys of hiring managers, for example) was found on which site features actually affect hiring. That is outside this scope.

## Which sites were so widely copied that their look now reads as generic?

### Takeaway
Brittany Chiang's v4 is the clearest case: 6k+ stars and 3k+ forks, with public objection from the author. Other heavily cloned patterns are the Henry Heffernan "3D desk, zoom into monitor, OS inside" format, Bruno Simon-style 3D worlds, and Dennis Snellenberg-style GSAP/Barba/Lenis agency portfolios.

### Cited Findings
- **Brittany Chiang v4:**
  - "6k+ stars and 3k+ forks". — [brittanychiang.com](https://brittanychiang.com)
  - She has said it is "always disheartening" to find copies without credit. — [GitHub bchiang7/v4](https://github.com/bchiang7/v4)
  - Many forks and derivatives say they are "heavily inspired by" or "originally designed by" her. — [Ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fbchiang7%2Fv4), [example](https://github.com/pycoder2000/portfolio-v4)
  - Even her own current site keeps the v4 information architecture (About / Experience / Projects, experience with tech tags, project archive). — [brittanychiang.com](https://brittanychiang.com)
- **Henry Heffernan:**
  - About 2.6k stars and 363 forks on the 3D repo. — [GitHub](https://github.com/henryjeff/portfolio-website)
  - Many three.js forum showcases are based on or inspired by it (CRT monitor with an iframe or CSS3D OS, low-poly rooms where "you fly into the CRT"). — [three.js forum 1](https://discourse.threejs.org/t/3d-portfolio-inspired-by-henry-heffernans-portfolio/84457), [three.js forum 2](https://discourse.threejs.org/t/a-low-poly-room-where-you-fly-into-the-crt/92694), [three.js forum 3](https://discourse.threejs.org/t/perfectly-aligning-an-interactive-css3d-terminal-inside-a-curved-webgl-crt-monitor/90601)
- **Dennis Snellenberg:** a paid recreation tutorial and GitHub practice clones exist. — [Gumroad](https://epofficial.gumroad.com/l/portfolio-site), [Ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fthesiyhbrand%2Fdennis-snellenberg)
- **Bruno Simon:** his site sells and promotes the Three.js Journey course, which teaches the techniques behind it, so 3D-world portfolios have proliferated. That they proliferated is an inference; the course link is on the site. — [bruno-simon.com](https://bruno-simon.com)
- **Robby Leonardi:** an academic paper calls his résumé the early example of the "game résumé" format. — [Press Start](https://press-start.gla.ac.uk/index.php/press-start/article/download/317/152)

### Inferences
- **Generic markers to avoid:**
  - Dark navy with a teal accent, mono-font numbered headings ("01."), and a fixed vertical email/social rail (the v4 look, described from memory).
  - "Zoom into a 3D monitor showing a fake OS".
  - Magnetic buttons with smooth scroll and a curved page transition.
  - "Drive a car around my world".
- The minimal "name, one-line bio, Projects/Writing list" design-engineer template (Paco, Emil, Lee) is also becoming a recognizable genre, but it reads as tasteful rather than copied because the content (real libraries, essays) differs. That is an inference.

### Gaps
- No quantitative count was found of live portfolio sites using v4 or Heffernan-derived code, beyond GitHub fork and star counts.

## What small "delight details" do these sites use?

### Takeaway
Recurring delight details:
- Sound (with a mute)
- Guestbooks and visitor boards
- Achievements and leaderboards
- Command menus and keyboard navigation
- Live status (weather, music, games, build hash)
- Click-to-copy email with inline feedback
- Hidden configurators and time-travel links
- Over-engineered tiny interactions (like buttons, animated icons)
- View-source friendliness via sourcemaps
- Intentionally "wrong" physical behavior (an elastic resize)

### Cited Findings
- **Sound:**
  - Bruno Simon has music and a honk (H), with L to mute. — [bruno-simon.com](https://bruno-simon.com)
  - Josh Comeau has site sounds with a "Disable sounds" toggle. — [joshwcomeau.com](https://www.joshwcomeau.com)
- **Guestbooks and visitor messages:**
  - Bruno Simon's "Whispers": 30 characters, with a flag. — [bruno-simon.com](https://bruno-simon.com)
  - Shu Ding's Guestbook page. — [shud.in](https://shud.in)
- **Game mechanics:** Bruno Simon has achievements in six tiers, a daily top-10 circuit leaderboard, gamepad support and an "I'm stuck!" respawn. — [bruno-simon.com](https://bruno-simon.com)
- **Command menus and keyboard navigation:**
  - Maxime Heckel has a "Cmd" nav item. — [blog.maximeheckel.com](https://blog.maximeheckel.com)
  - Adam Argyle has search with arrow, Enter and Esc. — [nerdy.dev](https://nerdy.dev)
  - Paco Coursey authored cmdk. — [paco.me](https://paco.me)
  - Bruno Simon has full keyboard shortcuts. — [bruno-simon.com](https://bruno-simon.com)
- **Live status:** Jhey shows location, weather and local time, Steam, Spotify and a build revision. — [jhey.dev](https://jhey.dev)
- **Click-to-copy email:** Rauno's email shows "Copied". — [rauno.me](https://rauno.me)
- **Share fallback:** Adam Argyle uses native share with a "Link copied!" toast fallback. — [nerdy.dev](https://nerdy.dev)
- **Hidden easter eggs:**
  - Josh Comeau's Rainbow Configurator appears after hovering a few seconds. — [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
  - Brittany Chiang's Tardis "Click to time travel" links to old versions. — [brittanychiang.com](https://brittanychiang.com)
- **Over-engineered micro-interactions** (all from [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)):
  - A like button that accepts 16 clicks per visitor.
  - Icons with separately animated parts.
  - A trash icon that eats the search query character by character.
- **Shared multiplayer state:** Josh Comeau's rainbow edits were broadcast to all visitors until PartyKit shut down in Oct 2026. — [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- **View source:** Josh Comeau ships production sourcemaps. — [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- **Physical and tactile UI:**
  - Lynn Fisher's elastic resize with a cubic-bezier snap-back. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
  - Bruno Simon's physics world with hydraulics on the number keys. — [bruno-simon.com](https://bruno-simon.com)
- **Theming as material:**
  - Lynn Fisher's light mode is a paper texture and dark mode a "goth" version with dust. — [2025 case study](https://lynnandtonic.com/thoughts/entries/case-study-2025-refresh/)
  - Josh Comeau offers a downloadable custom code theme. — [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- **Version archives as a feature:**
  - Lynn Fisher keeps 19 versions in an archive. — [lynnandtonic.com/archive](https://lynnandtonic.com/archive/)
  - Rauno links his 2022 and 2023 sites. — [rauno.me](https://rauno.me)
  - Brittany Chiang links v4. — [brittanychiang.com](https://brittanychiang.com)
- **Personality artifacts:**
  - Adam Argyle's 8-bit avatar "occasionally looking at you". — [nerdy.dev](https://nerdy.dev)
  - Paco Coursey's playlists in "Now". — [paco.me](https://paco.me)
  - Olivier Larose's edition and area-code labels ("Edition026", "St-Henri514"). — [olivierlarose.com](https://olivierlarose.com)
- **Boot screens:** Poolsuite preloads a "boot background". — [poolsuite.net](https://poolsuite.net)

### Inferences
- The best details are **cheap, optional and discoverable**: they reward curiosity and never block content. Bruno Simon's "I'm stuck!" button and Josh Comeau's sound toggle show the courtesy of an escape hatch.
- Features that need a server (leaderboards, guestbooks, multiplayer) bring an ops burden. Both Bruno Simon's server and Josh Comeau's PartyKit backend were down or retired during this research.
- No time-of-day theming was confirmed on any site in this set. Jhey's local time and weather is the closest example.

### Gaps
- No site in this set was confirmed to hide view-source ASCII art or console messages. That would need inspecting the HTML or the devtools console, which a text fetch cannot do.
- No time-of-day or seasonal auto-theming was found and verified.
- Whether Maxime Heckel's "Ask" is AI-powered was not verified.
