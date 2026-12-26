import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vicstudio.github.io',
  base: '/website/',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
