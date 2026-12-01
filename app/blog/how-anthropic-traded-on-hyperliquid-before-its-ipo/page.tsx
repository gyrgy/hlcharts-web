/** The post on ANT before and after Anthropic's listing: figures read 2026-12-01, sources in References. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { dateText } from '@/lib/blog/date-text';
import { ANT_POST as POST, postPath } from '@/lib/blog/posts';
import { PRICE_INTERVALS } from '@/lib/charts/ranges';
import { blogPosting } from '@/lib/seo/blog-posting';
import { breadcrumbList } from '@/lib/seo/breadcrumbs';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { JsonLd } from '../../components/json-ld';
import { NoJs } from '../../components/no-js';
import { PriceChart } from '../../components/price-chart';
import { PostTable } from '../post-table';

export const metadata: Metadata = pageMetadata({
  title: `${POST.title} | hlcharts`,
  description: POST.summary,
  path: postPath(POST),
  published: POST.date,
});

const DAILY = PRICE_INTERVALS.find((i) => i.id === '1d') ?? PRICE_INTERVALS[0];

export default function AntPost() {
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
          Anthropic listed on Nasdaq on 19 November 2026, under the ticker ANT. A perpetual future
          on it had already traded on Hyperliquid for 24 days. This post puts the two side by side,
          and explains why the same company has a price of 110 in one Hyperliquid market and 1,950
          in another.
        </p>

        <h2>What trades</h2>
        <p>
          <Link href="/perps/xyz/ant/">ANT</Link> is a market on trade.xyz, a{' '}
          <Link href="/learn/builder-exchanges/">builder exchange</Link> on Hyperliquid. It is a
          cash-settled perpetual that references one Class A share of Anthropic. It is not a share:
          trade.xyz&apos;s documentation says it gives no ownership, no votes, no dividends and no
          right to shares in the IPO.
        </p>
        <p>
          Before a company lists, there is no share price to follow. By the same documentation,
          trade.xyz sets a starting reference ($125 for ANT), and from then on the oracle price
          comes from the market&apos;s own order book, as a 30-minute average. After the listing,
          the market switches to outside prices, like any other stock perp there.
        </p>

        <h2>ANT against Nasdaq</h2>
        <p>All times UTC. First the prices before the listing, then both around it.</p>
        <PostTable
          labels={2}
          head={['When', 'What', 'Price']}
          rows={[
            ['26 October, 14:00 to 15:00', 'ANT on xyz, first trade', '$138.00'],
            ['26 October, 14:00 to 15:00', 'ANT on xyz, lowest and highest', '$109.05 and $138.41'],
            [
              '26 October to 18 November',
              'ANT on xyz, lowest and highest daily close',
              '$94.29 and $117.45',
            ],
            ['18 November', 'IPO price set by Anthropic', '$83.00'],
            ['18 November', 'ANT on xyz, daily close', '$98.33'],
            [
              '19 November, 16:40 to 16:45',
              'ANT on xyz, at the start and the end',
              '$110.31 and $110.37',
            ],
            ['19 November, 16:48 or 16:50 (reports differ)', 'First trade on Nasdaq', '$111.50'],
            ['19 November, 18:55', 'ANT on xyz', '$95.44'],
            ['19 November, 18:55', 'Nasdaq, as reported', '$95.69'],
            ['19 November, 21:00', 'ANT on xyz', '$96.95'],
            ['19 November, 21:00', 'Nasdaq close', '$97.17'],
            ['25 November', 'ANT on xyz, lowest since the listing', '$73.87'],
            ['1 December, 18:07', 'ANT on xyz', '$110.65'],
          ]}
        />
        <p>
          In the five minutes to 16:45, the last ones clear of the first Nasdaq trade, the perp
          moved between $110.22 and $111.17. At the Nasdaq close that day, the two were 22 cents
          apart.
        </p>

        <h2>Without a brokerage account</h2>
        <p>
          For those 24 days, ANT was open to anyone who could use trade.xyz. By its documentation,
          that takes a crypto wallet, which serves as the trading account, and USDC as collateral.
          There is no brokerage account. Positions can be long or short, with up to 10× leverage.
        </p>
        <p>
          It also trades when Nasdaq is closed: on the weekend of 28 and 29 November, about $94M
          changed hands.
        </p>
        <p>
          What it does not give is a place in the IPO. The shares went at $83; the perp never traded
          below $90 before the listing, and its holders received no shares. The same documentation
          says access is prohibited to United States persons, in the United States and in other
          restricted places, and that a position can lose everything committed to it.
        </p>

        <h2>How much traded</h2>
        <PostTable
          head={['ANT on xyz', 'Volume']}
          rows={[
            ['26 October to 18 November, 24 days', 'about $685M'],
            ['18 November', 'about $87M'],
            ['19 November, the day of the listing', 'about $1.65B'],
            ['19 November to 1 December, 18:00', 'about $6.0B'],
          ]}
        />
        <p>
          On 1 December ANT was the third busiest market on Hyperliquid, with $699M in 24 hours,
          after BTC and ETH. The rest of the ranking is on <Link href="/volume/">volume</Link>.
        </p>

        <h2>One company, two prices</h2>
        <p>
          EntropyIO, another builder exchange, has a market on Anthropic too:{' '}
          <Link href="/perps/io/anth/">ANTH</Link>, trading since 19 August. On 1 December at 18:07
          it stood at 1,950.30, against 110.65 for ANT.
        </p>
        <p>
          The units differ. By EntropyIO&apos;s documentation, its pre-IPO markets are quoted in
          company value: a price of 1 stands for $1 billion, with all shares counted (&quot;fully
          diluted&quot;). At the listing that became a fixed multiple of the share price:
          17,615,362,573 shares, so the share price × 17.615362573. Divided by it, 1,950.30 is
          $110.72 a share, 7 cents from ANT.
        </p>
        <p>Before the listing, the ratio between the two prices was lower:</p>
        <PostTable
          head={['Daily closes', 'ANTH ÷ ANT']}
          rows={[
            ['26 October to 9 November', '15.28 to 16.46'],
            ['10 to 18 November', '17.33 to 17.47'],
            ['19 November to 1 December', '17.57 to 17.65'],
          ]}
        />

        <h2>Others</h2>
        <p>
          SpaceX&apos;s perp on xyz, <Link href="/perps/xyz/spcx/">SPCX</Link>, started on 17 May
          2026; SpaceX listed in June. OpenAI, one of the markets Hyperliquid lists as pre-IPO,
          trades on EntropyIO as <Link href="/perps/io/oai/">OAI</Link>: 1,311.80 on 1 December,
          which in that market&apos;s units is $1.31 trillion.
        </p>
      </article>

      <h2>ANT now</h2>
      <PriceChart coin="xyz:ANT" label="ANT on xyz" initialInterval={DAILY} />
      <NoJs live="The price chart is live." />

      <h2>References</h2>
      <ul>
        <li>
          Prices and volumes on Hyperliquid: its public API (<code>candleSnapshot</code>,{' '}
          <code>metaAndAssetCtxs</code>). Volumes are contracts traded each hour × the average of
          that hour&apos;s first and last price.
        </li>
        <li>
          Nasdaq&apos;s prices:{' '}
          <a href="https://www.techrepublic.com/article/news-anthropic-ipo-nasdaq-trading-debut/">
            TechRepublic
          </a>
          ,{' '}
          <a href="https://www.stlpr.org/npr/2026-11-19/investors-scramble-for-a-piece-of-ai-giant-anthropic-in-blockbuster-ipo">
            NPR
          </a>{' '}
          (also SpaceX&apos;s listing) and{' '}
          <a href="https://www.foxbusiness.com/markets/anthropic-begins-trading-nasdaq-record-breaking-ipo">
            Fox Business
          </a>
          . The time of the first trade:{' '}
          <a href="https://www.aljazeera.com/economy/2026/11/19/anthropic-starts-trading-in-the-us-after-blockbuster-ipo">
            Al Jazeera
          </a>{' '}
          (16:50; also the price at 18:55) and{' '}
          <a href="https://www.nacionale.com/en/articles/what-time-does-anthropic-stock-start-trading-thursday-ant-nasdaq-first-trade">
            Nacionale
          </a>{' '}
          (16:48 and 16:50)
        </li>
        <li>
          trade.xyz documentation:{' '}
          <a href="https://docs.trade.xyz/perpetuals/markets/pre-ipo-perpetuals">
            pre-IPO perpetuals
          </a>
          ,{' '}
          <a href="https://docs.trade.xyz/perpetuals/specifications-and-schedules/pre-ipo-specification-index">
            their specifications
          </a>
          , <a href="https://docs.trade.xyz/getting-started/accessing-trade-xyz">access</a> and{' '}
          <a href="https://docs.trade.xyz/legal-and-disclaimers/general-disclaimer">disclaimer</a>
        </li>
        <li>
          EntropyIO documentation:{' '}
          <a href="https://docs.entropy.io/market-types/pre-ipo-perpetuals">pre-IPO perpetuals</a>{' '}
          and <a href="https://docs.entropy.io/asset-directory/equity-assets">equity assets</a> (the
          multiplier)
        </li>
      </ul>
      <p style={{ maxWidth: '50rem', fontSize: '0.8em', color: 'var(--muted-foreground)' }}>
        Not investment advice. hlcharts is not affiliated with Anthropic, Hyperliquid or any
        exchange named here.
      </p>
    </main>
  );
}
