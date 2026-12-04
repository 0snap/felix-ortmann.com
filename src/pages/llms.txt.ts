// llms.txt (https://llmstxt.org): plain-markdown summary of the site for LLMs, built from the same content as the page.
import {content} from '../lib/content';
import {routes} from '../lib/i18n';
import {site} from '../lib/site';

const {cases, hero, journey, services, stack} = content('en');

// durations contain the HTML entity &mdash;
const duration = (d: string) => d.replaceAll('&mdash;', '–');

export const GET = () => {
  const text = [
    '# Felix Ortmann',
    '',
    `> ${hero.headline} ${hero.lead}`,
    '',
    `${hero.eyebrow}. ${hero.availability}.`,
    '',
    `German version: ${site.url}${routes.home.de}`,
    '',
    '## Services',
    ...services.map((s) => `- **${s.title}**: ${s.text}`),
    '',
    '## Selected work',
    ...cases.map((c) => `- **${c.client} – ${c.title}** (${c.year}): ${c.text} Result: ${c.result}`),
    '',
    '## Current stack',
    ...stack.current.map((g) => `- ${g.name}: ${g.items.map((i) => i.name).join(', ')}`),
    `- Also: ${stack.also.join(', ')}`,
    `- Earlier (not in active use): ${stack.earlier.join(', ')}`,
    '',
    '## Journey',
    ...journey.map((e) => `- ${duration(e.duration)}: ${e.company}${e.note ? ` (${e.note})` : ''} – ${e.jobTitle}`),
    '',
    '## Contact',
    `- [Website contact section](${site.url}/#contact)`,
    `- [LinkedIn](${site.linkedin})`,
    `- [Malt](${site.malt})`,
    `- [freelancermap](${site.freelancermap})`,
    '',
  ].join('\n');
  return new Response(text, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
};
