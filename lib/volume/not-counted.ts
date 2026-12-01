/**
 * Which venues a volume total leaves out: `waiting` while their data is on its
 * way (the total is not yet a total), `missing` when it did not load or could
 * not be matched to its markets (the total stands without them).
 */
import { SPOT_VENUE } from '../markets/build-spot-rows';
import { DexState } from '../live/market-store';

export interface NotCounted {
  waiting: string[];
  missing: string[];
}

export function notCounted(
  liveDexes: readonly string[],
  dexState: ReadonlyMap<string, DexState>,
  spotLoaded: boolean,
  spotError: string
): NotCounted {
  const out: NotCounted = { waiting: [], missing: [] };
  for (const dex of liveDexes) {
    const state = dexState.get(dex);
    if (state === 'unavailable') out.missing.push(dex);
    else if (state !== 'verified') out.waiting.push(dex);
  }
  if (!spotLoaded) (spotError ? out.missing : out.waiting).push(SPOT_VENUE);
  return out;
}
