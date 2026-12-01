/** `/volume` by exchange: the home page's totals per venue, largest volume first, with the busiest market of each. */
import { venueSummary, VenueSummary } from '../home/venue-summary';
import { MarketRow } from '../markets/types';
import { VolumeRow } from './volume-board';

export interface VolumeVenue extends VenueSummary {
  /** Share of all counted volume. */
  share: number | null;
  busiest: VolumeRow | null;
  /** Markets counted: for spot fewer than trade, as only USDC pairs are. */
  markets: number;
}

export function volumeVenues(
  rows: readonly MarketRow[],
  board: readonly VolumeRow[]
): VolumeVenue[] {
  const venues = venueSummary(rows);
  const total = venues.reduce((s, v) => s + v.volume24h, 0);
  return venues
    .map((v) => ({
      ...v,
      share: total > 0 ? v.volume24h / total : null,
      markets: board.filter((r) => r.venue === v.venue).length,
      busiest: board
        .filter((r) => r.venue === v.venue && r.volume24h > 0)
        .reduce<VolumeRow | null>(
          (best, r) => (best === null || r.volume24h > best.volume24h ? r : best),
          null
        ),
    }))
    .sort((a, b) => b.volume24h - a.volume24h);
}
