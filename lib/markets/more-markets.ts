/**
 * The markets a market's page links to at its end: the ones after it in the
 * same list, wrapping round, so that following the links reaches every market
 * of the list and each is linked from several others. Plain links in the
 * page's HTML: every table of markets is drawn by the browser from live data,
 * and a search engine that runs no scripts saw no link to a market outside a
 * <noscript> block (2026-11-30). The order is Hyperliquid's own, so no figure
 * is written into the page.
 */
export const MORE_MARKETS = 8;

export function moreMarkets<T extends { path: string }>(
  listed: readonly T[],
  path: string,
  count = MORE_MARKETS
): T[] {
  const at = listed.findIndex((m) => m.path === path);
  // A market that is not in the list (a delisted one) links to its first ones.
  const others = at < 0 ? listed : [...listed.slice(at + 1), ...listed.slice(0, at)];
  return others.slice(0, count);
}
