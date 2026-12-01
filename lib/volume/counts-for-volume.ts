/**
 * What /volume adds up: live perps on every exchange, and the spot pairs quoted
 * in USDC that traded in the last 24 hours, as the home page's totals do
 * (lib/home/venue-summary.ts). Other spot pairs' volume is in their quote
 * token, so it neither adds up nor compares.
 */
import { USDC_TOKEN_ID } from '../hl/constants';
import { MarketRow } from '../markets/types';

export const countsForVolume = (r: MarketRow): boolean =>
  r.kind === 'spot' ? r.quoteToken === USDC_TOKEN_ID && r.volume24h > 0 : !r.delisted;
