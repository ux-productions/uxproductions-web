import type { ImageMetadata } from 'astro';
import { robotOnSteam, type Lang } from './site';

import robotHero from '../assets/robot/hero.jpg';
import robotCard from '../assets/robot/card-art.jpg';
import robotLogo from '../assets/robot/logo.png';
import robotIcon from '../assets/robot/icon.png';
import robotTrailerPoster from '../assets/robot/trailer-poster.jpg';
import robotHalloweenPoster from '../assets/robot/halloween-poster.jpg';
import robot01 from '../assets/robot/01_hero.jpg';
import robot02 from '../assets/robot/02_programming.jpg';
import robot03 from '../assets/robot/03_workshop.jpg';
import robot04 from '../assets/robot/04_clockwork.jpg';
import robot05 from '../assets/robot/05_frost.jpg';
import robot06 from '../assets/robot/06_race.jpg';
import robot07 from '../assets/robot/07_worlds.jpg';
import robot08 from '../assets/robot/08_results.jpg';
import murderHero from '../assets/murder/hero.jpg';
import murderIcon from '../assets/murder/icon.png';
import murder01 from '../assets/murder/01-role-reveal.jpg';
import murder02 from '../assets/murder/02-night.jpg';
import murder03 from '../assets/murder/03-day.jpg';
import murder04 from '../assets/murder/04-dawn.jpg';
import murder05 from '../assets/murder/05-gameover.jpg';
import murder06 from '../assets/murder/06-lobby.jpg';
import raceHero from '../assets/race/harbour-street-night.jpg';
import raceCoast from '../assets/race/caldera.jpg';
import racePitch from '../assets/race/07-crossfield.jpg';
import raceSea from '../assets/race/06-caldera.jpg';
import raceIcon from '../assets/race/icon.png';
import race01 from '../assets/race/01-breaker-bay.jpg';
import race02 from '../assets/race/02-switchback-nocturne.jpg';
import race03 from '../assets/race/03-fallow-pines.jpg';
import race04 from '../assets/race/04-ladder.jpg';
import race05 from '../assets/race/05-lobby.jpg';
import partHero from '../assets/part/hero.jpg';
import partCard from '../assets/part/card-art.jpg';
import partLogo from '../assets/part/logo-dark.svg';
import partIcon from '../assets/part/icon.png';
import partGameplayPoster from '../assets/part/gameplay-poster.jpg';
import partTrailerPoster from '../assets/part/trailer-poster.jpg';
import part08 from '../assets/part/08-engine-runs.jpg';
import part09 from '../assets/part/09-engine-workshop.jpg';
import part10 from '../assets/part/10-title-screen.jpg';
import part11 from '../assets/part/11-lathe-cylinder.jpg';
import part12 from '../assets/part/12-flip-the-part.jpg';
import part13 from '../assets/part/13-workshop.jpg';
import questHero from '../assets/quest/hero.jpg';
import questCard from '../assets/quest/card-art.jpg';
import questLogo from '../assets/quest/logo.png';
import questIcon from '../assets/quest/icon.png';
import questTrailerPoster from '../assets/quest/trailer-poster-1-3.png';
// The 1.3 look (the store's five screenshots, English): pixel art, kept as PNG.
import quest01 from '../assets/quest/1-3-01-tavern.png';
import quest02 from '../assets/quest/1-3-02-sailing-map.png';
import quest03 from '../assets/quest/1-3-03-lantern-rock.png';
import quest04 from '../assets/quest/1-3-04-duel.png';
import quest05 from '../assets/quest/1-3-05-hoard.png';
import fightHero from '../assets/fight/hero.jpg';
import fightCard from '../assets/fight/card-art.jpg';
import fightLogo from '../assets/fight/logo.png';
import fightIcon from '../assets/fight/icon.png';
import fightTrailerPoster from '../assets/fight/trailer-poster.jpg';
import fight03 from '../assets/fight/03-wolves.jpg';
import fightShip from '../assets/fight/12-pirate-ship.png';
import fight08 from '../assets/fight/08-eight-fighters.jpg';
import fight09 from '../assets/fight/09-desert-giant.jpg';
import fight10 from '../assets/fight/10-adventure-map.jpg';
import fight11 from '../assets/fight/11-castle.jpg';

type L<T = string> = Record<Lang, T>;

export interface Shot {
  src: ImageMetadata;
  alt: L;
}

export interface Store {
  kind: 'steam' | 'appstore' | 'googleplay' | 'web';
  url: string;
  /** A Steam page that is up before the game is out: its button says Wishlist until this
   *  moment, then Buy ('tba' while there is no date). Leave it out for a game that is out. */
  release?: Date | 'tba';
  /** Free to play on this store: once out, Steam's button says Play free instead of Buy. */
  free?: boolean;
}

/** Whether a store sells the game yet (a Steam page before its release only takes wishlists). */
export const storeOut = (s: Store, now = new Date()) => !s.release || (s.release !== 'tba' && now >= s.release);

export interface Video {
  file: string;
  poster: ImageMetadata;
  title: L;
  description: string;
  seconds: number;
  uploaded: string;
  /** The file's frame size, when it is not 1280x720. */
  size?: string;
  /** A stretch of play in one take rather than a cut trailer. */
  gameplay?: boolean;
}

export interface Game {
  slug: string;
  name: string;
  shortName: string;
  /** Store subtitle: the genre in a few words. */
  genre: L;
  /** The genre in two or three words, for tight spots like the front page spines. */
  genreShort: L;
  /** One concrete fact about the game, read at a glance: the number and its unit together
   *  (`value` + `unit`: "4–20 players") with a few words more (`detail`) on the front page
   *  spines and phone tiles; `label` is the whole phrase after the number, for the studio facts. */
  stat: { value: string; unit: L; detail: L; label: L };
  tagline: L;
  /** One line for cards. */
  pitch: L;
  /** Meta description: 140-160 characters. */
  metaDescription: L;
  intro: L<string[]>;
  features: L<{ title: string; text: string }[]>;
  facts: L<{ label: string; value: string }[]>;
  faq: L<{ q: string; a: string }[]>;
  platforms: string[];
  /** Empty while the game is not out: `comingSoon` then stands where the store buttons would. */
  stores: Store[];
  /** A game that is announced but not out yet: where it is coming, in a few words. */
  comingSoon?: L;
  website?: string;
  /** The game's own art without its name: its page's hero, and the picture on its card
   *  (games index, 404, press index), which sets the name itself under it. */
  hero: ImageMetadata;
  /** A 16:9 crop for the card, where the hero is too wide to fill one (the Robot's
   *  panorama): framed for the card, and sharp at the card's size. */
  card?: ImageMetadata;
  /** The game's app icon, as players see it on their phones and in the stores (square, unrounded). */
  icon: ImageMetadata;
  logo?: ImageMetadata;
  shots: Shot[];
  shotsPortrait?: boolean;
  videos: Video[];
  theme: 'robot' | 'murder' | 'race' | 'part' | 'quest' | 'fight';
  schema: {
    genre: string[];
    playMode: string[];
    gamePlatform: string[];
    operatingSystem: string;
    numberOfPlayers?: { min: number; max: number };
    alternateName?: string;
    datePublished?: string;
  };
}

/** A platform's name in a language ('Browser' is 'Webbläsare' in Swedish). */
export const platformLabel = (platform: string, lang: Lang) => (lang === 'sv' && platform === 'Browser' ? 'Webbläsare' : platform);

// The Robot's Steam release in the words of the build's day: before it, "comes out"; after, "came out".
const robotOut = robotOnSteam();

