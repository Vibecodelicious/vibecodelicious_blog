import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://blog.vibecodelicio.us',
  markdown: {
    shikiConfig: {
      theme: 'rose-pine-moon',
      wrap: true,
    },
  },
});
