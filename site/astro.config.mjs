import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import data from './generated.json' with { type: 'json' };

export default defineConfig({
  site: 'https://testableuniverse.com',
  redirects: { '/': '/en/' },
  integrations: [starlight({
    title: data.project.name,
    description: data.project.tagline.en,
    defaultLocale: 'en',
    locales: Object.fromEntries(Object.entries(data.languages).map(([lang, label]) => [lang, { label, lang }])),
    pagefind: false,
    favicon: '/orbit.svg',
    tableOfContents: false,
    pagination: false,
    components: {
      Head: './src/Head.astro',
      Header: './src/Header.astro',
      MarkdownContent: './src/Slot.astro',
      ThemeProvider: './src/Slot.astro',
      Footer: './src/Footer.astro',
    },
    customCss: ['./src/style.css'],
  })],
});