export const ROBOT: Game = {
  slug: 'the-perfect-robot',
  name: 'The Perfect Robot',
  shortName: 'Robot',
  genre: { en: 'Programming puzzles and races', sv: 'Programmeringspussel och race' },
  // The soft hyphen lets the long Swedish word break on the narrowest spines.
  genreShort: { en: 'Programming puzzles', sv: 'Programmerings­pussel' },
  stat: {
    value: '57',
    unit: { en: 'levels', sv: 'banor' },
    detail: { en: 'hand-made, in six worlds', sv: 'handgjorda, i sex världar' },
    label: { en: 'hand-made levels in six worlds', sv: 'handgjorda banor i sex världar' },
  },
  tagline: {
    en: "Your robot does exactly what you tell it. That's the problem.",
    sv: 'Din robot gör exakt det du säger åt den. Det är det som är problemet.',
  },
  pitch: {
    en: 'Program your robot four cards at a time. 57 hand-made levels in six worlds.',
    sv: 'Programmera din robot fyra kort i taget. 57 handgjorda banor i sex världar.',
  },
  metaDescription: {
    en: 'The Perfect Robot is a programming puzzle game: four move cards, one literal-minded robot, 57 hand-made levels in six worlds. On Steam, iOS and Android.',
    sv: 'The Perfect Robot är ett programmeringspussel: fyra rörelsekort, en robot som gör exakt som du säger och 57 handgjorda banor i sex världar. Steam, iOS, Android.',
  },
  intro: {
    en: [
      'Lay down four move cards, press EXECUTE, and watch your robot carry them out to the letter across conveyor belts, spinning gears, ice and lasers. One wrong card and it rolls straight off the edge. Get every card right and it is perfect.',
      'Every level is built by hand around one idea, with a par to beat and three stars for a perfect run. When a puzzle has you stuck, a hint spells out the next card from where your robot stands.',
    ],
    sv: [
      'Lägg fyra rörelsekort, tryck på EXECUTE och se roboten följa dem till punkt och pricka över rullband, kugghjul, is och lasrar. Ett fel kort och den rullar rakt över kanten. Lägg alla kort rätt och det blir perfekt.',
      'Varje bana är handgjord kring en idé, med ett par att slå och tre stjärnor för en perfekt runda. Sitter du fast visar en ledtråd nästa kort från där roboten står.',
    ],
  },
  features: {
    en: [
      { title: 'Tutorial', text: 'One new idea per level, from the first FWD card to rival robots.' },
      { title: 'Workshop', text: 'Solo puzzles with a fixed hand of cards, and crates to push into place.' },
      { title: 'Clockwork', text: 'Turntables, and a lever that turns every machine on the board round.' },
      { title: 'Frost', text: 'Ice slides you on until something stops you, and thin ice holds only once.' },
      { title: 'Sky Rally', text: 'Race rival robots across floating islands, and they shoot back.' },
      { title: 'Halloween', text: 'Ghosts scare your robot round and crypts carry it across the board.' },
    ],
    sv: [
      { title: 'Tutorial', text: 'En ny idé per bana, från det första FWD-kortet till rivaliserande robotar.' },
      { title: 'Workshop', text: 'Pussel med en fast hand kort, och lådor att skjuta på plats.' },
      { title: 'Clockwork', text: 'Vridskivor, och en spak som vänder alla maskiner på banan.' },
      { title: 'Frost', text: 'Isen låter dig glida tills något stoppar dig, och tunn is håller bara en gång.' },
      { title: 'Sky Rally', text: 'Tävla mot andra robotar över svävande öar, och de skjuter tillbaka.' },
      { title: 'Halloween', text: 'Spöken skrämmer din robot att vända om och kryptor bär den över banan.' },
    ],
  },
  facts: {
    en: [
      { label: 'Genre', value: 'Programming puzzle, racing' },
      { label: 'Platforms', value: 'Windows (Steam), iOS, Android' },
      { label: 'Content', value: '57 hand-made levels in six worlds' },
      { label: 'Modes', value: 'Campaign, Quick Game against bots, online with friends' },
      { label: 'Controls', value: 'Touch, mouse and keyboard, controller' },
      { label: 'Steam release', value: '22 October 2026' },
      { label: 'Formerly', value: 'Tiny Treads' },
      { label: 'Developer', value: 'UX Productions, Sweden' },
    ],
    sv: [
      { label: 'Genre', value: 'Programmeringspussel, racing' },
      { label: 'Plattformar', value: 'Windows (Steam), iOS, Android' },
      { label: 'Innehåll', value: '57 handgjorda banor i sex världar' },
      { label: 'Spellägen', value: 'Kampanj, Quick Game mot bottar, online med vänner' },
      { label: 'Styrning', value: 'Pekskärm, mus och tangentbord, handkontroll' },
      { label: robotOut ? 'Släpptes på Steam' : 'Släpps på Steam', value: '22 oktober 2026' },
      { label: 'Hette tidigare', value: 'Tiny Treads' },
      { label: 'Utvecklare', value: 'UX Productions, Sverige' },
    ],
  },
  faq: {
    en: [
      { q: 'Do I need to know how to code?', a: 'No. You program with six move cards: forward, two forward, back, turn left, turn right and wait. The puzzle is in the order you lay them down.' },
      robotOut
        ? { q: 'Is it on Steam?', a: 'Yes. The Perfect Robot came out on Steam on 22 October 2026. It is also on iOS and Android.' }
        : { q: 'When is it out on Steam?', a: 'The Perfect Robot comes out on Steam on 22 October 2026. It is already out on iOS and Android.' },
      { q: 'Can I play with friends?', a: 'Yes. Race or battle friends online, or take on robot rivals in Quick Game.' },
      { q: 'Is this the game that was called Tiny Treads?', a: 'Yes. Tiny Treads became The Perfect Robot with version 2.0 in 2026, with new worlds, new levels and a new look. Your progress carried over.' },
      { q: 'Does it have ads or a subscription?', a: 'No. There are no ads, no subscription and no accounts.' },
    ],
    sv: [
      { q: 'Måste jag kunna programmera?', a: 'Nej. Du programmerar med sex rörelsekort: framåt, två framåt, bakåt, vänd vänster, vänd höger och vänta. Pusslet ligger i ordningen du lägger dem i.' },
      robotOut
        ? { q: 'Finns det på Steam?', a: 'Ja. The Perfect Robot släpptes på Steam den 22 oktober 2026. Det finns också på iOS och Android.' }
        : { q: 'När kommer det på Steam?', a: 'The Perfect Robot släpps på Steam den 22 oktober 2026. Det finns redan på iOS och Android.' },
      { q: 'Kan jag spela med vänner?', a: 'Ja. Tävla eller slåss mot vänner online, eller möt robotrivaler i Quick Game.' },
      { q: 'Är det här spelet som hette Tiny Treads?', a: 'Ja. Tiny Treads blev The Perfect Robot med version 2.0 under 2026, med nya världar, nya banor och nytt utseende. Dina framsteg följde med.' },
      { q: 'Finns det reklam eller prenumeration?', a: 'Nej. Ingen reklam, ingen prenumeration och inga konton.' },
    ],
  },
  platforms: ['Steam', 'iOS', 'Android'],
  stores: [
    { kind: 'steam', url: 'https://store.steampowered.com/app/4367790/The_Perfect_Robot/' },
    { kind: 'appstore', url: 'https://apps.apple.com/app/id6756526074' },
    { kind: 'googleplay', url: 'https://play.google.com/store/apps/details?id=se.uxproductions.tinytreads' },
  ],
  hero: robotHero,
  card: robotCard,
  icon: robotIcon,
  logo: robotLogo,
  shots: [
    { src: robot02, alt: { en: 'Planning a turn: four program slots over a hand of move cards', sv: 'En tur planeras: fyra programplatser ovanför en hand med rörelsekort' } },
    { src: robot03, alt: { en: 'The Workshop world: belts, gears and a crate on a steel test floor', sv: 'Världen Workshop: rullband, kugghjul och en låda på ett stålgolv' } },
    { src: robot04, alt: { en: 'The Clockwork world: a brass turntable on an ivory dial board', sv: 'Världen Clockwork: en vridskiva i mässing på en urtavla' } },
    { src: robot05, alt: { en: 'The Frost world: a robot sliding across blue ice', sv: 'Världen Frost: en robot som glider över blå is' } },
    { src: robot06, alt: { en: 'A race against rival robots on a floating island', sv: 'Ett race mot andra robotar på en svävande ö' } },
    { src: robot07, alt: { en: 'The campaign map with each level as a small board', sv: 'Kampanjkartan där varje bana är en liten spelplan' } },
    { src: robot01, alt: { en: 'Robots on a test board, one hit by a laser', sv: 'Robotar på en testbana, en träffas av en laser' } },
    { src: robot08, alt: { en: 'The results screen with three stars for a perfect run', sv: 'Resultatskärmen med tre stjärnor för en perfekt runda' } },
  ],
  videos: [
    {
      file: '/video/the-perfect-robot-trailer.mp4',
      poster: robotTrailerPoster,
      title: { en: 'The Perfect Robot: trailer', sv: 'The Perfect Robot: trailer' },
      description: 'One wrong card and the robot blows up; rewind, swap it and get it perfect. Machines, rivals and 57 hand-made levels in six worlds.',
      seconds: 61,
      uploaded: '2026-10-22',
    },
    {
      file: '/video/the-perfect-robot-halloween.mp4',
      poster: robotHalloweenPoster,
      title: { en: 'The Perfect Robot: Halloween', sv: 'The Perfect Robot: Halloween' },
      description: 'The Halloween world: ghost graves, crypt doors and a stormy night.',
      seconds: 25,
      uploaded: '2026-10-15',
    },
  ],
  theme: 'robot',
  schema: {
    genre: ['Puzzle', 'Strategy', 'Racing'],
    playMode: ['SinglePlayer', 'MultiPlayer'],
    gamePlatform: ['PC', 'iOS', 'Android'],
    operatingSystem: 'Windows, iOS, Android',
    alternateName: 'Tiny Treads',
  },
};

