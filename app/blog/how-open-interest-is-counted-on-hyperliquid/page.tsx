/** The post "How open interest is counted on Hyperliquid": text and figures approved by the owner, 2026-12-01. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { dateText } from '@/lib/blog/date-text';
import { OPEN_INTEREST_POST as POST, postPath } from '@/lib/blog/posts';
import { blogPosting } from '@/lib/seo/blog-posting';
import { breadcrumbList } from '@/lib/seo/breadcrumbs';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { JsonLd } from '../../components/json-ld';
import { NoJs } from '../../components/no-js';
import { TermChart } from '../../learn/term-chart';
import { PostTable } from '../post-table';

export const metadata: Metadata = pageMetadata({
  title: `${POST.title} | hlcharts`,
  description: POST.summary,
  path: postPath(POST),
  published: POST.date,
});

const API_CALL = `curl https://api.hyperliquid.xyz/info -H 'content-type: application/json' \\
  -d '{"type":"metaAndAssetCtxs"}'`;

export default function OpenInterestPost() {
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
          Open interest is how much is held open in a market. It sounds like one number, but there
          are two ways to count it, and one is exactly twice the other. This post says which one
          Hyperliquid publishes, how you can check it yourself, and what different sites show.
        </p>

        <h2>Two ways to count the same positions</h2>
        <p>
          Every open perp contract has two holders: one is long, the other is short. Suppose Ann is
          long 1 BTC and Bob is short 1 BTC, and nobody else holds anything.
        </p>
        <ul>
          <li>
            <b>Counted once:</b> the open interest is 1 BTC.
          </li>
          <li>
            <b>Longs and shorts added together:</b> it is 2 BTC.
          </li>
        </ul>
        <p>
          Both are correct descriptions of the same market. They only become a problem when a page
          doesn&apos;t say which one it uses.
        </p>

        <h2>What Hyperliquid publishes</h2>
        <p>
          Hyperliquid&apos;s API gives each market a figure called <code>openInterest</code>, in
          contracts. Its documentation does not say how it is counted. The data does.
        </p>
        <p>
          Longs always equal shorts, so when the two are added the result is always an even number,
          counted in the market&apos;s smallest size. Counted once, it would be odd about half of
          the time.
        </p>
        <p>
          On 1 December 2026 we looked at all 358 live perps, on the main exchange and on the
          builder exchanges that others run on Hyperliquid. <b>All 358 figures were even.</b> Three
          examples:
        </p>
        <PostTable
          head={['Market', 'openInterest', 'Smallest size', 'In smallest sizes']}
          rows={[
            ['BTC', '39,145.009', '0.00001', '3,914,500,900'],
            ['ETH', '629,540.0478', '0.0001', '6,295,400,478'],
            ['HYPE', '19,286,486.78', '0.01', '1,928,648,678'],
          ]}
        />
        <p>
          So Hyperliquid&apos;s figure adds longs and shorts together. Half of it is the open
          interest with each contract counted once.
        </p>

        <h2>What it adds up to</h2>
        <p>Open interest × mark price, 1 December 2026, 10:35 UTC:</p>
        <PostTable
          head={['', 'Longs and shorts together', 'Each contract once']}
          rows={[
            ['Main exchange (179 perps)', '$6.63B', '$3.32B'],
            ['Builder exchanges (179 perps)', '$4.33B', '$2.17B'],
            ["All of Hyperliquid's perps", <b key="a">$10.96B</b>, <b key="b">$5.48B</b>],
          ]}
        />

        <h2>What other sites show</h2>
        <p>At the same time on the same day:</p>
        <PostTable
          labels={2}
          head={['Site', 'What it shows', 'Figure']}
          rows={[
            ['CoinGecko', 'Hyperliquid (Futures), 356 perps', '89,720 BTC, about $5.49B'],
            ['DefiLlama', 'Hyperliquid Perps', '$5.42B'],
            ['DefiLlama', 'trade[XYZ], the largest builder exchange', '$4.17B'],
            ['hlcharts', 'Main exchange', '$6.63B'],
            ['hlcharts', 'trade.xyz', '$4.20B'],
          ]}
        />
        <p>
          We list them next to each other without saying why they differ: that depends on how each
          site counts and which markets it includes, and only they can say. When you compare two
          figures, check that first.
        </p>

        <h2>Where it matters</h2>
        <p>
          <b>Caps.</b> Builder exchanges cap each market&apos;s open interest in dollars.
          Hyperliquid&apos;s documentation defines the cap as the &quot;sum of absolute position
          size times mark price&quot;, so longs and shorts together, the same way the published
          figure is counted. The fullest market that day was ANT on trade.xyz, at 63% of its $600M
          cap.
        </p>
        <p>
          <b>Open interest against volume.</b> Volume counts each trade once. So when open interest
          is twice the day&apos;s <Link href="/volume/">volume</Link>, as much is held open as
          traded in a day.
        </p>
        <p>
          <b>Other exchanges.</b> Before comparing Hyperliquid with another exchange, find out which
          way that exchange counts. Otherwise one of the two may be doubled.
        </p>

        <h2>Check it yourself</h2>
        <p>Ask Hyperliquid&apos;s public API for every market on the main exchange:</p>
        <pre
          style={{
            overflowX: 'auto',
            padding: '0.7rem 0.9rem',
            borderRadius: '0.5rem',
            background: 'var(--muted)',
            fontSize: '0.85em',
          }}
        >
          <code>{API_CALL}</code>
        </pre>
        <p>
          The first part of the answer gives each market&apos;s <code>szDecimals</code>, the second
          its <code>openInterest</code>. Multiply <code>openInterest</code> by 10 to the power of{' '}
          <code>szDecimals</code>: the result is even for every market.
        </p>
        <p>
          The live figures, both ways, are on <Link href="/open-interest/">open interest</Link>; the
          definitions are in the <Link href="/methodology/#open-interest">methodology</Link>.
        </p>
      </article>

      <h2>Open interest now</h2>
      <TermChart chart="oi-treemap" />
      <NoJs live="This chart and its figures are live." />
      <p style={{ maxWidth: '50rem', fontSize: '0.8em', color: 'var(--muted-foreground)' }}>
        Live, longs and shorts together: one block per exchange, one tile per live market.
      </p>

      <h2>References</h2>
      <ul>
        <li>
          Hyperliquid documentation,{' '}
          <a href="https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint/perpetuals">
            info endpoint: perpetuals
          </a>
        </li>
        <li>
          Hyperliquid documentation,{' '}
          <a href="https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/hip-3-deployer-actions">
            HIP-3 deployer actions: open interest caps
          </a>
        </li>
        <li>
          <a href="https://api.coingecko.com/api/v3/derivatives/exchanges/hyperliquid">
            CoinGecko: Hyperliquid (Futures)
          </a>{' '}
          and <a href="https://defillama.com/open-interest">DefiLlama: open interest</a>
        </li>
      </ul>
      <p style={{ fontSize: '0.8em', color: 'var(--muted-foreground)' }}>
        Not investment advice. hlcharts is not affiliated with Hyperliquid or any exchange named
        here.
      </p>
    </main>
  );
}
