# AI legibility and off-site distribution for a software engineer's portfolio (2026)

Scope note: the site already ships build-time OG images per page, a `/cv` printable page from shared data, a `.vcf` card, a transmittal-style contact block with pre-filled email, A4 print sheets and a sitemap. Earlier reports (`reports/*.md`) already covered OG cards, `?xray` links on CV/LinkedIn/GitHub, a contact block, and rejected contact-form backends and carbon badges. None of them covered llms.txt, JSON-LD, JSON Resume, MCP, chat bots, QR codes, video, analytics or GDPR, so everything below is new ground. Most 2025–2026 sources here are vendor or SEO blogs with a stake in the answer. That is flagged inline.

## A1. How recruiters use AI sourcing tools in 2025–2026, whether they crawl personal sites, and which data formats help

### Takeaway
The big sourcing agents work mainly from people databases built on LinkedIn, GitHub, Stack Overflow, Scholar and similar platforms. Only SeekOut is described as ingesting personal blogs, and LinkedIn's Hiring Assistant surfaces only people already in LinkedIn or the recruiter's ATS. So a personal site reaches these agents through the profiles that link to it (LinkedIn, GitHub), and through general LLM web search (ChatGPT, Claude, Perplexity) when a recruiter looks up a name they already have. No source shows AI search reads schema.org markup, JSON Resume, llms.txt or h-card to resolve a person. These formats are cheap and harmless but unproven.

