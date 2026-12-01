/** How /lending's figures are defined and its rates set; written at build time. */
import { pct } from '@/lib/format/format';
import {
  BORROW_BASE,
  BORROW_SLOPE,
  borrowRateModel,
  KINK,
  SUPPLIER_SHARE,
} from '@/lib/lending/rate-model';

export function LendingNotes() {
  return (
    <>
      <p style={{ fontSize: '0.8em', color: 'var(--muted-foreground)', maxWidth: '50rem' }}>
        Every token in Hyperliquid&apos;s lending reply, refreshed every minute. Dollar values use
        the reply&apos;s oracle price. &quot;Lent out&quot; is utilization: borrowed ÷ supplied. LTV
        is the share of a collateral token&apos;s value that can be borrowed against it; the
        stablecoins have none. Rates are per year. This page shows the market as a whole: no
        account&apos;s lending, borrowing or health is shown.
      </p>

      <h2>How the rates are set</h2>
      <p
        style={{
          fontFamily: 'ui-monospace, monospace',
          fontSize: '0.9em',
          background: 'var(--muted)',
          padding: '0.5rem',
          maxWidth: '50rem',
        }}
      >
        borrow rate = {pct(BORROW_BASE, 0)} + {BORROW_SLOPE} × max(0, utilization − {pct(KINK, 0)})
        <br />
        supply rate = borrow rate × utilization × {SUPPLIER_SHARE}
      </p>
      <p style={{ maxWidth: '50rem' }}>
        Borrowing a stablecoin costs a flat {pct(BORROW_BASE, 0)} a year until {pct(KINK, 0)} of it
        is lent out, then climbs steeply, to {pct(borrowRateModel(1), 0)} a year when everything is
        lent. Suppliers receive the interest borrowers pay, spread over everything supplied, less
        the {pct(1 - SUPPLIER_SHARE, 0)} Hyperliquid keeps &quot;as a buffer for future
        liquidations&quot;. Source: Hyperliquid&apos;s documentation (portfolio margin), which gives
        this formula for stablecoins only.
      </p>
    </>
  );
}
