// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://luigigrillo.com',
  output: 'static',
  trailingSlash: 'always',
  // CSS sempre in file separati: permette una Content-Security-Policy senza 'unsafe-inline'
  build: { inlineStylesheets: 'never' },
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en', 'fr', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'it', locales: { it: 'it-IT', en: 'en-GB', fr: 'fr', es: 'es' } },
      // L'archivio "Osservo" resta fuori dalla sitemap e dai motori di ricerca
      filter: (page) => !/\/(archivio|progetti|curriculum|contatti|en\/projects|en\/cv|en\/contact)\//.test(page),
    }),
  ],
});
