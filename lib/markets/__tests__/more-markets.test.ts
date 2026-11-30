/** The plain links between market pages: without them a crawler reaches no market page by link. */
import { describe, expect, it } from 'vitest';
import { MORE_MARKETS, moreMarkets } from '../more-markets';

const listOf = (n: number) => Array.from({ length: n }, (_, i) => ({ path: `/perps/c${i}/` }));

describe('moreMarkets', () => {
  it('links every market from others, and never a market to itself', () => {
    const listed = listOf(30);
    const linkedFrom = new Map<string, number>();
    for (const m of listed) {
      const more = moreMarkets(listed, m.path);
      expect(more).toHaveLength(MORE_MARKETS);
      for (const other of more) {
        expect(other.path).not.toBe(m.path);
        linkedFrom.set(other.path, (linkedFrom.get(other.path) ?? 0) + 1);
      }
    }
    expect(listed.map((m) => linkedFrom.get(m.path))).toEqual(listed.map(() => MORE_MARKETS));
  });

  it('wraps round at the end of the list', () => {
    expect(moreMarkets(listOf(5), '/perps/c4/', 2).map((m) => m.path)).toEqual([
      '/perps/c0/',
      '/perps/c1/',
    ]);
  });

  it('gives a market outside the list the first ones, and a lone market none', () => {
    expect(moreMarkets(listOf(3), '/perps/gone/', 2).map((m) => m.path)).toEqual([
      '/perps/c0/',
      '/perps/c1/',
    ]);
    expect(moreMarkets(listOf(1), '/perps/c0/')).toEqual([]);
  });
});
