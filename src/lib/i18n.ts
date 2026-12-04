// UI strings and routes per language; page content lives in content/<lang>/*.yaml
export const langs = ['en', 'de'] as const;
export type Lang = (typeof langs)[number];

export const getLang = (astro: {currentLocale?: string}): Lang => (astro.currentLocale === 'de' ? 'de' : 'en');

export const routes = {
  home: {en: '/', de: '/de/'},
  imprint: {en: '/imprint/', de: '/de/impressum/'},
  privacy: {en: '/privacy-policy/', de: '/de/datenschutz/'},
} satisfies Record<string, Record<Lang, string>>;

// the same page in every language, or null for pages that exist in one language only (404)
export const alternates = (pathname: string): Record<Lang, string> | null =>
  Object.values(routes).find((r) => Object.values(r).includes(pathname)) ?? null;

export const seasons: Record<Lang, Record<string, string>> = {
  en: {spring: 'Spring', summer: 'Summer', fall: 'Fall', winter: 'Winter'},
  de: {spring: 'Frühjahr', summer: 'Sommer', fall: 'Herbst', winter: 'Winter'},
};

const en = {
  title: 'Felix Ortmann – Sovereign Cloud & Kubernetes Platforms',
  description: 'Freelance senior DevOps & platform engineer from Hamburg, remote across the EU. Kubernetes platforms on STACKIT and Scaleway: GitOps, multi-tenancy, FinOps, migrations and architecture reviews.',
  ogImageAlt: 'Felix Ortmann – Sovereign cloud & Kubernetes platforms on STACKIT and Scaleway',
  skipLink: 'Skip to content',
  navLabel: 'Main',
  nav: {services: 'Services', work: 'Work', stack: 'Stack', journey: 'Journey', contact: 'Contact'},
  darkMode: 'Dark mode',
  otherLang: {code: 'de', label: 'Deutsche Version'},
  workedWith: 'Worked with',
  certified: 'Scaleway certified',
  services: {eyebrow: 'Services', headline: 'What I do'},
  cases: {eyebrow: 'Selected work', headline: 'Recent projects'},
  stack: {eyebrow: 'Stack', headline: 'Current stack', also: 'Also', earlier: 'Earlier'},
  journey: {eyebrow: 'Journey', headline: "Where I've worked", earlier: 'Earlier'},
  about: {eyebrow: 'About', headline: 'About me'},
  contact: {eyebrow: 'Contact', headline: 'Have a project or a role in mind?'},
  contactBlock: {phone: 'Phone', email: 'Email', vat: 'VAT ID pursuant to § 27a UStG'},
  footer: {label: 'Legal', imprint: 'Imprint', privacy: 'Privacy Policy'},
};

// typed as en so a missing or extra key fails the type check
const de: typeof en = {
  title: 'Felix Ortmann – Souveräne Cloud- & Kubernetes-Plattformen',
  description: 'Freiberuflicher Senior DevOps & Platform Engineer aus Hamburg, remote in der ganzen EU. Kubernetes-Plattformen auf STACKIT und Scaleway: GitOps, Multi-Tenancy, FinOps, Migrationen und Architektur-Reviews.',
  ogImageAlt: 'Felix Ortmann – Sovereign cloud & Kubernetes platforms on STACKIT and Scaleway',
  skipLink: 'Zum Inhalt springen',
  navLabel: 'Hauptnavigation',
  nav: {services: 'Leistungen', work: 'Projekte', stack: 'Stack', journey: 'Werdegang', contact: 'Kontakt'},
  darkMode: 'Dunkelmodus',
  otherLang: {code: 'en', label: 'English version'},
  workedWith: 'Referenzen',
  certified: 'Scaleway-zertifiziert',
  services: {eyebrow: 'Services', headline: 'Leistungen'},
  cases: {eyebrow: 'Ausgewählte Projekte', headline: 'Aktuelle Projekte'},
  stack: {eyebrow: 'Stack', headline: 'Aktueller Stack', also: 'Außerdem', earlier: 'Früher'},
  journey: {eyebrow: 'Werdegang', headline: 'Stationen', earlier: 'Früher'},
  about: {eyebrow: 'Profil', headline: 'Über mich'},
  contact: {eyebrow: 'Kontakt', headline: 'Sie planen ein Projekt oder suchen Verstärkung?'},
  contactBlock: {phone: 'Telefon', email: 'E-Mail', vat: 'Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG'},
  footer: {label: 'Rechtliches', imprint: 'Impressum', privacy: 'Datenschutz'},
};

export const t = (lang: Lang) => ({en, de})[lang];