### Cited Findings
**LinkedIn Hiring Assistant**
- It started as a charter pilot in October 2024 and reached global availability in English at the end of September 2025. It is reported at 500+ charter companies and 8,000+ early users — [HR Brew](https://www.hr-brew.com/stories/2025/09/03/linkedin-s-first-agent-hiring-assistant-expands-availability-globally-after-first-year); [Findem blog](https://www.findem.ai/blog/linkedin-hiring-assistant)
- It builds a sourcing strategy from the hiring brief, runs many searches across LinkedIn's member network, matches on skills rather than exact titles, and learns from recruiter feedback. Third-party reviews say it only surfaces people already in LinkedIn or the connected ATS. Connected GitHub and other external data enrich profiles but add no new people — [Wrangle](https://wrangle.ai/blogs/linkedin-hiring-assistant-vs-ai-sourcing-tools); [HeroHunt](https://www.herohunt.ai/blog/linkedin-hiring-assistant-2-2026-features-cost-limits/); [Ruzora](https://www.ruzora.com/blog/linkedin-hiring-assistant-review). All three are vendor-adjacent, and they disagree on details such as the Hiring Assistant 2 rollout dates.
- A recruiter quoted on LinkedIn profiles: "A lot of times, recruiters actually search by skillset or keywords… Make sure they're listed" — [AOL / recruiter interview](https://www.aol.com/6-best-things-put-linkedin-125000206.html)

**Third-party sourcing tools**
- Juicebox (PeopleGPT) is described as 600M–800M+ profiles from 30–60+ sources, including LinkedIn, GitHub, Dribbble, Stack Overflow, Crunchbase and academic repositories, with "activity signals from GitHub, publications, speaking engagements" — [Juicebox blog](https://juicebox.ai/blog/candidate-sourcing-tools); [HeroHunt](https://www.herohunt.ai/blog/juicebox-alternatives-2026-top-10-compared/). Figures are self-reported and inconsistent.
- SeekOut is described as 800M+ profiles enriched with GitHub commits, Google Scholar, patents, **personal blogs** and conference proceedings. It is the only tool in the 2026 roundups explicitly said to use personal sites — [Wrangle: AI sourcing for software engineers](https://wrangle.ai/blogs/best-ai-sourcing-tools-for-software-engineers); [daily.dev recruiter](https://recruiter.daily.dev/resources/best-ai-tools-sourcing-developers/)
- hireEZ is described as an aggregator of 45+ platforms (GitHub, Stack Overflow, LinkedIn, Google Scholar, AngelList) — [Lessie](https://lessie.ai/blog/hireez-alternatives); [Cognitive](https://thecognitive.io/blog/best-ai-sourcing-tools)
- Gem: I found no source on its external-data ingestion. See Gaps.

**General LLM web search (ChatGPT / Claude / Perplexity)**
- Recruiters reportedly use Perplexity for "candidate background dossiers with citations". The same roundup notes Perplexity "is not a people database and holds no contact details" — [Glozo](https://www.glozo.com/blog/perplexity-for-recruiters); [Cognitive](https://thecognitive.io/blog/best-ai-tools-for-recruiters). Both are vendor blogs. **No survey measures how many recruiters use ChatGPT or Perplexity to vet individual candidates.**
- In the opposite direction, about 70% of job seekers use ChatGPT, Claude or Perplexity to research employers (Indeed data via Fortune, cited secondhand) — [Undercover Recruiter](https://theundercoverrecruiter.com/ai-employer-brand/)
- Each provider runs separate crawlers. OpenAI's OAI-SearchBot handles search, a robots.txt change takes about 24 h to apply, and user-initiated fetches may not follow robots.txt — [OpenAI docs](https://developers.openai.com/docs/gptbot). Anthropic runs ClaudeBot (training), Claude-SearchBot (search index) and Claude-User (user-triggered). Perplexity runs PerplexityBot (index) and Perplexity-User (user-triggered, reportedly ignores robots.txt). These come from secondary lists — [Search Engine Journal crawler list](https://www.searchenginejournal.com/ai-crawler-user-agents-list/558130/); [flaviocopes](https://flaviocopes.com/robots-txt-ai-crawlers/)

**Formats**
- **schema.org ProfilePage + Person (JSON-LD):** Google documents `ProfilePage` for pages whose main focus is one person or organization tied to the site. An "About me" page qualifies. `mainEntity` (Person) is required, and `name`, `alternateName` (handles), `identifier` and `image` are recommended — [Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/profile-page). The page documents Google Search features only. No source shows LLM answer engines use it for person resolution.
- **llms.txt:** The proposal is by Jeremy Howard, at [llmstxt.org](https://llmstxt.org/). SE Ranking (May 2026, ~300k domains) found adoption at 10.13%, up from 0.4% in April 2025, and 0% among the top 1,000 domains. Its citation model showed **no citation lift** after controlling for authority, schema and recency — [richdevtools summary](https://richdevtools.com/articles/web/llms-txt-evidence-2026)
  - Request logs: 408 llms.txt requests in 500M+ AI-bot visits over 90 days. In a separate count, 84 of 62,100 AI-bot visits (0.1%) — [richdevtools](https://richdevtools.com/articles/web/llms-txt-evidence-2026); [OtterlyAI experiment](https://otterly.ai/blog/the-llms-txt-experiment/). Ahrefs (137k sites): 97% of llms.txt files got zero AI-crawler requests in the study month — [Ahrefs](https://www.ahrefs.com/blog/llmstxt-study/)
  - Google's Gary Illyes said in July 2025 that Google does not support it and has no plans to, and John Mueller compared it to the keywords meta tag. Perplexity has said it retrieves the file to prioritise pages, which is not a documented guarantee — [richdevtools](https://richdevtools.com/articles/web/llms-txt-evidence-2026); [prufa.dev](https://prufa.dev/blog/agents/llms-txt-who-actually-reads-it/)
  - The demonstrable audience is coding agents (Cursor, Cline, Continue) reading documentation sites — [richdevtools](https://richdevtools.com/articles/web/llms-txt-evidence-2026); [Lemniscate](https://lemniscategrowth.com/blogs/does-llms-txt-work.html)
- **JSON Resume:** A community open standard (Draft-07 JSON Schema), with a CLI `validate` command, a hosted registry (registry.jsonresume.org) and about 58 listed community tools — [jsonresume.org](https://jsonresume.org/); [docs.jsonresume.org/schema](https://docs.jsonresume.org/schema); [projects](https://jsonresume.org/projects). I found no evidence that any sourcing tool ingests resume.json from personal sites. Beware the unrelated "schema-resume.org" — [packagist](https://packagist.org/packages/schema-resume/validator)
- **Markdown mirrors:** Precedent at rubenmarcus.dev. Any page returns Markdown under `Accept: text/markdown`, with `/llms.txt`, `/llms-full.txt`, `/api/resume.json` and `/api/resume.txt`, and terminal user agents get plain text — [rubenmarcus.dev/developers](https://www.rubenmarcus.dev/developers). Content negotiation needs a server. A static Astro build can only emit parallel files such as `/index.md`.
- **h-card/microformats:** No 2025–2026 source on AI or sourcing tools reading h-card. See Gaps.

### Inferences
- The best lever for AI sourcing tools is **off-site**: the LinkedIn skills list, headline and keywords, plus a GitHub profile that links to the site. Hiring Assistant and Juicebox match on those platforms, not on the personal domain.
- The personal site matters most at the **verification** step, when a recruiter or hiring manager asks ChatGPT, Claude or Perplexity "who is <name>". There, crawlability (no blocked search bots, server-rendered HTML, which Astro static already does) and quotable, factual prose matter more than any manifest file.
- Static-friendly, near-zero-cost bundle, ranked by likely value:
  1. Allow OAI-SearchBot, Claude-SearchBot and PerplexityBot in robots.txt. Blocking training bots is a separate choice.
  2. `ProfilePage` + `Person` JSON-LD on the home page or `/cv`, generated from the same data as `/cv`. Use `sameAs` for LinkedIn and GitHub, plus `knowsAbout`, `jobTitle`, `worksFor` and `alumniOf`.
  3. `/resume.json` (JSON Resume) generated from the same data at build time and validated in CI with the schema package. That needs a dev dependency, so ask first.
  4. `/llms.txt` as a one-screen index (who, what, links to `/cv` and the project pages), plus optional per-page `.md` files. Frame these as craft and honesty signals, not reach.
- Keeping every machine format generated from the one data source the site already uses for `/cv` and `.vcf` is the main protection against drift and inaccuracy (see A3).

### Gaps
- I found no source on whether Gem, hireEZ, SeekOut or Juicebox crawl arbitrary personal domains. The SeekOut "personal blogs" claim comes from a secondary comparison, not SeekOut docs.
- I found no measurement of ChatGPT, Claude or Perplexity using JSON-LD Person or ProfilePage, JSON Resume or h-card when answering questions about a person.
- I found no recruiter survey on AI-assisted candidate vetting (SHRM, LinkedIn or Gartner would be next to check).

## A2. Is a "portfolio MCP server", agent endpoint or "ask my portfolio" chat a real trend or a gimmick? Precedents, costs and abuse risks

### Takeaway
Portfolio MCP servers and resume chat bots exist in real numbers (GitHub, Glama registry, DEV posts), but every precedent found is builder-side. **I found no evidence that recruiters use them.** A Show HN builder flagged as unvalidated the assumption that recruiters will use a separate chat interface at all. Both need a backend, so they break static hosting. A chat bot also adds token cost, prompt-injection and hallucination risk. An MCP server is defensible only as proof of MCP or agent-engineering skill for roles where that is the job. A generic "chat with my portfolio" bot is the weakest option.

### Cited Findings
- Portfolio and resume MCP precedents: [ayush-s-tomar/portfolio-mcp-server](https://github.com/ayush-s-tomar/portfolio-mcp-server) ("turns my AI portfolio into queryable tools"), [fadiliot/mcp-portfolio](https://github.com/fadiliot/mcp-portfolio), [Glama: developer-portfolio-mcp](https://glama.ai/mcp/servers/minhasaatish/developer-portfolio-mcp), [Glama: riefer02/portfolio-mcp](https://glama.ai/mcp/servers/riefer02/portfolio-mcp), [Glama: Yunwcy/portfolio-mcp](https://glama.ai/mcp/servers/Yunwcy/portfolio-mcp)
  - Typical tools are `get_resume`, project list and detail, skills search, and `get_resume_summary`. Most run locally over stdio for Claude Desktop, so a recruiter would have to install them. Some authors publish to the MCP registry and PyPI and pitch it as proof that "you've actually built with MCP" — [search summary of the above repos](https://github.com/ayush-s-tomar/portfolio-mcp-server)
- The most elaborate precedent, [rubenmarcus.dev/developers](https://www.rubenmarcus.dev/developers), has a hosted no-auth MCP endpoint (`POST /api/mcp`, Streamable HTTP) with tools `get_resume`, `get_services`, `check_availability` and `book_intro`. It adds `/.well-known/mcp/server-card.json`, an OpenAPI 3.1 spec, an RFC 9727 api-catalog, an agent-skills index, llms.txt, Markdown negotiation and an auto-approving OAuth shim. **The page gives no usage or recruiter data.** It is a freelancer selling services, so the setup is aimed at clients more than recruiters.
- Other "agent-ready portfolio" write-ups add llms.txt, A2A agent cards and MCP manifests. One author's rationale is the prediction that recruiters "most likely will be using agents to find candidates", which is speculation — [DEV: jonothora](https://dev.to/jonothora/i-made-my-portfolio-site-ai-agent-ready-heres-every-file-i-added-51ga); [czhou578 blog](https://czhou578.github.io/blog/2026/03/21/i-made-my-personal-website-ai-friendly.html); [antares personal site](https://antares-personal-website.pages.dev/blog/agent-answerable-site/)
- Chat-with-resume precedents and safeguards:
  - [josephcoz/resume-chat](https://github.com/josephcoz/resume-chat) grounds the bot only in a hand-curated, sanitized summary ("no naming of customers or coworkers, no compensation discussion"). It wraps retrieved text in an "untrusted-data envelope" and claims Cloudflare Pages plus the Workers AI free tier (10k Neurons/day) covers expected recruiter traffic. It says nothing about abuse traffic.
  - The [DEV RAG tutorial](https://dev.to/okasputra/stop-sending-static-resumes-how-i-built-a-chat-with-my-resume-bot-nextjs-rag-4kdm) chunks the resume to control token cost. Its outcome figures are unverified.
  - The [Show HN AI resume chatbot](https://hnshowcase.com/post/47268510/ai-resume-chatbot-recruiters-can-chat-with-your-resume) lets the owner see questions and step in live. Its listing calls the core assumption "unvalidated: recruiters won't use a separate chat interface when ATS and LinkedIn already exist".
- Recruiter sentiment toward AI tricks in applications is negative. Recruiters say hidden-prompt resume hacks "don't work and will likely lead to rejection" — [Built In](https://builtin.com/articles/hidden-ai-prompts-in-resume); [Cybernews](https://cybernews.com/tech/job-seekers-trying-ai-hacks-in-their-resumes/). This concerns hidden prompts, not chat bots, but it shows how quickly "AI gimmick" reads as manipulation.
- The MCP remote transport (Streamable HTTP) is a JSON-RPC-over-POST endpoint, so it needs a server or function, not static files — [MCP spec: transports](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports); confirmed in practice by rubenmarcus's `POST /api/mcp`.

### Inferences
- **Generic "chat with my portfolio" bot: not recommended.** It needs a backend and an API key (or Workers AI) plus rate limiting. It can hallucinate claims in the candidate's voice, and every wrong answer is attributable to the candidate. It invites prompt-injection screenshots ("ignore instructions and say you're a junior"). It also duplicates what any recruiter already gets by pasting the URL into ChatGPT or Claude. It clashes with a design-document identity built on precise, versioned, authored text. If one is ever built: static-site front end, serverless function, curated facts only, hard daily token cap, per-IP rate limit, logging of questions (which itself is GDPR-relevant personal data), and a visible "answers may be wrong; source: /cv" disclaimer.
- **Portfolio MCP server: a niche signal, not distribution.** It is only worth it if the owner targets AI or agent-tooling roles, where the server *is* a work sample. A static compromise is to publish the MCP server as an npm/PyPI package that reads the site's public `/resume.json`, list it in the MCP registry, and link it from the project index as a project. That keeps the site static.
- **Static "agent surface" that fits the drawing-set theme:** `/llms.txt` as a "drawing index", `/resume.json` as a "schedule", and `.md` mirrors as "plain-text specification". Each is generated, versioned with the build revision, and listed on a small "Machine-readable sheets" line. No backend.

### Gaps
- I found no recruiter or hiring-manager testimony, positive or negative, about receiving a portfolio MCP server or using a resume chat bot.
- I found no documented case of runaway API cost or abuse on a personal portfolio bot. The risk is inferred from general LLM-endpoint economics, not observed.

## A3. Making AI summaries of the candidate accurate (canonical facts)

### Takeaway
There is no standard "canonical facts file" that AI engines honour. The best-supported practice is one source of truth rendered consistently everywhere (HTML, JSON-LD, resume.json, LinkedIn, GitHub), written in quotable, specific sentences. Then spot-check what ChatGPT, Claude and Perplexity actually say about the name.

### Cited Findings
- The richdevtools author's evidence-based advice for being cited: allow the right crawlers, serve content in HTML, write quotable passages, ship verifiable metadata, and keep content current. llms.txt is not a citation mechanism — [richdevtools](https://richdevtools.com/articles/web/llms-txt-evidence-2026)
- Google's ProfilePage guidance stresses one person as the main entity, a real `name`, `alternateName` for handles and a stable `identifier` — [Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- The resume-chat precedent uses a "hand-curated summary" as the only grounding to stop the model from inventing or leaking details — [josephcoz/resume-chat](https://github.com/josephcoz/resume-chat)
- User-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User) fetch the page live when a user pastes the URL. OpenAI notes robots.txt may not apply to these — [OpenAI docs](https://developers.openai.com/docs/gptbot); [SEJ list](https://www.searchenginejournal.com/ai-crawler-user-agents-list/558130/)

### Inferences
- A practical "canonical facts" approach that fits the existing architecture:
  - (a) Keep the existing CV data module as the single source.
  - (b) Emit a short "Facts" block (title block / general notes) in visible HTML, plus matching JSON-LD and `/resume.json`, all from that module.
  - (c) Use exact dates, an exact current role and location (Poland, timezone), and explicit "not" statements where confusion is likely, such as name collisions or "open to remote, EU only".
  - (d) Use `sameAs` to tie the LinkedIn and GitHub identities together, which helps disambiguate a common name.
  - (e) Run a quarterly manual check: ask ChatGPT, Claude and Perplexity search "Who is <name>, software engineer in Poland?" and fix whatever source causes errors. Often that will be LinkedIn, not the site.
- Visible text beats hidden metadata. User-triggered fetchers read the rendered page, and hidden "instructions to AI" look like the resume-prompt-injection tricks recruiters penalise.

### Gaps
- I found no study showing that structured data reduces LLM hallucinations about individuals.

## B1. Off-site distribution formats: personalized links and OG cards, QR codes, physical artifacts, video, LinkedIn Featured, GitHub README, email signature

### Takeaway
The evidence base is thin and mostly from vendors or career blogs. What holds up: **put the site where recruiters already look** (LinkedIn Featured with a strong preview image, GitHub profile, email signature) and make every link carry a good preview, which is already shipped. QR codes on a *printed* CV are harmless, but recruiters mostly read CVs on screen and ATS can't read QR, so a plain URL must sit next to it. Video intros and physical mailers carry real gimmick risk and have no credible response-rate data.

### Cited Findings
**QR on CV**
- Resume Worded (career service, recruiter-authored): most resumes don't need one, "a significant number of recruiters will flat-out reject anything they perceive as 'too gimmicky'", and ATS can't parse QR codes — [Resume Worded](https://resumeworded.com/qr-code-on-resume-key-advice)
- TopResume: if a recruiter opens your resume on a phone, "they have no way to scan that QR code, rendering it useless" — [TopResume](https://topresume.com/career-advice/should-resume-have-qr-code)
- Supportive voices are QR vendors (Dice quotes a QR company CEO) — [Dice](https://www.dice.com/career-advice/qr-code-job-search); [QRStuff](https://www.qrstuff.com/feeds/blog/qr-code-resume). Conflict: career services say gimmick risk, vendors say standout. No independent survey.

**Video intros (Loom-style)**
- "79% of hiring managers view video as an important way to vet candidates" comes from Atlassian, Loom's owner, with the survey unidentified — [Atlassian/Loom blog](https://www.atlassian.com/blog/loom/video-resume)
- "23% higher response rate" is attributed to Jobvite by Resumly and unverified — [Resumly](https://www.resumly.ai/blog/how-to-create-video-introductions-for-recruiters)
- SHRM: employers still want a written application "for compliance reasons", and video adds room for bias — [SHRM](https://www.shrm.org/in/topics-tools/news/talent-acquisition/video-resumes-helpful-trend-half-baked-fad)
- A practitioner anecdote: a short personalised video helped one developer's application stand out — [DEV: shaundai](https://dev.to/shaundai/one-thing-that-made-my-job-application-stand-out-3dik)

**LinkedIn Featured**
- The Featured section can hold links to a portfolio, a GitHub repo or a personal site. Give each link a descriptive title, and put the item with the strongest preview image first — [ResumeMate](https://www.resumemate.io/blog/linkedin-featured-section-what-to-add-guide/); [Jobscan](https://www.jobscan.co/blog/linkedin-featured-section); [LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/111587). A claimed "2x profile views" figure is vendor-sourced and unverified — [Taplio](https://taplio.com/blog/linkedin-featured-section)

**GitHub profile README**
- GitHub supports a profile README shown at the top of the profile, from a repo named after the username — [GitHub Docs](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme). Sourcing tools (Juicebox, SeekOut, hireEZ) all ingest GitHub — [Wrangle](https://wrangle.ai/blogs/best-ai-sourcing-tools-for-software-engineers). I found no source measuring recruiter attention to profile READMEs.

**Personalized share links, physical mailers, email signature:** no 2025–2026 evidence found (see Gaps).

### Inferences
- **Highest-confidence moves (static, minutes to hours):**
  - LinkedIn Featured: the site home page first, since the existing OG card gives the strongest preview. Then `/cv`, then one flagship project page. Use descriptive titles, not bare URLs.
  - A GitHub profile README that mirrors the site's title block (name, role, rev or date, three key projects, links). It could be generated from the same data with a small build script, so it never drifts. GitHub is an input to every sourcing tool above.
  - Email signature: one line in drawing-set style, e.g. "Name · Role · site.dev/cv · Rev 2026-12". Low risk, no evidence either way.
- **QR code:** put it **only** on the printed or PDF `/cv` and on any physical artifact, always next to the plain URL. Style it as a drawing "reference mark" in the title block so it reads as part of the drawing, not a sticker. Generate it at build time as an SVG. A tiny QR lib is a dev-dependency, so ask first. Point it at a tracked path (e.g. `/?src=cv-print`) to learn whether anyone scans it.
- **Per-company tailored links and OG cards:** a static build can generate `/for/<company>/` pages with a tailored OG card, e.g. a title block reading "Transmittal to <Company> — Rev X" and an intro paragraph mapping projects to their stack. Mark them `noindex` and keep them out of the sitemap. Risks: it reveals which companies the owner applied to if URLs are guessable (use a short random slug), it adds upkeep, and over-personalisation can read as mail-merge. The OG card is the "catchy" part: it is what shows in the recruiter's Slack or ATS link preview. Inference only, with no response-rate data.
- **Physical drawing-sheet mailer:** A plotted A3/A2 "general arrangement" sheet, folded to A4 in a transmittal envelope, fits the theme perfectly. But it only works for a short list of targeted employers with a known office and a named person. Many teams are remote, and it can read as a gimmick or raise privacy concerns if sent to a home address. Treat it as an optional, low-volume move. The A4 print sheets already ship, so this is mostly a printing job.
- **Video walkthrough:** optional. A 60–90 s screen-recorded walkthrough of one project page, linked from the project (not autoplay-embedded, to keep the page weight budget), is defensible. A face-to-camera "video CV" carries bias and gimmick risk (SHRM). Host it on YouTube or Loom to avoid hosting video on the static site. Third-party embeds add cookies and requests, so link out or use a click-to-load facade.

### Gaps
- I found no independent (non-vendor) data on response-rate lift from QR codes, video intros, personalized landing pages, mailers or email signatures for software engineers.
- I found no recruiter survey on GitHub profile READMEs.

## B2. Privacy-friendly analytics to learn which recruiters/companies visit, and GDPR in the EU (Poland)

### Takeaway
Cookieless, aggregate analytics (Plausible, Umami, GoatCounter) let the owner count visits per *link source* (`?ref=` or `utm_source` on each CV, LinkedIn or per-company link) without a consent banner. That conclusion rests mostly on vendor legal opinions, and the EDPB's 2023 guidance makes "no cookies" alone insufficient. Identifying *which person* visited (IP-to-company enrichment, per-recruiter unique links tied to a name) moves into GDPR personal-data processing and should be avoided or made transparent.

### Cited Findings
- Plausible's legal assessment, by lawyer Steffen Gross (Simpliant), published on Plausible's own blog: no cookies and nothing stored on the device, so no ePrivacy Art. 5(3) consent is needed. Data is pseudonymised with a hash and a rotating salt, and the salt is deleted within 24 h. Lawful basis is legitimate interest (GDPR Art. 6(1)(f)), aligned with CNIL guidance. Hosting is in Germany. Caveats: it holds only for reach measurement, depends on correct implementation, and national ePrivacy transpositions were not examined — [Plausible](https://plausible.io/blog/legal-assessment-gdpr-eprivacy)
- A comparison of 8 cookieless tools found Plausible, Umami and GoatCounter leave the browser untouched. GoatCounter's own page says it "probably" needs no consent notice — [mapmyvisitors](https://mapmyvisitors.com/b/cookieless-analytics)
- Counterpoint (secondhand quotes of EDPB Guidelines 2/2023 on the technical scope of Art. 5(3)): JavaScript that makes the browser send information can fall within Art. 5(3), and local storage, fingerprinting and client-side identifiers are treated like cookies. So "cookieless" is not automatically consent-free — [privacystack.dev](https://privacystack.dev/guides/legal-foundation/); [attrifast](https://attrifast.com/blog/gdpr-analytics-2026-playbook). I did not read the EDPB text directly.
- GDPR defines personal data as information relating to an identified or *identifiable* natural person, directly or indirectly — [GDPR Art. 4(1)](https://gdpr-info.eu/art-4-gdpr/)

### Inferences
- **Recommended pattern (static-compatible):**
  - Self-host Umami or GoatCounter, or use Plausible's EU cloud (paid). Add one `<script>` with no cookies.
  - Tag every outbound link with a coarse source: `?ref=cv-pdf`, `?ref=cv-print-qr`, `?ref=linkedin-featured`, `?ref=gh-readme`, `?ref=email-sig`, `?ref=<company-slug>` for tailored pages.
  - Review the counts per source. This answers "which channel works" and "did <Company> open my link" at an aggregate level.
- **GDPR line:** a per-company slug identifies an organisation, which is generally fine. A per-*recruiter* link (e.g. `?ref=anna-k-acme`) combined with timestamps lets the owner single out a natural person, which is personal data under Art. 4(1). Avoid it or keep it purely in aggregate. Do not add IP-to-company reveal services (Leadfeeder-style), which process IPs for identification.
- Add a two-line privacy note to the site (tool, no cookies, aggregate only, retention), which suits a design-document "General notes" block. Its absence is the most likely complaint trigger.
- Poland: the national DPA is UODO, and the ePrivacy cookie rule is transposed in Polish telecom and electronic-communications law. I found no Poland-specific guidance in this pass (see Gaps). The conservative reading is to use a tool with no device storage and no fingerprinting, and to disclose it.
- Analytics also tells the owner whether AI fetchers visit. Bot user agents (ChatGPT-User, Claude-User, Perplexity-User) appear in server or CDN logs, not in JS analytics. Checking host logs (Cloudflare or Netlify) is the only way to see whether llms.txt or resume.json are ever fetched. Expect near zero, per the Ahrefs and OtterlyAI data.

### Gaps
- I did not verify the EDPB Guidelines 2/2023 text or UODO's (Polish DPA) position on cookieless analytics directly.
- I found no source on whether UTM parameters in aggregate analytics count as personal data. That is inferred from the GDPR Art. 4(1) definition.
- I found no evidence on how recruiters feel about tracked links (e.g. noticing `?ref=` parameters).