export const MURDER: Game = {
  slug: 'the-perfect-murder',
  name: 'The Perfect Murder',
  shortName: 'Murder',
  genre: { en: 'Noir social deduction game', sv: 'Mörkt sällskapsspel' },
  genreShort: { en: 'Social deduction', sv: 'Sällskapsspel' },
  stat: {
    value: '4–20',
    unit: { en: 'players', sv: 'spelare' },
    detail: { en: 'in one room or online', sv: 'i samma rum eller online' },
    label: { en: 'players, in one room or online', sv: 'spelare, i samma rum eller online' },
  },
  tagline: {
    en: 'Someone at this table is a killer. Trust no one.',
    sv: 'Någon vid det här bordet är en mördare. Lita på ingen.',
  },
  pitch: {
    // A range of players stays on one line ("4 to 20").
    en: 'A noir party game of secret roles for 4 to 20 players, in one room or online.',
    sv: 'Ett noir-partyspel med hemliga roller för 4 till 20 spelare, i samma rum eller online.',
  },
  metaDescription: {
    en: 'The Perfect Murder is a noir social deduction party game for 4 to 20 players, like Mafia or Werewolf. No game master: every phone is a player. Free to join.',
    sv: 'The Perfect Murder är ett noir-sällskapsspel för 4 till 20 spelare, som maffia eller varulv. Ingen spelledare: varje telefon är en spelare. Gratis att gå med.',
  },
  intro: {
    en: [
      'Everyone is secretly dealt a role: mafia, detective, doctor, or one of a cast of specialists. Each night the killers strike while the town sleeps. By day the survivors argue, accuse and vote.',
      'Bluff your way to victory, or read the room and unmask the guilty before it is too late. No game master needed: the game runs every night and every vote, so everyone gets to play.',
    ],
    sv: [
      'Alla får en hemlig roll: maffia, detektiv, läkare eller någon av många specialister. Varje natt slår mördarna till medan staden sover. På dagen grälar de överlevande, anklagar och röstar.',
      'Bluffa dig till seger, eller läs av rummet och avslöja de skyldiga innan det är för sent. Ingen spelledare behövs: spelet sköter varje natt och varje omröstning, så alla får spela.',
    ],
  },
  features: {
    en: [
      { title: 'In one room', text: 'Gather everyone in a room, each on their own phone, and put the Big Screen on the TV.' },
      { title: 'Or online', text: 'Play over a video call, wherever your friends are.' },
      { title: '4 to 20 players', text: 'Works for a small group or a whole party.' },
      { title: 'A deep cast', text: 'Secret roles, night actions and day votes, quick to learn and hard to master.' },
      { title: 'The City Herald', text: 'Read the morning headlines, private notes and the winners’ Final Edition.' },
      { title: 'Free to join', text: 'Join any game with a room code. Only the host ever needs the Host Pass.' },
    ],
    sv: [
      { title: 'I samma rum', text: 'Samla alla i ett rum, var och en med sin egen telefon, och visa Big Screen på tv:n.' },
      { title: 'Eller online', text: 'Spela över ett videosamtal, var dina vänner än är.' },
      { title: '4 till 20 spelare', text: 'Passar en liten grupp eller en hel fest.' },
      { title: 'Många roller', text: 'Hemliga roller, nattliga handlingar och omröstningar på dagen. Lätt att lära, svårt att bemästra.' },
      { title: 'The City Herald', text: 'Läs morgonens rubriker, privata meddelanden och vinnarnas slutupplaga.' },
      { title: 'Gratis att gå med', text: 'Gå med i vilket spel som helst med en rumskod. Bara värden behöver Host Pass.' },
    ],
  },
  facts: {
    en: [
      { label: 'Genre', value: 'Social deduction, party game' },
      { label: 'Players', value: '4 to 20' },
      { label: 'Platforms', value: 'Browser, iOS, Android' },
      { label: 'Price', value: 'Free to join; one-time Host Pass for unlimited hosting' },
      { label: 'Languages', value: 'English, Swedish, German, Spanish, French, Brazilian Portuguese' },
      { label: 'Developer', value: 'UX Productions, Sweden' },
    ],
    sv: [
      { label: 'Genre', value: 'Sällskapsspel, partyspel' },
      { label: 'Spelare', value: '4 till 20' },
      { label: 'Plattformar', value: 'Webbläsare, iOS, Android' },
      { label: 'Pris', value: 'Gratis att gå med; Host Pass en gång för obegränsat värdskap' },
      { label: 'Språk', value: 'Svenska, engelska, tyska, spanska, franska, brasiliansk portugisiska' },
      { label: 'Utvecklare', value: 'UX Productions, Sverige' },
    ],
  },
  faq: {
    en: [
      { q: 'Is it like Mafia or Werewolf?', a: 'Yes. The Perfect Murder is inspired by Mafia and Werewolf, with a 1920s noir look and no game master: the app runs the nights and the votes.' },
      { q: 'Does everyone need to pay?', a: 'No. Joining is always free, and so is the solo demo against bots. Your first few hosted games are free too; after that the one-time Host Pass covers everyone at your table.' },
      { q: 'Do we need to be in the same room?', a: 'No. Play in person, each on your own phone, or online over a video call.' },
      { q: 'Can we play it on a TV?', a: 'Yes. Open the-perfect-murder.com/tv on a TV or laptop and enter the room code: the Big Screen shows the table, the morning paper and the votes, and a noir narrator reads the night out loud. Everyone still plays on their own phone.' },
    ],
    sv: [
      { q: 'Är det som maffia eller varulv?', a: 'Ja. The Perfect Murder är inspirerat av maffia och varulv, med en noir-stil från 1920-talet och utan spelledare: appen sköter nätterna och omröstningarna.' },
      { q: 'Måste alla betala?', a: 'Nej. Att gå med är alltid gratis, och det är soloversionen mot bottar också. De första spelen du är värd för är gratis; sedan täcker Host Pass alla vid ditt bord.' },
      { q: 'Måste vi vara i samma rum?', a: 'Nej. Spela på plats med var sin telefon, eller online över ett videosamtal.' },
      { q: 'Kan vi spela på tv:n?', a: 'Ja. Öppna the-perfect-murder.com/tv på en tv eller dator och skriv in rumskoden: Big Screen visar bordet, morgontidningen och omröstningarna, och en noir-berättare läser upp natten. Alla spelar fortfarande på sin egen telefon.' },
    ],
  },
  platforms: ['Browser', 'iOS', 'Android'],
  stores: [
    { kind: 'web', url: 'https://the-perfect-murder.com' },
    { kind: 'appstore', url: 'https://apps.apple.com/us/app/the-perfect-murder/id6783261206' },
    { kind: 'googleplay', url: 'https://play.google.com/store/apps/details?id=se.uxproductions.theperfectmurder' },
  ],
  website: 'https://the-perfect-murder.com',
  hero: murderHero,
  icon: murderIcon,
  shots: [
    { src: murder01, alt: { en: 'A secret role being revealed', sv: 'En hemlig roll avslöjas' } },
    { src: murder02, alt: { en: 'Night falls on the town', sv: 'Natten faller över staden' } },
    { src: murder03, alt: { en: 'The day vote', sv: 'Omröstningen på dagen' } },
    { src: murder04, alt: { en: 'Dawn: who did not survive the night', sv: 'Gryningen: vem överlevde inte natten' } },
    { src: murder05, alt: { en: 'Game over: the killers unmasked', sv: 'Spelet slut: mördarna avslöjade' } },
    { src: murder06, alt: { en: 'The lobby with players joining by room code', sv: 'Lobbyn där spelare går med med en rumskod' } },
  ],
  shotsPortrait: true,
  videos: [],
  theme: 'murder',
  schema: {
    genre: ['Social deduction', 'Party game'],
    playMode: ['MultiPlayer'],
    gamePlatform: ['Web browser', 'iOS', 'Android'],
    operatingSystem: 'Web, iOS, Android',
    numberOfPlayers: { min: 4, max: 20 },
  },
};

