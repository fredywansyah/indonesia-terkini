import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Ganti SITE_URL di Cloudflare Pages setelah domain aktif,
// contoh: https://indonesiaterkini.web.id
export default defineConfig({
  site: process.env.SITE_URL || 'https://indonesia-terkini.pages.dev',
  integrations: [sitemap()],
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
});
