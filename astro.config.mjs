import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// TODO: replace USERNAME with your GitHub username.
// The repository must be named USERNAME.github.io for this address to work.
const SITE = 'https://USERNAME.github.io';

export default defineConfig({
  site: SITE,
  integrations: [mdx(), sitemap()],
  markdown: {
    // Markdown and MDX both go through remark/rehype so that $...$ and $$...$$
    // are typeset with KaTeX at build time (no JavaScript needed in the browser).
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { strict: false }]],
    }),
    shikiConfig: {
      // Code blocks are always dark cards, in both light and dark themes.
      theme: 'vitesse-dark',
      wrap: false,
    },
  },
});
