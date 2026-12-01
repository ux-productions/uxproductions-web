import type { Game, Store } from './games';

/** Where a short link sends each device: the store that fits it, else the game's page. */
export function storeLinks(game: Game) {
  const first = (...kinds: Store['kind'][]) => kinds.map((k) => game.stores.find((s) => s.kind === k)?.url).find(Boolean) ?? null;
  return {
    ios: first('appstore', 'web', 'steam'),
    android: first('googleplay', 'web', 'steam'),
    desktop: first('steam', 'web', 'appstore', 'googleplay'),
    page: `/games/${game.slug}/`,
  };
}
