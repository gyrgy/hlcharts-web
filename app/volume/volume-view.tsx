'use client';
/**
 * `/volume`, live: the value traded over the last 24 hours, in total, by
 * exchange and by market. The figures are those of every other page (the same
 * feed, no request of its own); lib/volume says what is counted.
 */
import Link from 'next/link';
import { type ReactNode, useState } from 'react';
import { MISSING, pct, usdCompact } from '@/lib/format/format';
import { MAIN_DEX } from '@/lib/hl/constants';
import { SPOT_VENUE } from '@/lib/markets/build-spot-rows';
import { exchangePath } from '@/lib/markets/market-paths';
import { siblingVenue } from '@/lib/markets/sibling-rules';
import { sortBy } from '@/lib/markets/sort-by';
import { useMarketRows } from '@/lib/markets/use-market-rows';
import { notCounted } from '@/lib/volume/not-counted';
import { shareText } from '@/lib/volume/share-text';
import { volumeBoard, VolumeRow } from '@/lib/volume/volume-board';
import { BUSIEST_COUNT, volumeTotals } from '@/lib/volume/volume-totals';
import { volumeVenues } from '@/lib/volume/volume-venues';
import { NotReady } from '../components/not-ready';
import { Problem } from '../components/problem';
import { tableBox } from '../components/table-box';
import { Waiting } from '../components/waiting';

const venueName = (v: string): string => (v === MAIN_DEX ? 'main exchange' : v);
const ratio = (x: number | null): string =>
  x === null ? MISSING : `${x.toFixed(x < 10 ? 2 : 0)}×`;

interface Column {
  id: string;
  label: string;
  title: string;
  value: (r: VolumeRow) => number | null;
  show: (r: VolumeRow, complete: boolean) => string;
}

const COLUMNS: Column[] = [
  {
    id: 'volume',
    label: 'Volume 24 h',
    title: 'Traded value over the last 24 hours',
    value: (r) => r.volume24h,
    show: (r) => usdCompact(r.volume24h),
  },
  {
    id: 'share',
    label: 'Of its exchange',
    title: "Share of this exchange's volume; for spot, of the spot volume counted here",
    value: (r) => r.venueShare,
    show: (r) => shareText(r.venueShare, 1),
  },
  {
    id: 'total',
    label: 'Of all',
    title: 'Share of all volume counted on this page',
    value: (r) => r.totalShare,
    show: (r, complete) => (complete ? shareText(r.totalShare, 2) : MISSING),
  },
  {
    id: 'oi',
    label: 'Open interest',
    title: 'Contracts open, longs and shorts together, × mark price; spot has none',
    value: (r) => r.oiUsd,
    show: (r) => usdCompact(r.oiUsd),
  },
  {
    id: 'ratio',
    label: 'OI ÷ volume',
    title: "Open interest divided by the last 24 hours' volume",
    value: (r) => r.oiPerVolume,
    show: (r) => ratio(r.oiPerVolume),
  },
];

