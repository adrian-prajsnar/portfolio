// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Served by GitHub Pages as a project site (.github/workflows/deploy.yml).
  // site + base drive canonical URLs, Open Graph tags, structured data and the
  // sitemap; internal links go through src/lib/url.ts so they respect base.
  site: 'https://adrian-prajsnar.github.io',
  base: '/portfolio',

  // Fonts are downloaded at build time and self-hosted. Swap families here and
  // the CSS variables in src/styles/global.css pick them up automatically.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-plex-sans',
      weights: ['400', '500', '600'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-plex-mono',
      weights: ['400', '500'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [mdx(), sitemap()],
});
