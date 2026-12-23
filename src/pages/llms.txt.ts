import type { APIRoute } from 'astro';
import { GAMES, storeOut, type Game, type Store } from '../data/games';
import { SITE, formatDate } from '../data/site';

/** The site in plain text for chatbots (llmstxt.org), made from the games' own data so that
 *  a release, a store or a date is only ever changed in games.ts. */

/** Facts the line already says in other words, or that are the same for every game. */
const SAID = ['Genre', 'Platform', 'Platforms', 'Release', 'Steam release', 'Developer'];

const list = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items.join(''));
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

const storeText = (s: Store) => {
  if (s.kind === 'appstore') return `the [App Store](${s.url})`;
  if (s.kind === 'googleplay') return `[Google Play](${s.url})`;
  const day = s.release instanceof Date ? s.release : s.since;
  return `[Steam](${s.url}) (Windows${day ? `, ${storeOut(s) ? 'since' : 'on'} ${formatDate(day, 'en')}` : ''})`;
};

const gameLine = (g: Game) => {
  const web = g.stores.find((s) => s.kind === 'web');
  const stores = g.stores.filter((s) => s.kind !== 'web');
  const out = stores.filter((s) => storeOut(s)).map(storeText);
  const coming = stores.filter((s) => !storeOut(s)).map(storeText);
  const parts = [
    g.genre.en,
    g.pitch.en,
    g.llmsNote,
    ...g.facts.en.filter((f) => !SAID.includes(f.label)).map((f) => `${f.label}: ${f.value}`),
    web && `Plays in the browser at ${web.url}`,
    out.length > 0 && `Out now on ${list(out)}`,
    coming.length > 0 && `Coming soon to ${list(coming)}`,
    g.comingSoon?.en,
  ].filter((p): p is string => !!p);
  return `- [${g.name}](${SITE.url}/games/${g.slug}/): ${parts.map(sentence).join(' ')}`;
};

export const GET: APIRoute = () => {
  const link = (name: string, path: string, more = '') => `- [${name}](${SITE.url}${path})${more}`;
  const text = `# ${SITE.name}

> ${SITE.legalName} is a small game studio in ${SITE.city}, Sweden, founded in ${SITE.founded}. Its games are ${list(GAMES.map((g) => g.name))}.

## Games

${GAMES.map(gameLine).join('\n')}
${link('Other work', '/games/other-work/', ': learning apps for Swedish schools made with Alfamax (Skattjakten, AHA - en eller ett?).')}

## Studio

${link('About and contact', '/about/')}
${link('News', '/news/', ` ([RSS](${SITE.url}/news/rss.xml))`)}
${link('Press kit', '/press/')}
${link('Unity tools', '/tools/', ': SpriteForge, a 3D to 2D sprite sheet baker on the Unity Asset Store.')}

## Legal

${link('Privacy policy', '/privacy/')}
${link('Terms of use', '/terms/')}
${link('Privacy notice for the games', '/games/privacy/')}
${link('Terms of sale for the games', '/games/terms/')}

Company: ${SITE.legalName}, org. nr ${SITE.orgNumber}, ${SITE.street}, ${SITE.postalCode} ${SITE.city}, Sweden. Email: ${SITE.email}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
