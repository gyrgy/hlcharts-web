/** How the listing auction works and what /listings' columns mean; written at build time. */
import Link from 'next/link';
import { DEPLOY_AUCTION_FLOOR_HYPE } from '@/lib/hl/constants';

export function ListingsNotes() {
  return (
    <div style={{ fontSize: '0.8em', color: 'var(--muted-foreground)', maxWidth: '50rem' }}>
      <p>
        <b>Listing auction.</b> A Dutch auction for the right to list one more perp, shared by all
        builder exchanges. By Hyperliquid&apos;s documentation (HIP-1 and HIP-3) the price, in HYPE,
        falls in a straight line for 31 hours to {DEPLOY_AUCTION_FLOOR_HYPE} HYPE; the first to pay
        it gets the listing. Each auction starts at twice the last sale price, or at{' '}
        {DEPLOY_AUCTION_FLOOR_HYPE} HYPE if the last one found no buyer.
      </p>
      <p>
        Markets are in Hyperliquid&apos;s own order. <b>Leverage</b>: the most a position may use,
        lower for larger positions where the market has tiers (position value in USDC, from
        Hyperliquid&apos;s margin tiers). <b>Margin</b>: &quot;isolated only&quot; means a position
        cannot share margin with others; &quot;margin locked&quot; means, in addition, margin cannot
        be taken out of an open position.
      </p>
      <p>
        <b>At cap</b>: on the main exchange, the markets Hyperliquid lists at their open-interest
        cap; that list can also hold delisted markets, which are not marked here. Builder
        exchanges&apos; caps and how full they are:{' '}
        <Link href="/open-interest/">open interest</Link>.
      </p>
      <p>
        <b>Growth mode</b> and <b>fee scale</b> are fee settings each builder exchange chooses per
        market (the scale sets the deployer&apos;s share of fees). Hyperliquid&apos;s two
        documentation pages describe growth mode&apos;s effect on that range differently, so the
        settings are shown as they are, without a reading of what they cost a trader.
      </p>
      <p>
        Spot pairs and their figures are on <Link href="/markets/">Markets → Spot</Link>.
      </p>
    </div>
  );
}
