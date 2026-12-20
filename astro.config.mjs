import { defineConfig } from 'astro/config';

// Set SITE and BASE for GitHub Pages:
// user site (username.github.io repo): base '/'
// project site (any other repo name): base '/<repo-name>'
export default defineConfig({
  site: process.env.SITE || 'https://example.github.io',
  base: process.env.BASE || '/',
});
