import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ygaafar.dev',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});
