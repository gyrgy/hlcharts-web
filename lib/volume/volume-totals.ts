/** The `/volume` headline: all counted volume, perps' and spot's part, and how much the busiest markets make up. */
import { VolumeRow } from './volume-board';

export const BUSIEST_COUNT = 10;

export interface VolumeTotals {
  total: number;
  perps: number;
  spot: number;
  /** Share of the total made up by the BUSIEST_COUNT busiest markets. */
  busiestShare: number | null;
}

export function volumeTotals(board: readonly VolumeRow[]): VolumeTotals {
  const sum = (rows: readonly VolumeRow[]): number => rows.reduce((s, r) => s + r.volume24h, 0);
  const total = sum(board);
  const busiest = [...board].sort((a, b) => b.volume24h - a.volume24h).slice(0, BUSIEST_COUNT);
  return {
    total,
    perps: sum(board.filter((r) => r.kind === 'perp')),
    spot: sum(board.filter((r) => r.kind === 'spot')),
    busiestShare: total > 0 ? sum(busiest) / total : null,
  };
}
