/** What /volume counts; written at build time. */
import Link from 'next/link';

export function VolumeNotes() {
  return (
    <>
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
    </>
  );
}
