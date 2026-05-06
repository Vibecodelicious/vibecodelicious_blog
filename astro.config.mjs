import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vibecodelicious.dev',
  markdown: {
    shikiConfig: {
      theme: 'rose-pine-moon',
      wrap: true,
    },
  },
});
