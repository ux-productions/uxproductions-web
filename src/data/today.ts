import type { Game } from './games';

/**
 * What uxproductions.se/today/ points at: the game of the latest short we posted. The profile links on
 * TikTok and Instagram can only be changed in their phone apps, so they point here once and this list
 * moves them on. Each entry starts at its post time; the visitor's browser picks the latest one that
 * has started, so a planned post switches over on its day with no new deploy.
 *
 * `campaign` and `content` are added to the link's UTM tags when it has none of its own, so Steamworks
 * counts a bio visit against the video that sent it (utm_medium=bio tells it from the video's own link).
 */
export interface TodayEntry {
  from: string;
  game: Game['theme'];
  campaign: string;
  content: string;
}

export const TODAY: TodayEntry[] = [
  { from: '2026-12-01T11:00:00Z', game: 'quest', campaign: 'hooktest-dec', content: 'quest-get-lamp' },
  { from: '2026-12-02T11:00:00Z', game: 'part', campaign: 'hooktest-dec', content: 'part-cnc-mill' },
  { from: '2026-12-03T11:00:00Z', game: 'robot', campaign: 'hooktest-dec', content: 'robot-cards' },
  { from: '2026-12-04T11:00:00Z', game: 'fight', campaign: 'fight-launch', content: 'fight-pan' },
  { from: '2026-12-05T11:00:00Z', game: 'fight', campaign: 'fight-launch', content: 'fight-pick-a-number' },
  { from: '2026-12-10T11:00:00Z', game: 'part', campaign: 'part-shorts', content: 'part-spot-drill' },
  { from: '2026-12-12T11:00:00Z', game: 'part', campaign: 'part-shorts', content: 'part-air-engine' },
  { from: '2026-12-13T16:00:00Z', game: 'quest', campaign: 'quest-13', content: 'quest-update13' },
  { from: '2026-12-14T11:00:00Z', game: 'quest', campaign: 'quest-lanternrock', content: 'quest-trust-lighthouse' },
  { from: '2026-12-16T13:00:00Z', game: 'race', campaign: 'race-30', content: 'caldera-crossfield' },
  { from: '2026-12-17T22:21:00Z', game: 'robot', campaign: 'robot-30', content: 'robot-30-trailer' },
  { from: '2026-12-19T16:00:00Z', game: 'race', campaign: 'race-30', content: 'track-calls' },
  { from: '2026-12-21T11:00:00Z', game: 'murder', campaign: 'murder-xmas26', content: 'murder-xmas-family-lying' },
  { from: '2026-12-26T11:00:00Z', game: 'part', campaign: 'wintersale26', content: 'part-inspection-stars' },
  { from: '2026-12-28T11:00:00Z', game: 'fight', campaign: 'fight-couch', content: 'fight-four-friends' },
  { from: '2026-12-30T11:00:00Z', game: 'part', campaign: 'wintersale26', content: 'part-long-end-mill' },
];
