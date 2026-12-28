import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://munkyc.dev',
  trailingSlash: 'always', // Bear Blog served every page with one, so old links keep working
  build: { assets: 'assets' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/admin/') })],
});
