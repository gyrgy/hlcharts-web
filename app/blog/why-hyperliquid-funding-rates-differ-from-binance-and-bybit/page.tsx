/** The post on funding on three exchanges: text approved by the owner 2026-12-01, figures of 24 to 30 November 2026. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { dateText } from '@/lib/blog/date-text';
import { FUNDING_POST as POST, postPath } from '@/lib/blog/posts';
import { blogPosting } from '@/lib/seo/blog-posting';
import { breadcrumbList } from '@/lib/seo/breadcrumbs';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { FundingChart } from '../../components/funding-chart';
import { JsonLd } from '../../components/json-ld';
import { NoJs } from '../../components/no-js';
import { PostTable } from '../post-table';

export const metadata: Metadata = pageMetadata({
  title: `${POST.title} | hlcharts`,
  description: POST.summary,
  path: postPath(POST),
  published: POST.date,
});

/** A coin's name, linked to its perp's page. */
const coin = (name: string) => (
  <Link key={name} href={`/perps/${name.toLowerCase()}/`}>
    {name}
  </Link>
);

export default function FundingPost() {
  return (
    <main>
      <article style={{ maxWidth: '50rem' }}>
        <JsonLd data={blogPosting(POST)} />
        <JsonLd
          data={breadcrumbList([
            { name: 'Blog', path: '/blog/' },
            { name: POST.title, path: postPath(POST) },
          ])}
        />
        <p style={{ fontSize: '0.85em' }}>
          <Link href="/blog/">Blog</Link> ›
        </p>
        <h1>{POST.title}</h1>
        <p style={{ fontSize: '0.85em', color: 'var(--muted-foreground)' }}>
          Published <time dateTime={POST.date}>{dateText(POST.date)}</time> · hlcharts
        </p>
        <p>
          <Link href="/learn/funding/">Funding</Link> is the payment between longs and shorts that
          keeps a perpetual future near the price of its asset. The same coin has a different rate
          on each exchange. This post puts one week of payments side by side, then goes through what
          sets each rate.
        </p>

        <h2>One week on three exchanges</h2>
        <p>
          What a long position of $10,000 paid in funding from 24 to 30 November 2026, if its value
          stayed at $10,000. In brackets, the same as a yearly rate. A minus means that the long
          received it.
        </p>
        <PostTable
          head={['', 'Hyperliquid', 'Binance', 'Bybit']}
          rows={[
            [coin('BTC'), '$5.59 (2.92%)', '$12.60 (6.57%)', '$6.24 (3.25%)'],
            [coin('ETH'), '$12.75 (6.65%)', '$9.93 (5.18%)', '$6.27 (3.27%)'],
            [coin('SOL'), '$7.71 (4.02%)', '$9.65 (5.03%)', '$7.56 (3.94%)'],
            [coin('HYPE'), '$16.29 (8.50%)', '$18.30 (9.54%)', '$9.12 (4.75%)'],
            [coin('XRP'), '$4.84 (2.52%)', '$7.99 (4.17%)', '$1.98 (1.03%)'],
            [coin('DOGE'), '$1.47 (0.76%)', '$5.62 (2.93%)', '$5.84 (3.05%)'],
            [coin('XMR'), '−$42.74 (−22.28%)', '$39.10 (20.39%)', '−$15.38 (−8.02%)'],
            ['Median of 168 coins', '4.18%', '3.40%', '3.34%'],
          ]}
        />
        <p>
          The 168 coins are all those with a live perp on Hyperliquid&apos;s main exchange, Binance
          and Bybit on 1 December. Over the week, the highest of the three rates was on Hyperliquid
          for 61 of them, on Binance for 41 and on Bybit for 66.
        </p>
        <p>Compared two by two:</p>
        <PostTable
          head={['', 'Opposite signs', 'Median gap, per year', 'Gap over 10 points']}
          rows={[
            ['Hyperliquid and Binance', '34 of 168', '4.57 points', '41 of 168'],
            ['Hyperliquid and Bybit', '40 of 168', '5.65 points', '55 of 168'],
            ['Binance and Bybit', '38 of 168', '4.96 points', '31 of 168'],
          ]}
        />
        <p>
          Opposite signs means that over the week longs paid on one exchange and were paid on the
          other, as with XMR above.
        </p>

        <h2>The part that is the same</h2>
        <p>All three start from the same formula, for a rate per 8 hours:</p>
        <p
          style={{
            fontFamily: 'ui-monospace, monospace',
            fontSize: '0.9em',
            background: 'var(--muted)',
            padding: '0.5rem',
          }}
        >
          rate = average premium + clamp(0.01% − average premium, −0.05%, +0.05%)
        </p>
        <p>
          The <Link href="/learn/premium/">premium</Link> is how far the perp&apos;s order book is
          from a reference made of spot prices. The clamp limits the second part to 0.05% either
          way. So as long as the average premium is between −0.04% and +0.06%, the rate is exactly
          0.01% per 8 hours, or 10.95% a year. (Hyperliquid&apos;s documentation writes 11.6%, the
          same rate compounded. A few contracts start from 0 instead of 0.01%, such as BNB on
          Binance.)
        </p>
        <p>
          That exact rate was paid in 59.7% of Hyperliquid&apos;s 28,224 payments of the week, 42.2%
          of Binance&apos;s 6,304 and 54.6% of Bybit&apos;s 6,239.
        </p>

        <h2>How often it is paid</h2>
        <p>
          The payment is the rate per 8 hours, scaled to the time between two payments. On 1
          December, for the 168 coins:
        </p>
        <PostTable
          head={['Paid every', 'Hyperliquid', 'Binance', 'Bybit']}
          rows={[
            ['hour', '168', '3', '3'],
            ['4 hours', '–', '106', '102'],
            ['8 hours', '–', '59', '63'],
          ]}
        />
        <p>
          So the same figure on the screen can stand for different rates: 0.01% is 10.95% a year if
          paid every 8 hours, 21.9% if every 4 hours, and 87.6% if every hour. To compare two rates,
          divide each by its own hours first.
        </p>
        <p>
          On Bybit, this scaling of the whole rate is new. Before it, the premium counted in full at
          every payment, also when paid every 4 hours; with the new formula, half of the rate is
          paid then. Bybit introduced it in three batches, from 24 November to 1 December, so the
          week above includes both. An example, {coin('TRUMP')}, paid every 4 hours, with the two
          formulas applied to Bybit&apos;s published premium:
        </p>
        <PostTable
          head={['Payment', 'Average premium', 'Earlier formula', 'New formula', 'Paid']}
          rows={[
            ['28 November, 08:00', '−0.0759%', '−0.0259%', '−0.0129%', '−0.0264%'],
            ['1 December, 16:00', '−0.0692%', '−0.0192%', '−0.0096%', '−0.0101%'],
          ]}
        />
        <p>Contracts paid every 8 hours, such as BTC, ETH and SOL, are the same under both.</p>

        <h2>The part that differs: the premium</h2>
        <p>
          Each exchange measures the premium in its own order book, against its own reference price.
          Hyperliquid&apos;s reference for BTC is the weighted median of seven exchanges&apos; spot
          prices, with Binance counting three times, OKX and Bybit twice, and Kraken, KuCoin, Gate
          and MEXC once. Binance&apos;s reference is a weighted average of prices on major spot
          exchanges, Bybit&apos;s one of the top six spot pairs by volume.
        </p>
        <p>The time over which it is averaged differs too:</p>
        <ul>
          <li>
            <b>Hyperliquid:</b> one hour, sampled every 5 seconds.
          </li>
          <li>
            <b>Binance and Bybit:</b> the whole time between two payments, with the later samples
            counting more. On Binance, all samples count the same for a coin paid every hour.
          </li>
        </ul>
        <p>BTC over the week, each payment as a yearly rate:</p>
        <PostTable
          head={['', 'Payments', 'Lowest', 'Highest', 'Negative']}
          rows={[
            ['Hyperliquid', '168', '−15.86%', '10.95%', '69'],
            ['Binance', '21', '1.27%', '10.79%', '0'],
            ['Bybit', '21', '−1.66%', '10.88%', '3'],
          ]}
        />

        <h2>The caps</h2>
        <ul>
          <li>
            <b>Hyperliquid:</b> 0.5% an hour, for every coin. It was 4% an hour; the documentation
            gave 4% on 22 October and 0.5% on 15 November.
          </li>
          <li>
            <b>Binance and Bybit:</b> set per contract and per payment. On 1 December, for BTC,
            ±0.3% per 8 hours on Binance and ±0.333% on Bybit. Binance has ±2% a payment for 150 of
            the 168 coins, whether paid every hour, every 4 hours or every 8.
          </li>
        </ul>
        <p>
          {coin('BIGTIME')} reached all three caps on 25 November. The table adds up the payments,
          rounded; a minus means that shorts paid longs.
        </p>
        <PostTable
          head={['25 November, UTC', 'Hyperliquid', 'Binance', 'Bybit']}
          rows={[
            ['00:00 to 04:00', '−0.536%', '−0.583%', '−0.474%'],
            ['04:00 to 08:00', '−2.000%', '−2.000%', '−2.000%'],
            ['08:00 to 16:00', '−4.000%', '−7.555%', '−7.466%'],
            ['16:00 to 24:00', '−2.206%', '−1.831%', '−1.858%'],
            ['The whole day', '−8.742%', '−11.968%', '−11.798%'],
          ]}
        />
        <p>
          From 04:00 to 16:00, Hyperliquid paid the cap, −0.5%, in each of the 12 hours. Without it,
          the formula gave between −0.53% and −2.19% an hour. Binance and Bybit paid −2% at 08:00,
          their limit, and then changed BIGTIME to hourly payments: the first of them, at 09:00, was
          −1.56% on Binance and −1.58% on Bybit. Both document it: after a payment at the limit, the
          next ones are hourly.
        </p>

        <h2>The rate on the screen</h2>
        <p>
          The rate shown during an interval is a prediction, and it moves until the payment. By
          Binance&apos;s help page, the one shown there covers the last 8 hours, not only the time
          since the last payment. BTC on 1 December, UTC, per year:
        </p>
        <PostTable
          head={['', 'Hyperliquid', 'Binance', 'Bybit']}
          rows={[
            ['Next payment', '19:00', '00:00', '00:00'],
            ['Predicted at 18:26', '−18.44%', '5.15%', '5.01%'],
            ['Predicted at 18:54', '−7.89%', '6.76%', '5.11%'],
            ['Paid at 19:00', '−6.28%', '', ''],
          ]}
        />

        <h2>Compare them yourself</h2>
        <p>
          The three rates side by side, live and all per year, are on{' '}
          <Link href="/funding/">funding</Link>; the definitions are in the{' '}
          <Link href="/methodology/#funding">methodology</Link>. Each exchange also publishes what
          was really paid: <code>fundingHistory</code> on Hyperliquid,{' '}
          <code>/fapi/v1/fundingRate</code> on Binance and <code>/v5/market/funding/history</code>{' '}
          on Bybit. Adding up the payments of the same hours compares them without any conversion.
        </p>
      </article>

      <h2>BTC&apos;s funding on Hyperliquid now</h2>
      <FundingChart coin="BTC" label="BTC" />
      <NoJs live="The funding chart is live." />

      <h2>References</h2>
      <ul>
        <li>
          Payments: the three calls named above, read on 1 December 2026, 18:55 to 19:15 UTC. Yearly
          rates are the week&apos;s sum × 365 ÷ 7, not compounded. Predicted rates:
          Hyperliquid&apos;s <code>predictedFundings</code>, which gives all three.
        </li>
        <li>
          Intervals and caps: Binance <code>/fapi/v1/fundingInfo</code>, Bybit{' '}
          <code>/v5/market/tickers</code>, 1 December 2026, 18:54 UTC.
        </li>
        <li>
          Hyperliquid documentation:{' '}
          <a href="https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding">funding</a> and{' '}
          <a href="https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/oracle">oracle</a>; the
          funding page{' '}
          <a href="https://web.archive.org/web/20261022033354/https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding">
            as archived on 22 October 2026
          </a>{' '}
          and{' '}
          <a href="https://web.archive.org/web/20261115141507/https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding">
            on 15 November
          </a>
        </li>
        <li>
          Bybit:{' '}
          <a href="https://www.bybit.com/en/help-center/article/Introduction-to-Funding-Rate">
            introduction to funding rate
          </a>
          ,{' '}
          <a href="https://www.bybit.com/en/help-center/article/Index-Price-Calculation">
            index price calculation
          </a>{' '}
          and the{' '}
          <a href="https://announcements.bybit.com/en/article/update-to-funding-rate-calculation-formula-for-perpetual-contracts--art9f3b40f8766e/">
            announcement of 19 November 2026
          </a>
        </li>
        <li>
          Binance:{' '}
          <a href="https://www.binance.com/en/support/faq/360033525031">
            introduction to funding rates
          </a>
          , as updated on 6 March 2026
        </li>
      </ul>
      <p style={{ maxWidth: '50rem', fontSize: '0.8em', color: 'var(--muted-foreground)' }}>
        Not investment advice. hlcharts is not affiliated with Hyperliquid, Binance or Bybit.
      </p>
    </main>
  );
}