export const RACE: Game = {
  slug: 'the-perfect-race',
  name: 'The Perfect Race',
  shortName: 'Race',
  genre: { en: 'Top-down arcade racing', sv: 'Arkadracing uppifrån' },
  genreShort: { en: 'Arcade racing', sv: 'Arkadracing' },
  stat: {
    value: '6',
    unit: { en: 'circuits', sv: 'banor' },
    detail: { en: 'and three car classes', sv: 'och tre bilklasser' },
    label: { en: 'circuits and three car classes', sv: 'banor och tre bilklasser' },
  },
  tagline: {
    en: 'One more corner. One cleaner line. One perfect lap.',
    sv: 'En kurva till. En renare linje. Ett perfekt varv.',
  },
  pitch: {
    en: 'Drift around the lighthouse at Caldera Coast or race a ghost to Gold at Breaker Bay.',
    sv: 'Sladda runt fyren på Caldera Coast eller jaga guld mot en spökbil på Breaker Bay.',
  },
  metaDescription: {
    en: 'The Perfect Race is a top-down arcade racer: drift-happy handling, Time Attack with server-verified ghost laps, seasonal leaderboards and live races. Play free.',
    sv: 'The Perfect Race är ett arkadracingspel uppifrån: sladdvänlig körkänsla, Time Attack med verifierade spökvarv, säsongstopplistor och livespel. Spela gratis.',
  },
  intro: {
    en: [
      'Brake late, rotate the car, catch the slide and carry speed onto the straight, then race the ghost of the lap ahead of you. Handling inspired by the arcade racers of the early 90s.',
      'Start free at Breaker Bay and play Deathmatch at Oval Arena. The Full Game adds five more circuits, including Caldera Coast, and two more arenas. Score a goal on the grass at Crossfield and watch the confetti fly.',
    ],
    sv: [
      'Bromsa sent, rotera bilen, fånga sladden och bär farten ut på rakan, och tävla sedan mot spöket från varvet framför dig. Körkänsla inspirerad av arkadracing från tidigt 90-tal.',
      'Börja gratis på Breaker Bay och spela Deathmatch på Oval Arena. I hela spelet ingår ytterligare fem banor, bland annat Caldera Coast, och två arenor till. Gör mål på gräset på Crossfield och se konfettin flyga.',
    ],
  },
  features: {
    en: [
      { title: 'Quick Race', text: 'A full field of distinctive AI drivers, also offline.' },
      { title: 'Time Attack', text: 'Chase verified ghosts on 18 boards and collect 72 medals. New challenges every Monday.' },
      { title: 'Live rooms', text: 'Qualifying and wheel-to-wheel racing with friends.' },
      { title: 'Deathmatch', text: 'Three arenas. Pitch-side boards count goals at Crossfield. Kills decide the match.' },
      { title: 'Six circuits', text: 'Each with its own grip, rhythm, weather and racing line.' },
      { title: 'Three car classes', text: 'Each with its own handling and leaderboard.' },
    ],
    sv: [
      { title: 'Quick Race', text: 'Ett fullt startfält med egensinniga AI-förare, även offline.' },
      { title: 'Time Attack', text: 'Jaga spökbilar på 18 topplistor och samla 72 medaljer. Nya utmaningar varje måndag.' },
      { title: 'Livespel', text: 'Kvalificering och racing hjul mot hjul med vänner.' },
      { title: 'Deathmatch', text: 'Tre arenor. På Crossfield räknas målen på skyltarna längs planen. Flest utslagningar vinner.' },
      { title: 'Sex banor', text: 'Var och en med eget grepp, rytm, väder och linje.' },
      { title: 'Tre bilklasser', text: 'Var och en med egen körkänsla och topplista.' },
    ],
  },
  facts: {
    en: [
      { label: 'Genre', value: 'Arcade racing, time attack' },
      { label: 'Platforms', value: 'Browser, Steam, iOS, Android' },
      { label: 'Content', value: 'Six circuits, three car classes, three Deathmatch arenas' },
      { label: 'Price', value: 'Free to start, one-time Full Game purchase' },
      { label: 'Developer', value: 'UX Productions, Sweden' },
    ],
    sv: [
      { label: 'Genre', value: 'Arkadracing, time attack' },
      { label: 'Plattformar', value: 'Webbläsare, Steam, iOS, Android' },
      { label: 'Innehåll', value: 'Sex banor, tre bilklasser, tre deathmatch-arenor' },
      { label: 'Pris', value: 'Gratis att börja, ett köp låser upp hela spelet' },
      { label: 'Utvecklare', value: 'UX Productions, Sverige' },
    ],
  },
  faq: {
    en: [
      { q: 'Can I play without an account?', a: 'Yes. Race Breaker Bay in the Supercar class, play the Oval Arena and try Quick Race without an account. An account adds Time Attack publishing, friends and multiplayer.' },
      { q: 'What does the Full Game unlock?', a: 'One purchase unlocks all six circuits, all three classes, Ring Arena, Crossfield Arena and room hosting. Friends can join free. No ads and no subscription.' },
    ],
    sv: [
      { q: 'Kan jag spela utan konto?', a: 'Ja. Kör Breaker Bay i Supercar-klassen, spela Oval Arena och prova Quick Race utan konto. Med ett konto kan du publicera tider i Time Attack, lägga till vänner och spela multiplayer.' },
      { q: 'Vad låser hela spelet upp?', a: 'Ett köp ger dig alla sex banor, alla tre bilklasser, Ring Arena och Crossfield Arena. Du kan skapa rum som dina vänner kan gå med i gratis. Ingen reklam och ingen prenumeration.' },
    ],
  },
  platforms: ['Browser', 'Steam', 'iOS', 'Android'],
  stores: [
    { kind: 'web', url: 'https://the-perfect-race.com' },
    { kind: 'appstore', url: 'https://apps.apple.com/us/app/the-perfect-race/id6800795522' },
    { kind: 'googleplay', url: 'https://play.google.com/store/apps/details?id=se.uxproductions.theperfectrace' },
    { kind: 'steam', url: 'https://store.steampowered.com/app/5550900/The_Perfect_Race/' },
  ],
  website: 'https://the-perfect-race.com',
  hero: raceHero,
  icon: raceIcon,
  shots: [
    { src: race01, alt: { en: 'Racing through Breaker Bay', sv: 'Racing genom Breaker Bay' } },
    { src: raceSea, alt: { en: 'Caldera Coast in the Full Game', sv: 'Caldera Coast i hela spelet' } },
    { src: racePitch, alt: { en: 'Crossfield Arena in the Full Game', sv: 'Crossfield Arena i hela spelet' } },
    { src: race02, alt: { en: 'Switchback Nocturne at night', sv: 'Switchback Nocturne på natten' } },
    { src: race03, alt: { en: 'Fallow Pines', sv: 'Fallow Pines' } },
    { src: race04, alt: { en: 'The Time Attack ladder', sv: 'Stegen i Time Attack' } },
    { src: race05, alt: { en: 'A live room lobby', sv: 'Lobbyn i ett livespel' } },
  ],
  shotsPortrait: true,
  videos: [{
    file: '/video/the-perfect-race-trailer.mp4',
    poster: raceCoast,
    title: { en: 'The Perfect Race 3.0', sv: 'The Perfect Race 3.0' },
    description: 'Race past the lighthouse on Caldera Coast, chase ghosts at Breaker Bay and score at Crossfield Arena.',
    seconds: 32,
    size: '1920x1080',
    uploaded: '2026-12-14',
  }],
  theme: 'race',
  schema: {
    genre: ['Racing', 'Arcade'],
    playMode: ['SinglePlayer', 'MultiPlayer'],
    gamePlatform: ['Web browser', 'Windows', 'iOS', 'Android'],
    operatingSystem: 'Web, Windows, iOS, Android',
  },
};

