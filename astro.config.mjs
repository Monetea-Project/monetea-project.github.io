// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
// Default: GitHub Pages organisasi Monetea-Project (repo monetea-project.github.io → https://monetea-project.github.io/).
// Default: GitHub Pages organisasi monetea (repo monetea/monetea.github.io → https://monetea.github.io/).
// Kalau pindah ke domain sendiri, set SITE_URL=https://domainmu.com (BASE_PATH tetap /).
const SITE_URL = process.env.SITE_URL || 'https://monetea-project.github.io';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
