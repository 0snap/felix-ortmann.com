import {load as parseYaml} from 'js-yaml';
import {langs, seasons, type Lang} from './i18n';

// content/*.yaml: shared by all languages; content/<lang>/*.yaml: texts per language
const files = import.meta.glob<string>('../../content/**/*.yaml', {query: '?raw', import: 'default', eager: true});
const load = <T>(name: string): T => {
  const raw = files[`../../content/${name}.yaml`];
  if (raw === undefined) throw new Error(`content/${name}.yaml is missing`);
  return parseYaml(raw) as T;
};

export type Paragraph = {title: string; text: string};
export type AboutMeData = {
  intro: string[];
  key: string;
  outro: string[];
  highlights: {text: string; bullets: string[]};
};
export type ContactData = {
  name: string; street: string; postCode: number; city: string; country: string; phone: string; mail: string; ustid: string;
};
// de: optional German name where it differs
type Localized = {name: string; de?: string};
export type StackItem = Localized & {icon?: string; concept?: boolean};
type JourneyData = {id: string; company: string; from: string; to?: string; open?: boolean; link?: string; icons: string[]};
type JourneyText = {jobTitle: string; note?: string; description: string[]};
export type JourneyEntry = JourneyData & JourneyText & {duration: string; startYear: number};

export const contact = load<ContactData>('contact');
const stackData = load<{current: (Localized & {items: StackItem[]})[]; also: string[]; earlier: string[]}>('stack');
const journeyData = load<{journey: JourneyData[]}>('journey').journey;

const season = (lang: Lang, value: string) => {
  const [s, year] = value.split(' ');
  if (!seasons[lang][s] || !/^\d{4}$/.test(year)) throw new Error(`content/journey.yaml: invalid season "${value}"`);
  return `${seasons[lang][s]} ${year}`;
};

const journey = (lang: Lang): JourneyEntry[] => {
  const texts = load<Record<string, JourneyText>>(`${lang}/journey`);
  const ids = journeyData.map((e) => e.id);
  const missing = ids.filter((id) => !texts[id]);
  const unknown = Object.keys(texts).filter((id) => !ids.includes(id));
  if (missing.length || unknown.length) {
    throw new Error(`content/${lang}/journey.yaml: missing [${missing.join(', ')}], unknown [${unknown.join(', ')}]`);
  }
  return journeyData.map((e) => ({
    ...e,
    ...texts[e.id],
    duration: [e.from, e.to].filter(Boolean).map((v) => season(lang, v!)).join(' &mdash; '),
    startYear: Number(e.from.split(' ')[1]),
  }));
};

const localize = <T extends Localized>(lang: Lang, x: T) => ({...x, name: (lang === 'de' && x.de) || x.name});

const build = (lang: Lang) => ({
  hero: load<{eyebrow: string; headline: string; lead: string; availability: string; cta: string; clients: string[]}>(`${lang}/hero`),
  services: load<{services: {title: string; text: string}[]}>(`${lang}/services`).services,
  approach: load<{headline: string; steps: {title: string; text: string}[]}>(`${lang}/approach`),
  cases: load<{cases: {client: string; title: string; year: string; text: string; result: string}[]}>(`${lang}/cases`).cases,
  stack: {
    ...stackData,
    current: stackData.current.map((g) => ({...localize(lang, g), items: g.items.map((i) => localize(lang, i))})),
  },
  aboutMe: load<AboutMeData>(`${lang}/about-me`),
  journey: journey(lang),
  imprint: load<{headline: string; contact_headline: string; paragraphs: Paragraph[]}>(`${lang}/imprint`),
  privacyPolicy: load<{headline: string; controller_headline: string; disclaimer: string[]; paragraphs: Paragraph[]}>(`${lang}/privacy-policy`),
});

// built once per language at module load, so a missing translation fails the build
const all = Object.fromEntries(langs.map((l) => [l, build(l)])) as Record<Lang, ReturnType<typeof build>>;
export const content = (lang: Lang) => all[lang];
