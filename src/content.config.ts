import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Rows of the project map, top to bottom. Rename or add domains freely. */
export const projectDomains = ['Personal', 'Hospitality', 'Banking', 'B2B'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** TL;DR "What I did", also used as the SEO description. */
      summary: z.string(),
      /** TL;DR "Problem" and the index column of the same name. One sentence. */
      problem: z.string(),
      /** TL;DR "Result" and the index column of the same name. Prefer a measurable outcome. */
      outcome: z.string(),
      year: z.number().int(),
      role: z.string(),
      domain: z.enum(projectDomains),
      status: z.enum(['Shipped', 'In production', 'In progress', 'Archived']).default('Shipped'),
      /** Shown in the case-study header, e.g. "GuestSage" or "Personal project". */
      context: z.string(),
      stack: z.array(z.string()).min(1),
      links: z
        .object({
          live: z.url().optional(),
          repo: z.url().optional(),
        })
        .default({}),
      /** Breaks ties between projects of the same year; lower comes first. */
      order: z.number().default(100),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Colour of the index swatch and generated cover when there is no image. Any CSS colour. */
      tint: z.string().default('oklch(0.64 0.2 40)'),
      draft: z.boolean().default(false),
      /**
       * Decision log, shown as numbered change notices after the case study.
       * Only record what really happened; the rejected option and constraint are optional.
       */
      decisions: z
        .array(
          z.object({
            decision: z.string(),
            why: z.string(),
            rejected: z.string().optional(),
            constraint: z.string().optional(),
          }),
        )
        .default([]),
      /** What I would change now, in a sentence or two. */
      hindsight: z.string().optional(),
      /** How tools, including AI, were used on this project. */
      assistance: z.string().optional(),
    }),
});

export const collections = { projects };
