import {defineConfig} from 'astro/config';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://felix-ortmann.com',
  integrations: [icon()],
  // English at /, German at /de/
  i18n: {locales: ['en', 'de'], defaultLocale: 'en', routing: {prefixDefaultLocale: false}},
});