export const PART: Game = {
  slug: 'the-perfect-part',
  name: 'The Perfect Part',
  shortName: 'Part',
  genre: { en: 'Casual machining puzzle', sv: 'Avslappnat fräspussel' },
  genreShort: { en: 'Machining puzzle', sv: 'Fräspussel' },
  stat: {
    value: '31',
    unit: { en: 'jobs', sv: 'jobb' },
    detail: { en: 'in four projects, an engine too', sv: 'i fyra projekt, en motor också' },
    label: { en: 'jobs in four projects, an engine that runs among them', sv: 'jobb i fyra projekt, bland dem en motor som går' },
  },
  tagline: {
    en: 'Measure twice, cut once.',
    sv: 'Mät två gånger, fräs en gång.',
  },
  pitch: {
    en: 'Program a mill and a lathe step by step, press CYCLE START and watch your part being cut. Then build an engine that runs.',
    sv: 'Programmera en fräs och en svarv steg för steg, tryck på CYCLE START och se din detalj skäras ut. Bygg sedan en motor som går.',
  },
  metaDescription: {
    en: 'The Perfect Part is a casual machining puzzle: program a CNC mill and lathe, press CYCLE START and cut 31 jobs, an engine that runs among them. Steam, iOS, Android.',
    sv: 'The Perfect Part är ett fräspussel: programmera en CNC-fräs och svarv, tryck på CYCLE START och gör 31 jobb, bland dem en motor som går. Steam, iOS, Android.',
  },
  intro: {
    en: [
      'A work order comes in with a drawing: a shell for a handheld console, a chess piece in brass, a piston for a little engine. The block sits in the vise or the chuck, and the tools for the job hang in the rack, a few of them tempting and wrong. Record the program one step at a time at the machine’s console, press CYCLE START and watch the mill or the lathe cut it exactly as you told it to, chips flying.',
      'The steps you record become real machine code, and the inspector measures the finished part against the drawing. A long cutter reaches deep but wobbles, a long drill wanders unless a spot drill seats it first, and a round cutter leaves its radius in every inside corner. The puzzle is in the plan.',
      'Four projects, 31 jobs: a handheld console’s shell, a chess set you can play, a name tag, and a little air engine whose parts have to fit. Make the last one and the engine goes together and runs.',
    ],
    sv: [
      'En arbetsorder kommer in med en ritning: ett skal till en handhållen konsol, en schackpjäs i mässing, en kolv till en liten motor. Blocket sitter i skruvstycket eller chucken, och verktygen för jobbet hänger i stället, några av dem frestande och fel. Spela in programmet ett steg i taget vid maskinens panel, tryck på CYCLE START och se fräsen eller svarven skära precis som du sa, så att spånen flyger.',
      'Stegen du spelar in blir riktig maskinkod, och kontrollanten mäter den färdiga detaljen mot ritningen. En lång fräs når djupt men vibrerar, en lång borr vandrar om inte en centrumborr sätter den först, och en rund fräs lämnar sin radie i varje innerhörn. Pusslet ligger i planen.',
      'Fyra projekt, 31 jobb: ett skal till en handhållen konsol, ett schackspel du kan spela, en namnskylt och en liten luftmotor vars delar måste passa. Gör den sista delen så sätts motorn ihop och går.',
    ],
  },
  features: {
    en: [
      { title: 'Four projects', text: 'A handheld console’s shell, a brass chess set, a name tag and an air engine: 31 jobs in aluminium and brass.' },
      { title: 'Three machines', text: 'A mill, a lathe and a rotary table. Drill, ream, turn, groove, and flip the part in the vise to face its back.' },
      { title: 'CYCLE START', text: 'Your steps become real machine code, and the machine cuts the part exactly as told.' },
      { title: 'Parts that fit', text: 'The piston must slide in the bore you made: too tight and it jams, too loose and it runs slow. Then it runs on air.' },
      { title: 'Three stars', text: 'Passed inspection, inside the time goal and a clean finish. TRY AGAIN keeps your program.' },
      { title: 'Playground', text: 'A drawing board for the mill and the lathe: drag pockets, holes and an outline, or shape a turned part, then make it.' },
    ],
    sv: [
      { title: 'Fyra projekt', text: 'Ett skal till en handhållen konsol, ett schackspel i mässing, en namnskylt och en luftmotor: 31 jobb i aluminium och mässing.' },
      { title: 'Tre maskiner', text: 'En fräs, en svarv och ett rundbord. Borra, brotscha, svarva, stick, och vänd detaljen i skruvstycket för att planfräsa baksidan.' },
      { title: 'CYCLE START', text: 'Dina steg blir riktig maskinkod, och maskinen skär detaljen precis som du sa.' },
      { title: 'Delar som passar', text: 'Kolven måste glida i loppet du gjorde: för trångt och den kärvar, för glappt och den går trögt. Sedan går den på luft.' },
      { title: 'Tre stjärnor', text: 'Godkänd kontroll, inom tidsmålet och en ren yta. TRY AGAIN behåller ditt program.' },
      { title: 'Playground', text: 'En ritbräda för fräsen och svarven: dra ut fickor, hål och en kontur, eller forma en svarvad detalj, och gör den sedan.' },
    ],
  },
  facts: {
    en: [
      { label: 'Genre', value: 'Casual machining puzzle' },
      { label: 'Platforms', value: 'iOS, Android, Windows (Steam)' },
      { label: 'Release', value: '7 November 2026' },
      { label: 'Latest update', value: '2.2, New workshop sound (9 December 2026)' },
      { label: 'Languages', value: 'English, German, French, Spanish, Brazilian Portuguese, Russian, Simplified Chinese' },
      { label: 'Content', value: '31 jobs in four projects, Playground' },
      { label: 'Machines', value: 'Mill, lathe, rotary table' },
      { label: 'Developer', value: 'UX Productions, Sweden' },
    ],
    sv: [
      { label: 'Genre', value: 'Avslappnat fräspussel' },
      { label: 'Plattformar', value: 'iOS, Android, Windows (Steam)' },
      { label: 'Släpptes', value: '7 november 2026' },
      { label: 'Senaste uppdatering', value: '2.2, nytt verkstadsljud (9 december 2026)' },
      { label: 'Språk', value: 'Engelska, tyska, franska, spanska, brasiliansk portugisiska, ryska, förenklad kinesiska' },
      { label: 'Innehåll', value: '31 jobb i fyra projekt, Playground' },
      { label: 'Maskiner', value: 'Fräs, svarv, rundbord' },
      { label: 'Utvecklare', value: 'UX Productions, Sverige' },
    ],
  },
  faq: {
    en: [
      { q: 'Where can I get it?', a: 'The Perfect Part is out on Steam for Windows, on the App Store for iPhone and iPad, and on Google Play for Android phones and tablets.' },
      { q: 'What is new in 2.0?', a: 'A fourth project: a little air engine in nine jobs on the lathe, the mill and the rotary table, which goes together and runs when its last part is done. Also reaming, parts flipped in the vise, drawing boards for both machines in the Playground, and a new workshop.' },
      { q: 'Do I need to know CNC machining or G-code?', a: 'No. You record each step with a few keys and taps on the part, in plain words. The game writes the machine code from your steps, and shows it on the console’s screen while it cuts.' },
      { q: 'What happens when a run goes wrong?', a: 'Nothing is lost. TRY AGAIN puts a fresh block in the vise and keeps your program, so you only fix the step that went wrong. The machine also stops itself the moment before a crash or a broken tool, so nothing ever breaks.' },
    ],
    sv: [
      { q: 'Var kan jag skaffa det?', a: 'The Perfect Part finns på Steam för Windows, i App Store för iPhone och iPad och på Google Play för Android-telefoner och surfplattor.' },
      { q: 'Vad är nytt i 2.0?', a: 'Ett fjärde projekt: en liten luftmotor i nio jobb på svarven, fräsen och rundbordet, som sätts ihop och går när sista delen är klar. Dessutom brotschning, detaljer som vänds i skruvstycket, ritbrädor för båda maskinerna i Playground och en ny verkstad.' },
      { q: 'Måste jag kunna CNC-fräsning eller G-kod?', a: 'Nej. Du spelar in varje steg med några knappar och tryck på detaljen, med vanliga ord. Spelet skriver maskinkoden utifrån dina steg och visar den på panelens skärm medan maskinen skär.' },
      { q: 'Vad händer när en körning går fel?', a: 'Inget går förlorat. TRY AGAIN sätter ett nytt block i skruvstycket och behåller ditt program, så du rättar bara steget som gick fel. Maskinen stannar också själv precis innan en krock eller ett brutet verktyg, så inget går någonsin sönder.' },
    ],
  },
  platforms: ['Steam', 'iOS', 'Android'],
  stores: [
    { kind: 'steam', url: 'https://store.steampowered.com/app/5483650/The_Perfect_Part/' },
    { kind: 'appstore', url: 'https://apps.apple.com/app/id6823982555' },
    { kind: 'googleplay', url: 'https://play.google.com/store/apps/details?id=se.uxproductions.theperfectpart' },
  ],
  hero: partHero,
  card: partCard,
  icon: partIcon,
  logo: partLogo,
  // Six screenshots from 2.0 (the press kit has these and the earlier seven).
  shots: [
    { src: part08, alt: { en: 'The finished air engine on its stand: “It runs.”, every part of it made by you', sv: 'Den färdiga luftmotorn på sitt stativ: ”It runs.”, varje del gjord av dig' } },
    { src: part11, alt: { en: 'The lathe turning a brass cylinder for the engine, its program beside it', sv: 'Svarven svarvar en mässingscylinder till motorn, med programmet bredvid' } },
    { src: part12, alt: { en: 'The mill facing the back of a flipped part in the vise, chips flying', sv: 'Fräsen planfräser baksidan på en vänd detalj i skruvstycket, så att spånen flyger' } },
    { src: part09, alt: { en: 'The air engine running on the workbench in the workshop', sv: 'Luftmotorn går på arbetsbänken i verkstaden' } },
    { src: part10, alt: { en: 'The title screen: the workshop in afternoon light and a card for each project', sv: 'Titelskärmen: verkstaden i eftermiddagsljus och ett kort för varje projekt' } },
    { src: part13, alt: { en: 'The workshop from above: the mill, the lathe, the chessboard and the pinboard', sv: 'Verkstaden uppifrån: fräsen, svarven, schackbrädet och anslagstavlan' } },
  ],
  videos: [
    {
      file: '/video/the-perfect-part-trailer.mp4',
      poster: partTrailerPoster,
      title: { en: 'The Perfect Part: Update 2.0 trailer', sv: 'The Perfect Part: trailer för 2.0' },
      description: 'Update 2.0: a cylinder drilled and reamed on the lathe, a part flipped in the vise, and a little air engine going together and running.',
      seconds: 31,
      uploaded: '2026-11-30',
      size: '1920x1080',
    },
    {
      file: '/video/the-perfect-part-gameplay.mp4',
      poster: partGameplayPoster,
      title: { en: 'The Perfect Part: gameplay', sv: 'The Perfect Part: spelet' },
      description: 'One job, the Bolt tray, from recording the step to three stars, then the Gimbal block cut and revealed.',
      seconds: 35,
      uploaded: '2026-10-19',
      size: '1920x1080',
      gameplay: true,
    },
  ],
  theme: 'part',
  schema: {
    genre: ['Puzzle', 'Simulation'],
    playMode: ['SinglePlayer'],
    gamePlatform: ['PC', 'iOS', 'Android'],
    operatingSystem: 'Windows, iOS, Android',
    datePublished: '2026-11-07',
  },
};

