# Recruiter-facing portfolio features that are uncommon and evidence-backed (2025–2026)

Scope note: the ideas below exclude everything already shipped on the site (X-ray, arrival scan, Fig. 0, revision table, ECN notices, transmittal contact with CV/.vcf/status, A4 print, /cv, OG images, 404, year×domain map, Walkthrough diagrams) and everything earlier reports reject (preloaders, custom cursors, ⌘K, now-playing, clocks, scramble, circle reveal, terminal/OS sites, guestbooks, carbon badges). Overall finding: hard data on how recruiters use portfolio sites is thin and mostly old or vendor-sourced. The strongest 2025–2026 evidence is about trust collapsing in inbound applications, and that points to verifiability features.

## 1. How recruiters and hiring managers actually consume portfolios in 2025–2026

### Takeaway
No rigorous 2025–2026 study measures time on page, device split, or clicks for engineer portfolio sites. The defensible picture is a resume-first screen, followed by a quick check of the site, measured in seconds to a minute. Separately, there is strong 2025–2026 reporting that recruiters and hiring managers distrust inbound resumes and lean on referrals and online presence.

### Cited Findings
- A Grigora review (checked Nov 2026) found no public study measuring how often recruiters click portfolio links, and no eye-tracking study of portfolio sites. The widely repeated "6 seconds" figure is resume eye-tracking (Ladders 2018, 7.4 s), not portfolio data. The review could not trace the popular "93%", "41%/80% LinkedIn" and "50% higher chance" statistics to any source. — [Grigora](https://www.grigora.co/blog/do-recruiters-look-at-portfolio-websites/)
- Profy.dev (2021, OLD) asked 300+ recruiters and React leads and got 60+ replies. An "overwhelming majority" would look at a personal site, but the author concluded a missing site "wouldn't matter much". The resume is seen first, and a broken or outdated site can hurt. — [Grigora summary](https://www.grigora.co/blog/do-recruiters-look-at-portfolio-websites/); [HN thread](https://news.ycombinator.com/item?id=28233243)
- The best-documented timing figure is about 55 s for a hiring manager to assess resume and portfolio together (Presentum: 16 hiring managers, 243 applications). It covers design roles, the study is undated, and Presentum is a vendor. — [Presentum](https://presentum.io/design/hiring-explained/evaluating-portfolio-and-resume); [Grigora](https://www.grigora.co/blog/do-recruiters-look-at-portfolio-websites/)
- Device data: the only item found is a 2016 anecdote from a Wayfair hiring manager who sometimes views portfolios on his phone. No measured split exists. — [Grigora](https://www.grigora.co/blog/do-recruiters-look-at-portfolio-websites/)
- The LinkedIn Recruiter mobile app supports reviewing full candidate profiles and messaging. Boolean search and project creation are desktop-only. This suggests mobile is used for triage and follow-up, but no usage percentage is published. — [LinkedIn Help](https://www.linkedin.com/help/lms/answer/a415482)
- LinkedIn Future of Recruiting 2025 (1,271 recruiting pros, 23 countries, surveyed Sept 2024) does not mention portfolios. — [Grigora summary](https://www.grigora.co/blog/do-recruiters-look-at-portfolio-websites/)
- CareerBuilder/Harris (2018, OLD; 1,012 US hiring managers): 70% used social sites to research candidates, and 47% were less likely to interview someone they could not find online. — [Grigora summary](https://www.grigora.co/blog/do-recruiters-look-at-portfolio-websites/)
- **Trust collapse (2025–2026, strongest current evidence).** Pragmatic Engineer, Oct 2025: an inbound recruiter at a public fintech says inbound is about 10% of hires, and inbound hires fail loops more often. Engineering managers report many resumes "clearly tailored by AI to mirror the application". — [Pragmatic Engineer, Oct 2025](https://newsletter.pragmaticengineer.com/p/state-of-the-tech-market-in-2025-hiring-managers)
- Pragmatic Engineer, 7 Jul 2026:
  - One CEO gets about 1,000 inbound applications a day, "maybe two" relevant.
  - A Berlin EM says "CVs are high-quality, but the people behind them are not".
  - A Canadian director "gave up on inbound hiring".
  - Referrals and network are the strongest signal ("you don't get your resume seen unless you know people who can vouch for you").
  - DuckBill Group CEO Mike Julian names "thin LinkedIn profiles and little other online presence" as the biggest hurdle to outreach.
  - Hiring for "taste + trust" is the hardest.
  - The visible sections do not mention portfolios or GitHub; the rest is paywalled. — [Pragmatic Engineer, Jul 2026](https://newsletter.pragmaticengineer.com/p/tech-jobs-market-in-2026-part-3-hiring)
- Gartner (Jul 2025) predicts one in four candidate profiles worldwide will be fake by 2028. That is a forecast, not a measurement. In a 2Q25 survey of 3,000 candidates, 6% admitted interview fraud. In 2024, only 7% of recruiting leaders used identity-document validation. — [Gartner press release](https://www.gartner.com/en/newsroom/press-releases/2025-07-31-gartner-survey-shows-just-26-percent-of-job-applicants-trust-ai-will-fairly-evaluate-them); [Personnel Today](https://www.personneltoday.com/hr/by-2028-one-in-four-candidate-profiles-will-be-fake)
- Opinion (Apr 2026), no data cited:
  - Most reviewers don't click through to backend engineers' personal sites, while frontend reviewers often do.
  - A site should let a reviewer "extract everything they need in 30 seconds".
  - Stale content is worse than no site. — [techinterview.org](https://www.techinterview.org/post/3233474627/personal-website-portfolio-engineers/)
- A Dec 2026 HN "Who is hiring?" post explicitly asks applicants for a personal portfolio site plus "something they've built", which shows some employers request sites directly. — [HN Dec 2026](https://news.ycombinator.com/item?id=50716606)

### Inferences
- The first view of the site most likely comes after the CV, possibly on a phone. The first screen therefore has to confirm the CV quickly: role, seniority, stack, location, availability. The site's job is corroboration, not discovery.
- With resumes distrusted and fake candidates rising, the scarce resource in 2026 is verifiability. Features that let a stranger check claims cheaply (linked PRs, named references, consistent identity across platforms) are likely worth more than features that only add polish. This is the main lens for the feature ideas below.
- Rigorous evidence on forwarding to hiring managers is absent. A section that reads well on its own after being pasted into Slack or ATS notes is a reasonable hedge, but it rests on inference.

### Gaps
- No 2025–2026 data on device split, time on page, or click-through for engineer portfolio sites. Grigora explicitly found none as of Nov 2026.
- No data on how often recruiters forward portfolio links to hiring managers. Only vendor ATS documentation shows forwarding exists as a workflow ([Indeed](https://www.indeed.com/hire/resources/howtohub/how-to-manage-candidates-on-indeed?co=US); [Hirevire](https://hirevire.com/features/shared-review-links)).
- The paywalled parts of the Pragmatic Engineer 2025/2026 pieces may cover portfolios and GitHub, but they were not accessible.

## 2. Uncommon features that reduce recruiter effort: which have evidence and which are gimmicks

### Takeaway
No source measures the effect of "recruiter mode", `?for=company` links, or talking points. Support is limited to practitioner advice: reviewers want fast fit-checking, and tailoring is valued. Logistics fields (location, timezone, contract type, work authorization, notice) are the most defensible because they answer real screen-call questions. In Poland, a salary field is redundant or risky given the new pay-transparency law.

### Cited Findings
- **Role-specific pages.** One guide argues that a page built for a specific role answers the hiring manager's questions faster, and that few applicants make one. It is vendor advice from Nanopage, which sells such pages; there are no outcome data. — [Nanopage](https://nanopage.site/job-application-website/)
- A hiring manager quoted by The Muse said a site centred on an unrelated interest made them "immediately less excited". Tailoring cuts both ways: irrelevant content hurts. (Article returned 403; quote via search snippet only.) — [The Muse](https://www.themuse.com/advice/can-a-personal-website-help-your-job-search-what-6-hiring-managers-really-think)
- **AI-tailored resumes now draw suspicion.** Engineering managers notice applications "clearly tailored by AI to mirror the application", and some claim qualifications the applicant lacks. — [Pragmatic Engineer, Oct 2025](https://newsletter.pragmaticengineer.com/p/state-of-the-tech-market-in-2025-hiring-managers)
- Cover letters are viewed as obsolete because they are AI-generated (Jul 2026). — [Pragmatic Engineer, Jul 2026](https://newsletter.pragmaticengineer.com/p/tech-jobs-market-in-2026-part-3-hiring)
- **Screen criteria are logistics-heavy.** Recruiters reject inbound candidates for not fitting the role's baseline criteria. A "qualified" applicant is one worth at least one recruiter call, and 10% or fewer of inbound applicants qualify. — [Pragmatic Engineer, Oct 2025](https://newsletter.pragmaticengineer.com/p/state-of-the-tech-market-in-2025-hiring-managers)
- A recruiter screening template lists project links, recommendations, and GitHub or portfolio links among the materials reviewed before passing a candidate to the hiring manager. — [Recruit CRM](https://recruitcrm.io/blogs/candidate-screening/)
- **Scheduling.** A GoodTime survey (Nov 2025, 500+ TA leaders) found recruiters spend 38% of their time scheduling interviews. — [HR Dive](https://www.hrdive.com/news/companies-miss-hiring-goals-ai-goodtime/810590/)
- **Salary in Poland.** The Labour Code amendment in force since 24 Dec 2025 requires employers to give candidates the pay or pay range in the ad or before the interview. Employers may not ask candidates about previous pay, and ads must be gender-neutral. — [Lewis Silkin](https://www.lewissilkin.com/insights/2025/12/19/poland-moves-ahead-with-pay-transparency); [IBA](https://www.ibanet.org/pay-transparency-in-Polish-recruitment); [WTW](https://www.wtwco.com/en-sa/insights/2025/07/pay-transparency-in-recruitment-coming-to-poland-in-2025)
- Despite the law, Grant Thornton found that only 24% of about 292k Polish postings include salary, and 7% give a specific figure. A Mar–May 2026 sample of 300 postings showed a similar rate. — [Grant Thornton PDF](https://grantthornton.pl/wp-content/uploads/2026/10/Przejrzystosc-wynagrodzen-ENG.pdf)
- **Contract type matters in Poland.** In the Just Join IT 2025 report, 48.7% of specialists were on B2B versus 45.5% on UoP (employment contract). Median pay was 18,900 PLN on B2B versus 15,000 PLN on UoP. — [Just Join IT salary report](https://justjoin.it/salary-report/work-modes); [N-iX summary](https://www.n-ix.com/news/n-ix-just-join-it-annual-it-market-report-for-poland-2025/)

### Inferences
- **Highest-value, low-gimmick: a "Screen-call answers" block,** typed as a drawing-set "Specification / General data" table. It sits on /cv and in the transmittal, or one tap from the hero. Fields:
  - Base location and timezone overlap, e.g. CET with UK and US East mornings
  - Work mode (remote, hybrid in a named city)
  - Contract forms accepted (B2B and/or UoP; a Poland-specific field that most international templates lack)
  - Work authorization (EU citizen: no sponsorship needed in the EU/EEA)
  - Notice period, or earliest start
  - Languages with CEFR levels
  - Role levels sought
  
  It answers the questions a recruiter must ask on a first call. It is not a commodity: most portfolios show only an "available" pill, which earlier reports already flag as going stale. Owner input is needed for every field.
- **Salary band: recommend against publishing one** for the Polish and EU market. Employers must now disclose ranges, so publishing first anchors negotiation for nothing. Optional exception: "Expectations shared on request" in the spec table. This is an inference, not legal advice.
- **"Recruiter brief" / forwardable one-screen summary.** Plausible but unproven. The best on-concept form is a "Sheet 0: Title sheet / Summary of work": a single URL (e.g. /brief) holding the CV top section, the logistics spec, 3 headline outcomes, and 2–3 named references, designed to survive a paste into Slack. Its OG card should show role, location, and status, which matters because the link may be forwarded without being opened. Overlap: /cv and print already exist. Make it a new view only if /cv is too long for a hiring manager's 30-second glance; otherwise add an anchor to /cv instead.
- **`?for=company` personalised links: likely a gimmick, with risks.** No evidence was found that they help. AI-tailored mirroring now triggers suspicion. A static site cannot keep unlisted variants private, and a wrong company name is an embarrassing failure. If done at all, the honest version is a short, hand-written "Why this role: 3 bullets" note sent in the email, not a URL parameter that rewrites the site.
- **Interview "talking points".** No evidence. The ECN/hindsight notices already cover most of the value. A lighter extra is "Questions I can go deep on" per case study, for example "ask me about X trade-off". This gives the hiring manager interview hooks and signals "taste + trust". It is opinion-level and low cost.
- **Scheduling link (Cal.com/Calendly).** Recruiters spend 38% of their time scheduling, which supports offering one. However, a booking link adds a third-party dependency and can read as presumptuous for cold outreach. Best placed as a secondary option in the transmittal ("15-min intro call"). Owner decision.

### Gaps
- No study tests role-tailored portfolio pages, per-company links, or recruiter modes against a control.
- No data on Polish notice-period norms from the sources found. The Just Join IT report did not surface notice-period data in search.
- The Muse article could not be fetched (403), so its six hiring-manager quotes are unverified beyond the snippet.

## 3. Uncommon, credible social proof

### Takeaway
In 2025–2026 the most persuasive proof is checkable proof. Hiring managers trust referrals ("someone who can vouch") above everything. Merged PRs to repos the candidate does not own, and named, linkable testimonials, are the closest public substitutes. Anonymous quotes and badge walls read as fake.

### Cited Findings
- Referrals and network are the strongest hiring signal. "You don't get your resume seen unless you know people who can vouch for you" (Big Tech TPM, Jul 2026). — [Pragmatic Engineer, Jul 2026](https://newsletter.pragmaticengineer.com/p/tech-jobs-market-in-2026-part-3-hiring)
- "References are still the best channel to hire from, in terms of quality" (EM, India, Oct 2025). — [Pragmatic Engineer, Oct 2025](https://newsletter.pragmaticengineer.com/p/state-of-the-tech-market-in-2025-hiring-managers)
- A testimonial with a full name and a LinkedIn link reads as verifiable. An anonymous "a peer said" reads as invented even when it is real. (Practitioner blog.) — [Slategit](https://slategit.com/blog/portfolio-social-proof-section-without-faang-logos)
- Place testimonials near the related project, not in a generic wall. (Practitioner/vendor blog; Fueler sells testimonial tooling.) — [Fueler](https://fueler.io/blog/how-to-add-testimonials-to-your-portfolio)
- Getting code accepted into someone else's project means passing a stranger's review, "the closest public proxy for working on a team". PR review threads show how a candidate handles feedback. Small, well-scoped fixes to established projects beat many trivial PRs, and typo PRs inflate counts. (Career blogs, 2025–2026.) — [DataTalks.Club](https://datatalks.club/podwiki/wiki/open-source-portfolio-evidence/); [earezki.com, Jul 2026](https://www.earezki.com/ai-news/2026-07-03-small-open-source-fixes-are-a-better-signal-than-a-big-portfolio-claim/); [daily.dev](https://daily.dev/blog/open-source-builds-trust-developer-hiring/)
- Claimed stats such as "3.7x more interview requests" and "87% of hiring managers value open source" are unsourced and should not be used. — [DEV](https://dev.to/johalputt/deep-dive-how-github-210-contributions-impact-2026-job-offers-4f6n); [daily.dev](https://daily.dev/blog/open-source-contributions-matter-hiring/) (flagged by search synthesis as unverifiable)
- Fake-candidate pressure is rising (Gartner forecast; Pragmatic Engineer anecdotes of proxy interviews and North Korean scammers). Identity verification is still rare on the employer side (7% use ID validation). — [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-07-31-gartner-survey-shows-just-26-percent-of-job-applicants-trust-ai-will-fairly-evaluate-them); [Pragmatic Engineer, Jul 2026](https://newsletter.pragmaticengineer.com/p/tech-jobs-market-in-2026-part-3-hiring); [Greenhouse](https://www.greenhouse.com/guidance/mitigate-rising-candidate-fraud-through-identity-verification)

### Inferences (feature ideas, in drawing-set idiom)
- **"Approvals / Checked by" block per case study.** A drawing's title block has DRAWN / CHECKED / APPROVED fields. Fill CHECKED with a named colleague or lead (name, role at the time, LinkedIn link) and a one-line, project-specific quote, with written permission. It is on-concept, uncommon, and directly addresses the "vouch" signal. It needs owner outreach and must not be fabricated.
- **"Referenced documents" table of external, checkable artefacts.** List merged PRs, issues, and review threads in repos the owner does not own, plus talks, published packages, and their download counts, each with a direct link and date. It reads like a drawing's "Reference drawings" list. The hiring-manager signal is "passed a stranger's review". Generate it at build time from a hand-curated list of URLs; do not auto-scrape contribution graphs, which can be padded.
- **Identity-consistency proof (anti-fake-candidate).** Add `rel="me"` links between the site, GitHub, LinkedIn, and Mastodon. Use GitHub's verified-domain or profile link back to the site. Optionally sign the build or commits (signed commits are already visible in the revision table if enabled) and publish a public key fingerprint in the colophon. Show "Same person: site ⇄ GitHub ⇄ LinkedIn" as a small cross-reference row. This is cheap, and its relevance rises with the 2026 fake-candidate concern. Benefit is inferred, not measured.
- **Short recorded walkthrough of the X-ray or one case study (60–120 s, captioned, opt-in, no autoplay).** It shows a real person's face and voice reasoning about their own work, which counters the "CVs are high-quality, but the people behind them are not" problem. No data supports it; some recruiters skip video. Mark it optional.
- **Avoid:** certificate/badge walls (commodity; verification links only matter for regulated certs such as cloud certifications with credential IDs), GitHub streak graphs, and anonymous testimonials.

### Gaps
- No 2025–2026 survey quantifies the effect of testimonials, signed references, or PR links on engineer interview rates. All evidence is practitioner opinion or qualitative hiring-manager quotes.
- No source evaluates `rel="me"` or identity-linking specifically as a hiring signal.

## 4. Presenting confidential/NDA client work convincingly

### Takeaway
Practice converges on one approach: check what the NDA actually permits, then show role, constraints, decisions, and scale or outcome in anonymised or ranged form. Use a category descriptor instead of the client name, get approval for any figures, and pair the client work with something publicly checkable. Never invent numbers.

### Cited Findings
- NDAs differ: some allow naming the client but not the details, others require anonymity. Treatment should follow the actual agreement. Typically shareable: problem, role, stack, approach, anonymised metrics. Off-limits: client name, code, real screenshots, proprietary logic. — [Fueler](https://www.fueler.io/blog/how-to-write-case-study-client-work-under-nda); [Slategit](https://slategit.com/blog/freelance-contractor-portfolio-client-work-showcase)
- Use a generic title that abstracts the identity (describe the client by category). For engineering work, show the principle or solution type rather than the client asset. — [Randstad AU](https://www.randstad.com.au/career-advice/career-tips/how-to-showcase-engineering-project-works-under-nda/); [GrabCAD (2015, OLD)](https://blog.grabcad.com/blog/2015/05/19/confidential-engineering-portfolio/)
- Options include asking the client for approval, negotiating a portfolio clause, password-protected case studies shared with employers, and live walkthroughs in interviews. — [vanschneider (older)](https://vanschneider.com/make-portfolio-work-cant-shared); [uxdesign.cc](https://uxdesign.cc/how-to-add-an-nda-project-to-your-portfolio-d2932684be01)
- Label client work clearly, e.g. "Client engagement (NDA)", and pair it with an open-source or personal project so reviewers also see readable code. — [Slategit](https://slategit.com/blog/freelance-contractor-portfolio-client-work-showcase)
- Senior-engineer framing hiring managers respond to: system, scale, before/after, your role (practitioner opinion). — [standout.work](https://standout.work/blog/portfolio-for-senior-software-engineers)
- Context: "Many people who look good on paper won't pass the screening call" (Oct 2025), so specificity that holds up when probed matters more than glossy claims. — [Pragmatic Engineer, Oct 2025](https://newsletter.pragmaticengineer.com/p/state-of-the-tech-market-in-2025-hiring-managers)

### Inferences (drawing-set idiom)
- **Use "classification" or "distribution" markings honestly.** Drawings carry distribution statements. Give each NDA case study a title-block row: `CLIENT: Tier-1 EU logistics operator (name withheld under NDA) · DISTRIBUTION: public summary; detail on request`. It is on-concept and signals professionalism rather than evasion.
- **"Redacted" figures done as engineering tolerances:**
  - Order-of-magnitude scale: "~10⁵ daily events", "team of 6", "3 countries".
  - Relative deltas: "p95 −40% ± 5%".
  - The measurement method: "measured via APM over 4 weeks".
  
  These connect to the existing "tolerances" idea. The point is credibility when probed in interview.
- **"Sanitised reproduction" figure.** Redraw the architecture with generic component names instead of screenshots. Walkthrough diagrams are already shipped, so this is a content guideline (apply them to NDA projects), not a new feature.
- **"Available for walkthrough under NDA" note, linking to the transmittal.** It makes the confidential depth an interview hook rather than a hole.
- **Pair each NDA project with one public, checkable artefact** in the same domain (a PR, a small open repo, a write-up). See the "Referenced documents" idea in section 3.
- **Avoid password-protected pages on a static site** unless real access control exists. Client-side "passwords" are not security, and a gated page adds recruiter friction.

### Gaps
- No engineering-specific (as opposed to UX) 2025–2026 study on how hiring managers rate anonymised case studies.
- The legal specifics of the owner's NDAs are unknown. Each project needs the owner's own check.

## 5. What makes hiring managers remember a site days later ("catchy" factor) and named praised examples

### Takeaway
No credible 2025–2026 source names engineer portfolios that recruiters specifically praised. "Top portfolios" listicles are vendor SEO. The hiring-side evidence says memorability comes from judgment and specificity ("taste + trust", depth that survives probing), not visual effects. A heavy-animation site is presented as slowing things down without improving hire rates.

### Cited Findings
- "The hardest thing to hire for has been taste + trust" (seed-stage tech lead, Jul 2026). — [Pragmatic Engineer, Jul 2026](https://newsletter.pragmaticengineer.com/p/tech-jobs-market-in-2026-part-3-hiring)
- Practitioner advice says custom or minimal designs outperform bootcamp templates, and heavy animation, scroll-jacking, and hero videos slow sites without improving hire rates. Specific work descriptions beat "passionate about everything". Stale content is worse than none. — [techinterview.org, Apr 2026](https://www.techinterview.org/post/3233474627/personal-website-portfolio-engineers/)
- 2026 guides say case studies should cover business context, constraints, alternative architectures considered, and trade-offs. (Vendor and career blogs; opinion.) — [foliox](https://foliox.me/portfolio-for/software-engineers); [portfolios.chat](https://www.portfolios.chat/best-software-engineer-portfolios)
- "Developer portfolio examples that got people hired" lists exist (e.g. linkfolio.cv, 2026), but they are vendor content and their hiring outcomes are unverified. — [linkfolio](https://linkfolio.cv/blog/developer-portfolio-examples-that-got-hired-2026)
- A NN/g study (2019, OLD, UX roles) found hiring managers rarely read portfolios word for word. — [Grigora summary](https://www.grigora.co/blog/do-recruiters-look-at-portfolio-websites/)

### Inferences
- The site's existing differentiators (X-ray, ECN notices, drawing-set identity) already cover the "memorable mechanic". The highest remaining memorability lever for recruiters is a single quotable line the hiring manager can repeat to colleagues. In drawing-set terms, that is a one-line "Design intent" statement per case study and on the brief: what the owner is unusually good at, in concrete terms. This is a writing task, not a feature.
- Another "repeatable" artefact is a verifiable claim the hiring manager can check in under 10 seconds, such as a linked merged PR, a named CHECKED-BY reference, or a measured before/after with its method. It is memorable because it is rare in a sea of AI-written CVs (inference from the trust-collapse evidence in section 1).

### Gaps
- No named, recruiter-praised engineer portfolios from 2025–2026 were found in credible sources. Earlier repo reports already cover design-community examples (Bernadou, Comeau, Rauno, etc.), which are not recruiter endorsements.

## 6. Language and locale: Poland, EU, bilingual EN/PL

### Takeaway
Evidence is weak and directional. English is the default for international and remote tech roles from Poland. Polish matters mainly for domestic-market roles and agencies. Poland-specific logistics (B2B vs UoP, pay-transparency law) are more distinctive and useful to show than a full bilingual site.

### Cited Findings
- International-role job boards in Poland are mostly in English and state an English level (often B2). The language split on Michael Page developer listings varies by category (e.g. 13 EN / 5 PL on one listing). — [Michael Page PL](https://www.michaelpage.pl/en/jobs/developer/poland); [englishjobs.pl](https://englishjobs.pl/jobs/developer?page=45); [Djinni](https://djinni.co/jobs/country-pol/?page=9)
- A Poland-focused IT recruiting agency says English levels in Poland are relatively high and checks English early. Recruiters for Polish-required roles screen for Polish. — [DevsData](https://devsdata.com/it-recruitment-agency-poland/); [DevsData template](https://devsdata.com/polish-recruiter-job-description-template/)
- International clients hiring in Poland are raising English expectations (secondary summary of the Just Join IT 2025 report; no figure given). — [N-iX](https://www.n-ix.com/news/n-ix-just-join-it-annual-it-market-report-for-poland-2025/)
- B2B is the slight majority contract form (48.7%) and is paid more at every seniority level. — [Just Join IT](https://justjoin.it/salary-report/work-modes)
- Pay transparency in recruitment has been law in Poland since 24 Dec 2025. Pay-gap reporting is drafted (Dec 2025 bill). — [Lewis Silkin](https://www.lewissilkin.com/insights/2025/12/19/poland-moves-ahead-with-pay-transparency); [Garrigues](https://www.garrigues.com/pl/en_GB/new/poland-takes-another-step-toward-pay-transparency-partial-implementation-pay-transparency)
- The junior market is tight: juniors compete for 4.79% of offers (Just Join IT 2025). — [N-iX summary](https://www.n-ix.com/news/n-ix-just-join-it-annual-it-market-report-for-poland-2025/)

### Inferences
- **Keep the site in English.** Add a **Polish CV variant** (/cv?lang=pl or /cv/pl generated from the same data, plus a PL PDF on print) rather than translating every case study. It serves Polish agencies and domestic employers at low maintenance cost. It is uncommon for an English portfolio to offer a same-data PL CV. An i18n split of the whole site doubles upkeep for a small audience.
- **Optional EU-specific extra: a GDPR consent clause** for Polish applications. Polish CVs conventionally include a clause consenting to data processing ("Wyrażam zgodę na przetwarzanie moich danych osobowych…"), but that is a convention recalled from training data and not verified here. Check its current necessity before adding.
- **Add the EU logistics fields from section 2 to the spec table:** EU work authorization, B2B/UoP, CET timezone. They differentiate for both EU and US/UK employers hiring remotely into the EU.

### Gaps
- No survey on bilingual portfolios or on Polish recruiters' language preferences for portfolio sites.
- The current status of the GDPR CV-clause convention under Polish practice was not verified in this research.
- No notice-period norms data was found (Polish UoP statutory notice periods exist, but were not sourced here).
