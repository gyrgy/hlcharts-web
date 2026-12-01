/** /volume: what is counted, the shares, and that its totals are the home page's. */
import { describe, expect, it } from 'vitest';
import { USDC_TOKEN_ID } from '../../hl/constants';
import { venueSummary } from '../../home/venue-summary';
import { ENRICHED_DEFAULTS, MarketRow } from '../../markets/types';
import { notCounted } from '../not-counted';
import { shareText } from '../share-text';
import { volumeBoard } from '../volume-board';
import { volumeTotals } from '../volume-totals';
import { volumeVenues } from '../volume-venues';

const row = (o: Partial<MarketRow> & Pick<MarketRow, 'key'>): MarketRow => ({
  kind: 'perp',
  venue: '',
  name: o.key,
  href: '/',
  base: o.key,
  markPx: 1,
  change24h: 0,
  volume24h: 100,
  oiCoins: 1,
  oiUsd: 300,
  fundingHourly: 0,
  premium: 0,
  basisBps: 0,
  impactSpreadBps: 1,
  maxLeverage: 10,
  capUse: null,
  atCap: false,
  delisted: false,
  isolatedOnly: false,
  ...ENRICHED_DEFAULTS,
  alsoOn: [],
  ...o,
});
const spot = (key: string, volume24h: number, quoteToken = USDC_TOKEN_ID): MarketRow =>
  row({ key, kind: 'spot', venue: 'spot', volume24h, quoteToken, oiUsd: null });

const rows = [
  row({ key: 'BTC', volume24h: 600, oiUsd: 300 }),
  row({ key: 'ETH', volume24h: 200 }),
  row({ key: 'QUIET', volume24h: 0 }),
  row({ key: 'OLD', delisted: true, volume24h: 1e6 }),
  row({ key: 'xyz:TSLA', venue: 'xyz', volume24h: 100 }),
  spot('@1', 100),
  spot('@2', 1e6, USDC_TOKEN_ID + 1),
  spot('@3', 0),
];
const board = volumeBoard(rows);
const by = new Map(board.map((r) => [r.key, r]));

describe('volume board', () => {
  it('counts live perps and traded USDC spot pairs, nothing else', () => {
    expect(board.map((r) => r.key)).toEqual(['BTC', 'ETH', 'QUIET', 'xyz:TSLA', '@1']);
  });

  it('shares each market within its exchange and of the whole', () => {
    expect(by.get('BTC')?.venueShare).toBe(0.75);
    expect(by.get('BTC')?.totalShare).toBe(0.6);
    expect(by.get('@1')?.venueShare).toBe(1);
    expect(board.reduce((s, r) => s + (r.totalShare ?? 0), 0)).toBeCloseTo(1);
  });

  it('divides open interest by volume, and leaves it missing for spot and without volume', () => {
    expect(by.get('BTC')?.oiPerVolume).toBe(0.5);
    expect(by.get('QUIET')?.oiPerVolume).toBeNull();
    expect(by.get('@1')?.oiPerVolume).toBeNull();
  });
});

describe('volume totals', () => {
  it('split the total into perps and spot', () => {
    expect(volumeTotals(board)).toMatchObject({ total: 1000, perps: 900, spot: 100 });
  });

  it('say how much the busiest markets make up', () => {
    const many = Array.from({ length: 20 }, (_, i) => row({ key: `C${i}`, volume24h: 1 }));
    expect(volumeTotals(volumeBoard(many)).busiestShare).toBe(0.5);
    expect(volumeTotals([]).busiestShare).toBeNull();
  });
});

describe('volume by exchange', () => {
  const venues = volumeVenues(rows, board);

  it("are the home page's totals, largest first", () => {
    const home = new Map(venueSummary(rows).map((v) => [v.venue, v.volume24h]));
    expect(venues.map((v) => v.venue)).toEqual(['', 'xyz', 'spot']);
    for (const v of venues) expect(v.volume24h).toBe(home.get(v.venue));
  });

  it("add up to the headline's total", () => {
    expect(venues.reduce((s, v) => s + v.volume24h, 0)).toBe(volumeTotals(board).total);
    expect(venues.reduce((s, v) => s + (v.share ?? 0), 0)).toBeCloseTo(1);
  });

  it('name each one' + "'s busiest market", () => {
    expect(venues.map((v) => v.busiest?.key)).toEqual(['BTC', 'xyz:TSLA', '@1']);
  });

  it('count the markets on the board, not all that trade', () => {
    expect(venues.map((v) => v.markets)).toEqual([3, 1, 1]);
  });
});

describe('shares as text', () => {
  it('never show a small share as zero', () => {
    expect(shareText(0.0004, 1)).toBe('<0.1%');
    expect(shareText(0.00004, 2)).toBe('<0.01%');
    expect(shareText(0.001, 1)).toBe('0.1%');
    expect(shareText(0, 1)).toBe('0.0%');
    expect(shareText(null, 1)).toBe('–');
  });
});

describe('venues a total leaves out', () => {
  it('tells those still loading from those that cannot be counted', () => {
    const state = new Map([
      ['', 'verified'],
      ['xyz', 'unavailable'],
      ['para', 'pending'],
    ] as const);
    expect(notCounted(['', 'xyz', 'para', 'new'], state, false, '')).toEqual({
      waiting: ['para', 'new', 'spot'],
      missing: ['xyz'],
    });
    expect(notCounted([''], state, false, 'TypeError').missing).toEqual(['spot']);
    expect(notCounted([''], state, true, '')).toEqual({ waiting: [], missing: [] });
  });
});
