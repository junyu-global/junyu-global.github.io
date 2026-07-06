// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages user site. Swap to the real purchased domain once available.
const SITE_URL = 'https://junyu-global.github.io';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  vite: {
    // Cast: @tailwindcss/vite is typed against a different Vite version than the one
    // Astro bundles. Harmless at runtime; the cast quiets the type-only mismatch.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
