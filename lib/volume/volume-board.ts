/** The `/volume` board: every counted market with its share of its exchange's volume and of all of it. */
import { MarketRow } from '../markets/types';
import { countsForVolume } from './counts-for-volume';

export interface VolumeRow extends MarketRow {
  /** Share of its exchange's volume (spot: of the counted spot volume). */
  venueShare: number | null;
  /** Share of all counted volume. */
  totalShare: number | null;
  /** Open interest ÷ 24 h volume; null for spot and without volume. */
  oiPerVolume: number | null;
}

export function volumeBoard(rows: readonly MarketRow[]): VolumeRow[] {
  const counted = rows.filter(countsForVolume);
  const byVenue = new Map<string, number>();
  let total = 0;
  for (const r of counted) {
    byVenue.set(r.venue, (byVenue.get(r.venue) ?? 0) + r.volume24h);
    total += r.volume24h;
  }
  return counted.map((r) => {
    const venue = byVenue.get(r.venue) ?? 0;
    return {
      ...r,
      venueShare: venue > 0 ? r.volume24h / venue : null,
      totalShare: total > 0 ? r.volume24h / total : null,
      oiPerVolume: r.volume24h > 0 && r.oiUsd !== null ? r.oiUsd / r.volume24h : null,
    };
  });
}
