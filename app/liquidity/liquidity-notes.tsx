/** What the figures on /liquidity mean; written at build time. */
import { MEASURE_GAP_MS } from '@/lib/liquidity/measure-gap';

export function LiquidityNotes() {
  return (
    <div style={{ fontSize: '0.8em', color: 'var(--muted-foreground)', maxWidth: '50rem' }}>
      <p>
        <b>Impact spread</b> (live, perps only): the gap between the average prices to buy and to
        sell a set size at once, as a share of their midpoint, so what buying and immediately
        selling that size costs before fees. Hyperliquid measures it continuously at $20,000 on BTC
        and ETH and $6,000 on other main-exchange perps; builder exchanges do not publish their
        size, so their figures may not compare exactly. Spot has no impact prices.
      </p>
      <p>
        <b>Measure books</b> reads each shown market&apos;s order book once: the 20 live levels on
        each side and two grouped books that reach further, the same three the market pages use.{' '}
        <b>Depth</b> is the value of orders resting within the band around the mid price.{' '}
        <b>Cost</b> is how far the average fill of a market order of that size lands from the mid,
        one way: the impact spread covers a buy and a sell, so at the same size it is about the two
        costs added. Past the live levels the figures are bounds, depth &quot;at least&quot; and
        cost &quot;at most&quot;, and &quot;not measured&quot; where no book reaches. Books are read
        one market every {MEASURE_GAP_MS / 1000} s (about {Math.round(60_000 / MEASURE_GAP_MS)} a
        minute) to stay well inside Hyperliquid&apos;s allowance for each visitor; each figure is a
        snapshot, timed in the last column.
      </p>
    </div>
  );
}
