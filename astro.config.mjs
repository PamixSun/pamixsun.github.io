import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://pamixsun.github.io',
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  redirects: {
    '/update/2015/08/31/roc-analysis-tool-with-delongs-method/': '/blog/roc-analysis-tool-with-delongs-method',
    '/update/2018/03/31/optic-disc-and-cup-localization/': '/blog/optic-disc-and-cup-localization',
    '/update/2018/06/05/deep-neural-network-architectures/': '/blog/deep-neural-network-architectures',
    '/update/2024/05/06/glaucoma-screening-demo/': '/blog/glaucoma-screening-demo',
  },
});
