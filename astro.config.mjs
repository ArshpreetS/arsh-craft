// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the real domain once deployed (keep in sync with src/data/site.ts).
  site: 'https://arsh-craft.vercel.app',
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});