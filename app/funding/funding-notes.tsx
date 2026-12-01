/** What the columns on /funding mean, on each of its tabs; written at build time. */

import Link from 'next/link';
import { FUNDING_POST, postPath } from '@/lib/blog/posts';

export function FundingNotes() {
  return (
    <div style={{ fontSize: '0.8em', color: 'var(--muted-foreground)', maxWidth: '50rem' }}>
      <p>
        Positive funding: longs pay shorts; negative: shorts pay longs. Per year is the hourly rate
        × 24 × 365. <b>Set by:</b> while the hour&apos;s average premium stays inside the band (the
        interest rate ± the clamp, per 8 hours), funding is the base rate: the interest rate, times
        the multiplier on builder exchanges. Outside it, the premium sets the rate.{' '}
        <b>Premium now</b> is Hyperliquid&apos;s latest sample (every 5 seconds); the hour&apos;s
        average, not one sample, sets the rate. <b>To band edge</b> is how far that sample sits
        inside (+) or outside (−) the band. The two can disagree, because one sample is not the
        hour&apos;s average: they did on 50 of 330 perps when checked (2026-10-04).
      </p>
      <p>
        Binance and Bybit: their next predicted rates, divided by their own interval (1, 4 or 8
        hours), refreshed every minute; missing where they do not list the coin or give no interval
        (<Link href={postPath(FUNDING_POST)}>why the three differ</Link>). Hyperliquid&apos;s own
        predicted rate is not a separate column: when checked (2026-10-04) it equalled the current
        rate on 154 of 178 main-exchange perps and differed only by when each was sampled on the
        rest.
      </p>
      <p>
        Interest, clamp and multiplier are each exchange&apos;s settings for that market (perpDexs).
        * marks a default: the clamp&apos;s (0.03%) is documented; the interest rate&apos;s (0.01%)
        and the multiplier&apos;s (1) are not, and are inferred from live rates. Builder exchanges
        are not in Binance&apos;s or Bybit&apos;s comparison: Hyperliquid publishes predicted rates
        for main-exchange perps only.
      </p>
    </div>
  );
}
