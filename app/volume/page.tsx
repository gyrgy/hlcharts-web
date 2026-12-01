import type { Metadata } from 'next';
import { breadcrumbList } from '@/lib/seo/breadcrumbs';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { JsonLd } from '../components/json-ld';
import Link from 'next/link';
import { buildMarkets } from '@/lib/build/build-markets';
import { exchangeText } from '@/lib/static/settings-text';
import { NoJs } from '../components/no-js';
import { StaticTable } from '../components/static-table';
import { VolumeView } from './volume-view';

export const metadata: Metadata = pageMetadata({
  title: 'Hyperliquid volume, last 24 hours: every perp, spot pair and exchange | hlcharts',
  description:
    "Hyperliquid's trading volume over the last 24 hours, live: perps and spot in total, each builder exchange's share, and every market against its open interest.",
  path: '/volume/',
});

/** The text is written at build time; the numbers load live in the browser. */
export default async function VolumePage() {
  const { exchanges } = await buildMarkets();
  return (
    <main>
      <JsonLd data={breadcrumbList([{ name: 'Volume', path: '/volume/' }])} />
      <h1>Hyperliquid volume</h1>
      <p style={{ maxWidth: '50rem' }}>
        How much has traded on Hyperliquid over the last 24 hours: perps on the main exchange and
        every builder exchange, and spot, in total, by exchange and by market. Live from
        Hyperliquid&apos;s public API.
      </p>
      <VolumeView />
      <h2>What is counted</h2>
      <div style={{ maxWidth: '50rem' }}>
        <p>
          <b>Volume</b> is the value traded over the last 24 hours. The window rolls: it is not the
          day since midnight. Each market&apos;s figure is Hyperliquid&apos;s own; the totals add up
          every live perp and every spot pair quoted in USDC.
        </p>
        <p>
          <b>Left out:</b> delisted perps, and spot pairs quoted in other tokens, whose volume is in
          that token and would not add up with the rest.
        </p>
        <p>
          <b>OI ÷ volume</b> divides <Link href="/open-interest/">open interest</Link> by volume.
          Open interest counts longs and shorts, and volume counts each trade once: at 2×, as much
          is held open as traded in a day. Only the last 24 hours are shown here, no history.
          Definitions: <Link href="/methodology/#volume-24h">volume</Link>,{' '}
          <Link href="/methodology/#venue-totals">totals per exchange</Link>.
        </p>
      </div>
      <NoJs live="The total, each exchange's volume and share, and every market's volume are live.">
        <StaticTable
          caption="Exchanges with live perps"
          head={['Exchange', 'Name']}
          rows={exchanges
            .filter((e) => e.live > 0)
            .map((e) => [
              <Link key="e" href={e.path}>
                {exchangeText(e.dex)}
              </Link>,
              e.fullName ?? 'Hyperliquid main exchange',
            ])}
        />
      </NoJs>
    </main>
  );
}
