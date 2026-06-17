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
        {
          label: 'Reference',
          items: [
            { label: 'Supported languages', slug: 'api/supported-languages' },
            { label: 'Annotations', slug: 'api/proof-annotations' },
            { label: 'Helpers', slug: 'api/helpers' },
            { label: 'Models', slug: 'api/model' },
            { label: 'String modes', slug: 'api/string-modes' },
            { label: 'Contracts', slug: 'api/contracts' },
            { label: 'Plugin configuration', slug: 'api/plugin-properties' },
          ],
        },
        { label: 'Examples', slug: 'examples' },
        {
          label: 'Performance',
          items: [
            { label: 'Profiling', slug: 'performance/profiling' },
            { label: 'Unwinding', slug: 'performance/unwinding' },
            { label: 'Domain splitting', slug: 'performance/domain-splitting' },
            { label: 'Sharding', slug: 'performance/sharding' },
            { label: 'External solver', slug: 'performance/external-solver' },
          ],
        },
      ],
    }),
  ],
});