export function VolumeView({ notes }: { notes: ReactNode }) {
  const { client, rows, ready, startError, spotError } = useMarketRows();
  const [venue, setVenue] = useState<string | null>(null);
  const [sort, setSort] = useState<{ id: string; desc: boolean }>({ id: 'volume', desc: true });
  if (!client) return <NotReady notes={notes} />;
  if (startError)
    return (
      <NotReady notes={notes}>
        <Problem>Could not reach Hyperliquid: {startError}</Problem>
      </NotReady>
    );
  if (!ready)
    return (
      <NotReady notes={notes}>
        <Waiting>Waiting for Hyperliquid&apos;s live data…</Waiting>
      </NotReady>
    );

  const left = notCounted(
    client.universe.liveDexes(),
    client.store.dexState,
    rows.some((r) => r.kind === 'spot'),
    spotError
  );
  const complete = !left.waiting.length;
  const board = volumeBoard(rows);
  const venues = volumeVenues(rows, board);
  const totals = volumeTotals(board);
  const shown = venue === null ? board : board.filter((r) => r.venue === venue);
  const column = COLUMNS.find((c) => c.id === sort.id) ?? COLUMNS[0];
  const sorted = sortBy(shown, column.value, sort.desc);
  const td = {
    padding: '0.2rem 0.6rem',
    textAlign: 'right' as const,
    whiteSpace: 'nowrap' as const,
  };
  const th = {
    ...td,
    borderBottom: '1px solid var(--border)',
    position: 'sticky' as const,
    top: 0,
    background: 'var(--background)',
  };
  const table = {
    borderCollapse: 'collapse' as const,
    fontSize: '0.9em',
    fontVariantNumeric: 'tabular-nums' as const,
  };

  return (
    <>
      {complete ? (
        <p style={{ fontSize: '1.05em', maxWidth: '50rem' }}>
          <b>{usdCompact(totals.total)}</b> traded over the last 24 hours: perps{' '}
          <b>{usdCompact(totals.perps)}</b>, spot <b>{usdCompact(totals.spot)}</b>. The{' '}
          {BUSIEST_COUNT} busiest markets make up {pct(totals.busiestShare, 0)} of it.
        </p>
      ) : (
        <Waiting>
          Waiting for {left.waiting.map(venueName).join(', ')}: the totals appear when all have
          arrived.
        </Waiting>
      )}
      {left.missing.length > 0 && (
        <Problem level="warning">
          Not counted: {left.missing.map(venueName).join(', ')}. Hyperliquid&apos;s live data for it
          did not load or did not match its market list.
        </Problem>
      )}

      <h2>By exchange</h2>
      <div {...tableBox()}>
        <table style={table}>
          <thead>
            <tr>
              {[
                'Exchange',
                'Volume 24 h',
                'Share',
                'Busiest market',
                'Open interest',
                'OI ÷ volume',
                'Markets',
              ].map((h, i) => (
                <th key={h} style={{ ...th, textAlign: i === 0 ? 'left' : 'right' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {venues.map((v) => (
              <tr key={v.venue} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ ...td, textAlign: 'left' }}>
                  {v.venue === SPOT_VENUE ? (
                    v.label
                  ) : (
                    <Link href={exchangePath(v.venue)}>{v.label}</Link>
                  )}
                </td>
                <td style={td}>{usdCompact(v.volume24h)}</td>
                <td style={td}>{complete ? shareText(v.share, 1) : MISSING}</td>
                <td style={td}>
                  {v.busiest ? (
                    <>
                      <Link href={v.busiest.href}>{v.busiest.name}</Link>{' '}
                      {usdCompact(v.busiest.volume24h)}
                    </>
                  ) : (
                    MISSING
                  )}
                </td>
                <td style={td}>{usdCompact(v.oiUsd)}</td>
                <td style={td}>
                  {ratio(v.oiUsd !== null && v.volume24h > 0 ? v.oiUsd / v.volume24h : null)}
                </td>
                <td style={td}>{v.markets}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>By market</h2>
      <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', margin: '0 0 0.4rem' }}>
        <select
          aria-label="Exchange shown"
          value={venue ?? '*'}
          onChange={(e) => setVenue(e.target.value === '*' ? null : e.target.value)}
        >
          <option value="*">All exchanges and spot</option>
          {venues.map((v) => (
            <option key={v.venue} value={v.venue}>
              {venueName(v.venue)}
            </option>
          ))}
        </select>
        <span style={{ fontSize: '0.85em', color: 'var(--muted-foreground)' }}>
          {shown.length} {shown.length === 1 ? 'market' : 'markets'}
        </span>
      </div>
      <div {...tableBox('75vh')}>
        <table style={table}>
          <thead>
            <tr>
              <th style={{ ...th, textAlign: 'left' }}>Market</th>
              {COLUMNS.map((c) => (
                <th
                  key={c.id}
                  title={c.title}
                  style={{ ...th, cursor: 'pointer' }}
                  onClick={() => setSort({ id: c.id, desc: sort.id === c.id ? !sort.desc : true })}
                >
                  {c.label}
                  {sort.id === c.id ? (sort.desc ? ' ▼' : ' ▲') : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={r.key} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ ...td, textAlign: 'left' }}>
                  <Link href={r.href}>{r.name}</Link>{' '}
                  <span style={{ fontSize: '0.75em', color: 'var(--muted-foreground)' }}>
                    {siblingVenue(r)}
                  </span>
                </td>
                {COLUMNS.map((c) => (
                  <td key={c.id} style={td}>
                    {c.show(r, complete)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {notes}
    </>
  );
}
