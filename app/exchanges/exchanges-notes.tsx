/** What the columns on /exchanges mean; written at build time. */
import Link from 'next/link';
import { pct } from '@/lib/format/format';
import { NEAR_CAP } from '@/lib/oi/near-cap';

export function ExchangesNotes() {
  return (
    <div style={{ fontSize: '0.8em', color: 'var(--muted-foreground)', maxWidth: '50rem' }}>
      <p>
        Figures are summed over each exchange&apos;s live markets. <b>Of builder OI</b>: share of
        all builder-exchange open interest. <b>Exchange cap</b>: the cap a builder exchange sets on
        its total open interest, in dollars; <b>cap use</b> is its open interest (longs and shorts
        together, as the cap counts) against that cap, as on{' '}
        <Link href="/open-interest/">open interest</Link>. Caps are shown for exchanges with live
        markets. <b>At or near cap</b>: on the main exchange, markets Hyperliquid lists at their
        cap; on builder exchanges, markets at {pct(NEAR_CAP, 0)} or more of their own cap.{' '}
        <b>Growth mode</b>: live markets with it on (a fee setting; see{' '}
        <Link href="/listings/">listings</Link>).
      </p>
      <p>
        <b>Deployer</b>: the address that created the exchange; &quot;also&quot; names other
        exchanges created by the same address. Addresses are Hyperliquid&apos;s public data; we do
        not link them to anyone.
      </p>
    </div>
  );
}