export const QUEST: Game = {
  slug: 'the-perfect-quest',
  name: 'The Perfect Quest: The Drowned King’s Hoard',
  shortName: 'Quest',
  genre: { en: 'Comedy text adventure', sv: 'Komiskt textäventyr' },
  genreShort: { en: 'Text adventure', sv: 'Textäventyr' },
  stat: {
    value: '285',
    unit: { en: 'points', sv: 'poäng' },
    detail: { en: 'to score, Sierra style', sv: 'att samla, som hos Sierra' },
    label: { en: 'points to score, Sierra style, across eight islands', sv: 'poäng att samla, som hos Sierra, över åtta öar' },
  },
  tagline: {
    en: 'A pirate with a hat and no ship.',
    sv: 'En pirat med hatt men utan skepp.',
  },
  pitch: {
    en: 'A comedy text adventure inspired by the Sierra classics: type your way across the Caribbean to a legendary hoard.',
    sv: 'Ett komiskt textäventyr i Sierra-klassikernas anda: skriv dig fram över Karibien till en legendarisk skatt.',
  },
  metaDescription: {
    en: 'The Perfect Quest is a comedy text adventure inspired by the Sierra classics: a pirate, a sarcastic parrot and a legendary hoard. In English, Swedish and German, on Steam for Windows.',
    sv: 'The Perfect Quest är ett komiskt textäventyr i Sierra-klassikernas anda: en pirat, en sarkastisk papegoja och en legendarisk skatt. På svenska, engelska och tyska, på Steam.',
  },
  intro: {
    en: [
      'Captain Z has a hat, seventeen doubloons and a title nobody believes. Ten years he swabbed Blackheart Briggs’ decks; this morning he quit. Then he hears the rumour: the Hoard of the Drowned King is real, and Briggs is already hunting for it. First, Z needs a boat. Any boat.',
      'There is no list of verbs to click: you type what you want to do. Walk with the arrow keys, type LOOK, TAKE, USE THE PLANKS ON THE QUICKSAND or GIVE THE FISH TO THE GUARD, and talk to everyone. A sarcastic parrot tags along: ask him when you are stuck and he nudges you first, then tells you straight if you ask again.',
      'Play it in English, Swedish or German: every description, conversation and joke is written anew in each, and the parser understands each language the way its players type it.',
    ],
    sv: [
      'Kapten Z har en hatt, sjutton dubloner och en titel som ingen tror på. I tio år skurade han Blackheart Briggs däck; i morse sa han upp sig. Sedan hör han ryktet: den drunknade kungens skatt finns på riktigt, och Briggs letar redan efter den. Först behöver Z en båt. Vilken båt som helst.',
      'Det finns ingen lista med verb att klicka på: du skriver vad du vill göra. Gå med piltangenterna, skriv TITTA, TA, ANVÄND PLANKAN PÅ KVICKSANDEN eller GE FISKEN TILL VAKTEN, och prata med alla. En sarkastisk papegoja följer med: fråga honom när du kör fast så ger han en vink först, och säger det rakt ut om du frågar igen.',
      'Spela på svenska, engelska eller tyska: varje beskrivning, samtal och skämt är skrivet på nytt på varje språk, och tolken förstår svenska så som svenskar faktiskt skriver den.',
    ],
  },
  features: {
    en: [
      { title: 'Eight islands', text: 'Four acts from a run-down tavern to a skull-shaped mountain at the end of the map, linked by a sailing map.' },
      { title: 'Type what you want', text: 'A forgiving parser that understands how people actually type, and around 900 written answers to what you try.' },
      { title: 'A sarcastic parrot', text: 'Ask the parrot when you are stuck: a nudge first, the full answer if you ask again.' },
      { title: 'Ways to die', text: 'Classic deaths, each with a joke and an epitaph, collected as you find them, and TRY AGAIN to rewind a moment.' },
      { title: 'A sword fight', text: 'Meet your old captain on the beach: read his moves and drive him into the sea.' },
      { title: '285 points', text: 'Points the Sierra way for completionists, fifteen achievements and a secret or two under the waves.' },
    ],
    sv: [
      { title: 'Åtta öar', text: 'Fyra akter från en sliten krog till ett dödskalleberg vid kartans slut, sammanbundna av en sjökarta.' },
      { title: 'Skriv vad du vill', text: 'En förlåtande tolk som förstår hur folk faktiskt skriver, och runt 900 skrivna svar på det du försöker.' },
      { title: 'En sarkastisk papegoja', text: 'Fråga papegojan när du kör fast: först en vink, hela svaret om du frågar igen.' },
      { title: 'Sätt att dö', text: 'Klassiska dödsfall, vart och ett med ett skämt och en gravskrift, samlade allteftersom du hittar dem, och TRY AGAIN för att spola tillbaka en stund.' },
      { title: 'En svärdsduell', text: 'Möt din gamla kapten på stranden: läs hans drag och driv ut honom i havet.' },
      { title: '285 poäng', text: 'Poäng som hos Sierra för den som vill ha allt, femton prestationer och en hemlighet eller två under vågorna.' },
    ],
  },
  facts: {
    en: [
      { label: 'Genre', value: 'Comedy text adventure' },
      { label: 'Platform', value: 'Windows (Steam)' },
      { label: 'Release', value: '19 November 2026' },
      { label: 'Latest update', value: '1.3, A new look, and Swedish and German (13 December 2026)' },
      { label: 'Size', value: '27 locations on eight islands, 15 characters, about 60 items' },
      { label: 'Languages', value: 'English, Swedish, German' },
      { label: 'Developer', value: 'UX Productions, Sweden' },
    ],
    sv: [
      { label: 'Genre', value: 'Komiskt textäventyr' },
      { label: 'Plattform', value: 'Windows (Steam)' },
      { label: 'Släpptes', value: '19 november 2026' },
      { label: 'Senaste uppdatering', value: '1.3, ny look och svenska och tyska (13 december 2026)' },
      { label: 'Omfång', value: '27 platser på åtta öar, 15 personer, ett 60-tal föremål' },
      { label: 'Språk', value: 'Svenska, engelska, tyska' },
      { label: 'Utvecklare', value: 'UX Productions, Sverige' },
    ],
  },
  faq: {
    en: [
      { q: 'Where can I get it?', a: 'On Steam for Windows. It came out on 19 November 2026.' },
      { q: 'Which languages can I play in?', a: 'English, Swedish and German, since update 1.3. The game starts in your Steam language, and you can switch any time under Settings, Language; saved games carry on in any of them. English commands work in every language.' },
      { q: 'Do I have to guess the exact words?', a: 'No. The parser takes what people actually type: GIVE FISH TO GUARD, FEED THE GUARD THE FISH and GIVE THE GUARD A FISH all work. A new game walks you through your first commands; when you are stuck, TALK TO PARROT for a hint, and HELP lists the commands.' },
      { q: 'Can I die?', a: 'Yes, the classic way, with a joke and an epitaph, and every way to die goes into a collection. TRY AGAIN rewinds to the moment before, so nothing is lost.' },
    ],
    sv: [
      { q: 'Var kan jag skaffa det?', a: 'På Steam för Windows. Det släpptes den 19 november 2026.' },
      { q: 'Kan jag spela på svenska?', a: 'Ja, sedan uppdatering 1.3 går hela spelet på svenska, engelska och tyska. Spelet startar på ditt Steam-språk, och du byter när du vill under Inställningar, Språk; sparade spel fortsätter på vilket språk som helst. Engelska kommandon fungerar också.' },
      { q: 'Måste jag gissa exakt rätt ord?', a: 'Nej. Tolken tar emot det folk faktiskt skriver: GE FISKEN TILL VAKTEN och MATA VAKTEN MED FISKEN fungerar båda. Ett nytt spel visar dig dina första kommandon; kör du fast, skriv PRATA MED PAPEGOJAN för ett tips, och HJÄLP visar kommandona.' },
      { q: 'Kan man dö?', a: 'Ja, på klassiskt vis, med ett skämt och en gravskrift, och varje sätt att dö hamnar i en samling. TRY AGAIN spolar tillbaka till stunden före, så inget går förlorat.' },
    ],
  },
  platforms: ['Steam'],
  stores: [{ kind: 'steam', url: 'https://store.steampowered.com/app/5550890/The_Perfect_Quest_The_Drowned_Kings_Hoard/' }],
  hero: questHero,
  card: questCard,
  icon: questIcon,
  logo: questLogo,
  // The five store screenshots of the 1.3 look (the press kit has the same five): three over two.
  shots: [
    { src: quest01, alt: { en: 'The Rusty Cutlass tavern: Captain Z, the parrot and the bartender', sv: 'Krogen The Rusty Cutlass: kapten Z, papegojan och bartendern' } },
    { src: quest02, alt: { en: 'The sailing map: Z’s rowboat between the fort and the lighthouse on Lantern Rock', sv: 'Sjökartan: Z:s roddbåt mellan fortet och fyren på Lantern Rock' } },
    { src: quest03, alt: { en: 'Lantern Rock Salvage & Rescue: the keeper’s price list, tea included', sv: 'Lantern Rock Salvage & Rescue: fyrvaktarens prislista, te ingår' } },
    { src: quest04, alt: { en: 'The sword fight on the beach: Briggs raises his cutlass and the parrot shouts DUCK', sv: 'Svärdsduellen på stranden: Briggs höjer sabeln och papegojan skriker åt Z att ducka' } },
    { src: quest05, alt: { en: 'The hoard cave with all 285 points: the Drowned King on his throne among heaps of gold', sv: 'Skattgrottan med alla 285 poäng: den drunknade kungen på sin tron bland högar av guld' } },
  ],
  videos: [
    {
      file: '/video/the-perfect-quest-trailer-1-3.mp4',
      poster: questTrailerPoster,
      title: { en: 'The Perfect Quest: trailer', sv: 'The Perfect Quest: trailer' },
      description: 'Captain Z in the 1.3 look talks, digs and bribes his way across the islands, drowns once or twice, fires a cannon and duels his old captain, typed in English, Swedish or German.',
      seconds: 51,
      uploaded: '2026-12-13',
      size: '1920x1080',
    },
  ],
  theme: 'quest',
  schema: {
    genre: ['Adventure', 'Comedy'],
    playMode: ['SinglePlayer'],
    gamePlatform: ['PC'],
    operatingSystem: 'Windows',
    datePublished: '2026-11-19',
  },
};

