// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project-page settings.
  // Repo is bmc4j/docs, served at https://bmc4j.github.io/docs/
  site: 'https://bmc4j.github.io',
  base: '/docs',
  integrations: [
    starlight({
      title: 'bmc4j',
      description:
        'Bounded model checking verification for Kotlin and Java.',
      logo: {
        // The wordmark already contains "bmc4j", so it replaces the title text.
        src: './src/assets/logo.svg',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/bmc4j/bmc4j',
        },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Introduction', slug: 'index' },
            { label: 'How it works', slug: 'how-it-works' },
            { label: 'Your First Proofs', slug: 'first-proofs' },
          ],
        },
        { label: 'Examples', slug: 'examples' },
      ],
    }),
  ],
});
