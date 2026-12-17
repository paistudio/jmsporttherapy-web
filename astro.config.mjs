import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jmsporttherapy.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
});
