/** A share as a percentage; one too small for its decimals reads "<0.1%", never a zero it is not. */
import { pct } from '../format/format';

export function shareText(share: number | null, decimals: number): string {
  const least = 10 ** -(decimals + 2);
  if (share !== null && share > 0 && share < least) return `<${pct(least, decimals)}`;
  return pct(share, decimals);
}
