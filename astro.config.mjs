// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://themaros.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    // Keep CSS in files so the Content-Security-Policy in public/_headers
    // does not need 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Same reason: never inline small scripts or fonts.
    build: { assetsInlineLimit: 0 },
  },
});
