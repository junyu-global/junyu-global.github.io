// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages user site. Swap to the real purchased domain once available.
const SITE_URL = 'https://junyu-global.github.io';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // English is the default (served at root); Chinese lives under /zh/.
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', zh: 'zh-CN' },
      },
    }),
  ],
  vite: {
    // Cast: @tailwindcss/vite is typed against a different Vite version than the one
    // Astro bundles. Harmless at runtime; the cast quiets the type-only mismatch.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