export const FIGHT: Game = {
  slug: 'the-perfect-fight',
  name: 'The Perfect Fight',
  shortName: 'Fight',
  genre: { en: 'Cartoon platform fighter', sv: 'Tecknat plattformsslagsmål' },
  genreShort: { en: 'Platform fighter', sv: 'Plattformsslagsmål' },
  stat: {
    value: '8',
    unit: { en: 'fighters', sv: 'kämpar' },
    detail: { en: 'in one match', sv: 'i samma match' },
    label: { en: 'fighters in one match, four players on one screen', sv: 'kämpar i samma match, fyra spelare vid en skärm' },
  },
  tagline: {
    en: 'Built from my son’s drawings.',
    sv: 'Byggt från min sons teckningar.',
  },
  pitch: {
    en: 'A cartoon platform fighter for up to eight: swords, arrows, fireballs and TNT, on one sofa or online. Free to play.',
    sv: 'Ett tecknat plattformsslagsmål för upp till åtta: svärd, pilar, eldklot och TNT, i samma soffa eller online. Gratis att spela.',
  },
  metaDescription: {
    en: 'The Perfect Fight is a free cartoon platform fighter for up to eight, built from my son’s drawings. Free on Steam, iPhone and Android.',
    sv: 'The Perfect Fight är ett gratis tecknat plattformsslagsmål för upp till åtta, byggt från min sons teckningar. Gratis på Steam, iPhone och Android.',
  },
  intro: {
    en: [
      'The Perfect Fight is a platform fighter built from my son’s drawings. A knight, a princess, an archer, Mr Moustache, a wizard, a viking, a robot on tank tracks and a pirate captain with a parrot on his hat: pick one, pick a weapon, and knock everyone else off the island.',
      'Swing swords, shoot arrows and fireballs, throw TNT and launch yourself over castle walls. Fight friends on one sofa or online, team up against the Grumps, or set out on an adventure across the island to King Grump himself.',
    ],
    sv: [
      'The Perfect Fight är ett plattformsslagsmål byggt från min sons teckningar. En riddare, en prinsessa, en bågskytt, Herr Mustasch, en trollkarl, en viking, en robot på larvband och en piratkapten med en papegoja på hatten: välj en, välj ett vapen och knuffa alla andra av ön.',
      'Svinga svärd, skjut pilar och eldklot, kasta TNT och skjut iväg dig själv över borgmurar. Slåss mot kompisar i samma soffa eller online, slå er ihop mot grumparna eller ge dig ut på äventyr över ön, ända fram till kung Grump själv.',
    ],
  },
  features: {
    en: [
      { title: 'Quick Fight', text: 'Start a free 45-second round on the pirate ship. Play solo to continue into the forest and face your rival in a desert duel.' },
      { title: 'Up to eight fighters', text: 'Four players on one screen, with CPUs filling the other places.' },
      { title: 'Any weapon', text: 'Sword and shield, long sword, great axe, sabre, long bow or the magic staff’s fireballs, plus a throwing axe or a stick of TNT.' },
      { title: 'Adventure', text: '29 levels in six lands: free the villagers, herd the sheep, duel champions, storm four castles and beat eight bosses on the way to King Grump, alone or two together.' },
      { title: 'Versus and Survive', text: 'Everyone against everyone in the forest, the desert, the city, the volcano or the winter land, or one team against waves of Grumps. With the Full Game also on a rolling pirate ship, a seesaw over the sea or the roof of a desert train.' },
      { title: 'Castle', text: 'Two teams, two castles. Climb into the catapult, fly over the wall and knock the bricks out from under them.' },
      { title: 'Play together', text: 'Keyboard and controllers on a computer, touch on phones and tablets, or online: share a game’s code, invite Steam friends or quick join.' },
    ],
    sv: [
      { title: 'Snabbmatch', text: 'Hoppa direkt in i en gratis match på piratskeppet. Du har 45 sekunder på dig. Spela själv så fortsätter du till skogen och möter sedan din rival i en duell i öknen.' },
      { title: 'Upp till åtta kämpar', text: 'Fyra spelare vid en skärm, och datorn fyller de andra platserna.' },
      { title: 'Alla vapen', text: 'Svärd och sköld, långsvärd, stridsyxa, sabel, långbåge eller trollstavens eldklot, och en kastyxa eller en TNT-stav.' },
      { title: 'Äventyret', text: '29 banor i sex länder: befria byborna, valla fåren, duellera mot mästare, storma fyra borgar och besegra åtta bossar på vägen till kung Grump, ensam eller två tillsammans.' },
      { title: 'Alla mot alla och Överlev', text: 'Alla mot alla i skogen, öknen, staden, vulkanen eller vinterlandet, eller ett lag mot våg efter våg av grumpar. Med hela spelet även på ett gungande piratskepp, en gungbräda över havet eller taket på ett ökentåg.' },
      { title: 'Borgen', text: 'Två lag, två borgar. Klättra in i katapulten, flyg över muren och slå ut stenarna under dem.' },
      { title: 'Spela tillsammans', text: 'Tangentbord och handkontroller vid datorn, pekskärm på telefoner och surfplattor, eller online: dela en kod, bjud in Steam-vänner eller hoppa in snabbt.' },
    ],
  },
  facts: {
    en: [
      { label: 'Genre', value: 'Cartoon platform fighter' },
      { label: 'Platforms', value: 'Windows (Steam), iOS, Android' },
      { label: 'Release', value: '4 December 2026' },
      { label: 'Price', value: 'Free to play; one-time Full Game unlock' },
      { label: 'Players', value: '1–4 on one screen, up to 8 fighters, online' },
      { label: 'Content', value: '8 fighters, 29 Adventure levels, 8 arenas' },
      { label: 'Languages', value: '17, among them English and Swedish' },
      { label: 'Developer', value: 'UX Productions, Sweden' },
    ],
    sv: [
      { label: 'Genre', value: 'Tecknat plattformsslagsmål' },
      { label: 'Plattformar', value: 'Windows (Steam), iOS, Android' },
      { label: 'Släpps', value: '4 december 2026' },
      { label: 'Pris', value: 'Gratis att spela; hela spelet låses upp med ett köp' },
      { label: 'Spelare', value: '1–4 vid en skärm, upp till 8 kämpar, online' },
      { label: 'Innehåll', value: '8 kämpar, 29 äventyrsbanor, 8 arenor' },
      { label: 'Språk', value: '17, bland dem svenska och engelska' },
      { label: 'Utvecklare', value: 'UX Productions, Sverige' },
    ],
  },
  faq: {
    en: [
      { q: 'Where can I get it?', a: 'On Steam for Windows and on iPhone, iPad and Android, free to start on all of them.' },
      { q: 'Is it free?', a: 'Yes. Quick Fight and all three solo rounds are free. You also get four fighters, online play, eight Adventure levels and Versus, Survive and Castle in the forest and desert. There are no ads. One purchase unlocks four more fighters, three more weapons, three more lands and the remaining 21 Adventure levels for everyone on the sofa. It also lets you choose the pirate ship, seesaw and desert train in Versus and Survive.' },
      { q: 'How many can play?', a: 'Up to four on one screen, with keyboard and controllers together, and CPUs fill the match up to eight fighters. Online, friends join with a game’s code or a Steam invite.' },
      { q: 'Who made the fighters?', a: 'My son drew them. I turned his drawings into the game’s fighters, weapons and worlds.' },
    ],
    sv: [
      { q: 'Var kan jag hämta det?', a: 'På Steam för Windows och på iPhone, iPad och Android, gratis att börja spela överallt.' },
      { q: 'Är det gratis?', a: 'Ja. Snabbmatch och alla tre rundorna när du spelar själv är gratis. Du får också fyra kämpar, onlinespel, åtta äventyrsbanor samt Alla mot alla, Överlev och Borgen i skogen och öknen. Spelet är reklamfritt. Ett köp låser upp fyra kämpar till, tre vapen till, tre nya länder och de återstående 21 äventyrsbanorna för alla i soffan. Då kan du också välja piratskeppet, gungbrädan och ökentåget i Alla mot alla och Överlev.' },
      { q: 'Hur många kan spela?', a: 'Upp till fyra vid samma skärm, med tangentbord och handkontroller tillsammans, och datorn fyller matchen upp till åtta kämpar. Online går kompisar med via spelets kod eller en inbjudan på Steam.' },
      { q: 'Vem gjorde kämparna?', a: 'Min son ritade dem. Jag gjorde om hans teckningar till spelets kämpar, vapen och världar.' },
    ],
  },
  platforms: ['Steam', 'iOS', 'Android'],
  stores: [
    { kind: 'steam', url: 'https://store.steampowered.com/app/5597230/The_Perfect_Fight/', release: new Date('2026-12-04T08:42:00Z'), free: true },
    { kind: 'appstore', url: 'https://apps.apple.com/app/id6832244611' },
    { kind: 'googleplay', url: 'https://play.google.com/store/apps/details?id=se.uxproductions.theperfectfight' },
  ],
  hero: fightHero,
  card: fightCard,
  icon: fightIcon,
  logo: fightLogo,
  shots: [
    { src: fightShip, alt: { en: 'A shark leaps towards the fighters on the rolling pirate ship', sv: 'En haj hoppar mot kämparna på det gungande piratskeppet' } },
    { src: fight08, alt: { en: 'Eight fighters brawl in the forest under a big tree', sv: 'Åtta kämpar slåss i skogen under ett stort träd' } },
    { src: fight09, alt: { en: 'The Desert Giant, a boss built like a sandcastle, against the knight', sv: 'Ökenjätten, en boss byggd som ett sandslott, mot riddaren' } },
    { src: fight10, alt: { en: 'The Adventure’s island map, with the knight on level 1-4, The Black Knight', sv: 'Äventyrets karta över ön, med riddaren på bana 1-4, The Black Knight' } },
    { src: fight11, alt: { en: 'Castle: Captain Z knocks the bricks out of the castle’s wall', sv: 'Borgen: kapten Z slår ut stenarna ur borgens mur' } },
    { src: fight03, alt: { en: 'The robot crosses the forest with wolves at its tracks', sv: 'Roboten tar sig genom skogen med vargar hack i häl' } },
  ],
  videos: [
    {
      file: '/video/the-perfect-fight-trailer.mp4',
      poster: fightTrailerPoster,
      title: { en: 'The Perfect Fight: trailer', sv: 'The Perfect Fight: trailer' },
      description: 'Up to eight fighters, a castle stormed from the catapult, the island adventure and its bosses, and friends online.',
      seconds: 27,
      uploaded: '2026-11-30',
    },
  ],
  theme: 'fight',
  schema: {
    genre: ['Fighting', 'Platformer', 'Action'],
    playMode: ['SinglePlayer', 'MultiPlayer', 'CoOp'],
    gamePlatform: ['PC', 'iOS', 'Android'],
    operatingSystem: 'Windows, iOS, Android',
    numberOfPlayers: { min: 1, max: 8 },
  },
};

export const GAMES: Game[] = [ROBOT, MURDER, RACE, PART, QUEST, FIGHT];
export const gameBySlug = (slug: string) => GAMES.find((g) => g.slug === slug);
