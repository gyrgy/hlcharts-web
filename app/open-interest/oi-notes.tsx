/** What the figures on /open-interest count; written at build time. */
import Link from 'next/link';
import { OPEN_INTEREST_POST, postPath } from '@/lib/blog/posts';

export function OiNotes() {
  return (
    <div style={{ fontSize: '0.8em', color: 'var(--muted-foreground)', maxWidth: '50rem' }}>
      <p>
        <b>Open interest</b> is Hyperliquid&apos;s figure × the mark price. It adds longs and shorts
        together, so each open contract counts twice (
        <Link href={postPath(OPEN_INTEREST_POST)}>how we know</Link>). <b>OI ÷ volume</b> divides it
        by the last 24 hours&apos; <Link href="/volume/">traded value</Link>, in which each trade
        counts once: at 2×, as much is held open as traded in a day; a rough sign of how long
        positions stay open.
      </p>
      <p>
        <b>Caps.</b> Each builder exchange caps every market&apos;s open interest in dollars
        (Hyperliquid&apos;s documentation: &quot;sum of absolute position size times mark
        price&quot;, so longs and shorts together, as open interest is counted), and its total too.
        Cap use is open interest ÷ the cap. The main exchange does not publish its caps; it lists
        the markets at their cap, and that list includes delisted markets, which are left out here.
      </p>
    </div>
  );
}
