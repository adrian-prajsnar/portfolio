# Portfolio

Personal portfolio typeset as an engineering design document, built with [Astro](https://astro.build), Tailwind CSS, MDX and GSAP (Flip only, loaded on demand).
It is a fully static site, so it can be hosted for free on Vercel, Netlify, Cloudflare Pages or GitHub Pages.

The signature feature is **X-ray mode** (button in the header, or press `X`): the page redraws itself as an annotated blueprint showing the layout grid, which component renders each section, how much JavaScript it ships, the commit that last changed it, and a ledger of page weight and Web Vitals measured live in the visitor's browser. Link straight to it with `?xray`.

The document head opens with "Fig. 0 — Author", a line drawing of me with numbered balloons keyed to a parts list (`src/components/AuthorFigure.astro`, `AuthorParts.astro`, data in `src/lib/author.ts`); a balloon with my initials (`AuthorMark.astro`) then walks down the contents rail to the current section. On the first page of a browser tab, a short arrival (under 2 s, skipped by any input, off under reduced motion) plots the layout grid and sweeps one X-ray band across the head (`src/components/ArrivalScan.astro`, flag set in `BaseLayout.astro`). Case studies without a `cover` image open with a generated spec sheet instead.

Other drawing conventions the site follows:

- **Revisions** (footer): generated from Git. Every `feat:` commit becomes a lettered revision (A, B, C…), so the table needs no upkeep (`revisionHistory()` in `src/lib/git.ts`).
- **Decisions** (case studies): optional `decisions`, `hindsight` and `assistance` frontmatter fields render as numbered change notices (`src/components/ChangeNotices.astro`).
- **Contact** is a transmittal sheet with copy button, dated status, CV link, a generated `.vcf` card and a pre-filled request email (`src/components/Transmittal.astro`).
- **Print**: every page prints as an A4 drawing sheet with a frame and title block; `/cv/` is generated from the same data and prints to PDF.
- **Link previews**: `/og/*.png` cards are rendered at build time with Satori and resvg (`src/pages/og/`). Fonts for them live in `src/assets/og-fonts/` (OFL).
- **X-ray ledger** also shows JS and page budgets, prerender status and automated accessibility counts; a crosshair with grid coordinates follows the mouse in X-ray mode.
- **404** is a superseded sheet that suggests the closest existing page.

## Commands

| Command        | Action                                     |
| :------------- | :----------------------------------------- |
| `pnpm install` | Install dependencies                       |
| `pnpm dev`     | Start the dev server at `localhost:4321`   |
| `pnpm build`   | Build the production site to `./dist/`     |
| `pnpm preview` | Preview the production build locally       |

## Customising

| What                                            | Where                                  |
| :---------------------------------------------- | :------------------------------------- |
| Name, abstract, profile, experience, contact    | `src/config/site.ts`                   |
| Projects (one MDX file per project)             | `src/content/projects/`                |
| Project fields, validation and map domains      | `src/content.config.ts`                |
| Colours: paper, ink and blueprint palettes      | `src/styles/global.css` (top of file)  |
| Fonts and domain                                | `astro.config.mjs`                     |
| Source links in X-ray mode                      | `sourceRepo` in `src/config/site.ts`   |

Source material about me (profiles, publishing rules such as which clients must stay unnamed) lives in `private/profile.md`, which is git-ignored.

X-ray reads commit hashes from Git at build time. Until the project is a Git repository with commits, revision fields are left out.

### Adding a project

Create `src/content/projects/my-project.mdx`:

```mdx
---
title: My Project
summary: What I did, in one sentence.        # TL;DR "What I did"
problem: The problem, in one sentence.      # index column + TL;DR
outcome: The measurable result.             # index column + TL;DR
year: 2026
role: Full-stack engineer
domain: Product        # one of projectDomains in src/content.config.ts
stack: [TypeScript, React]
links:
  live: https://example.com
  repo: https://github.com/you/my-project
cover: ./my-project.png   # optional, relative to this file
coverAlt: Screenshot of the dashboard
---

## Context
...
```

Every `##` heading becomes a numbered section in the case study's contents. The build fails if a required field is missing.

### Case-study components

Import them at the top of an MDX file:

```mdx
import Note from '../../components/doc/Note.astro';
import Walkthrough from '../../components/doc/Walkthrough.astro';
import Step from '../../components/doc/Step.astro';

<Note label="Scope">A sidenote, shown in the margin on wide screens.</Note>

<Walkthrough
  title="Event pipeline"
  nodes={[{ id: 'api', label: 'API', x: 80, y: 60, step: 1 }, { id: 'db', label: 'Database', x: 260, y: 60, step: 2, highlight: true }]}
  edges={[{ from: 'api', to: 'db', step: 2, label: 'writes' }]}
>
  <Step n={1} title="Start with the API">Explanation…</Step>
  <Step n={2} title="Then the database">Explanation…</Step>
</Walkthrough>
```

The diagram canvas is 400 × 260; node `x`/`y` are centres. Each part appears when the reader reaches its step. Without JavaScript or with reduced motion, the whole diagram is shown.

`src/content/projects/weighway.mdx` shows every component in use.
