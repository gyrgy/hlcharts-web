'use client';
/**
 * `/lending`, live (plan §3.3): the board of every token in the lending reply,
 * the stablecoin and collateral totals, and the rates explained from the
 * documented formula for each stablecoin whose live rates follow it.
 */
import type { ReactNode } from 'react';
import { INFO } from '@/lib/hl/constants';
import { AllBorrowLendReserveStates } from '@/lib/hl/types';
import { amountCompact, MISSING, pct, usdCompact } from '@/lib/format/format';
import { lendingRows, LendingRow } from '@/lib/lending/lending-rows';
import {
  BORROW_BASE,
  BORROW_SLOPE,
  borrowRateModel,
  KINK,
  SUPPLIER_SHARE,
  supplyRateModel,
} from '@/lib/lending/rate-model';
import { useLiveClient } from '@/lib/live/use-live-client';
import { usePolledInfo } from '@/lib/live/use-polled-info';
import { NotReady } from '../components/not-ready';
import { Problem } from '../components/problem';
import { RateCurveChart } from '../components/rate-curve-chart';
import { tableBox } from '../components/table-box';
import { Waiting } from '../components/waiting';

/** The lending state: every minute on this page (plan §3.2). */
const LENDING_POLL_MS = 60_000;

const td = {
  padding: '0.25rem 0.7rem',
  textAlign: 'right' as const,
  fontVariantNumeric: 'tabular-nums' as const,
  verticalAlign: 'top' as const,
};
const small = { fontSize: '0.8em', color: 'var(--muted-foreground)' };

function Amount({ usd, tokens, name }: { usd: number; tokens: number; name: string }) {
  return (
    <>
      {usdCompact(usd)}
      <br />
      <span style={small}>
        {amountCompact(tokens)} {name}
      </span>
    </>
  );
}

function Explained({ r }: { r: LendingRow }) {
  const gap = KINK - r.utilization;
  return (
    <li>
      <b>{r.name}</b>: {pct(r.utilization, 1)} lent out,{' '}
      {gap >= 0
        ? `${(gap * 100).toFixed(1)} points below the kink, so borrowers pay the base ${pct(r.borrowRate, 2)}`
        : `${(-gap * 100).toFixed(1)} points above the kink, so borrowers pay ${pct(BORROW_BASE, 0)} + ${BORROW_SLOPE} × ${pct(-gap, 1)} = ${pct(r.borrowRate, 2)}`}
      . Suppliers earn {pct(r.borrowRate, 2)} × {pct(r.utilization, 1)} × {SUPPLIER_SHARE} ={' '}
      {pct(supplyRateModel(r.borrowRate, r.utilization), 2)}.
    </li>
  );
}

/** About the table's height: a row per token. */
const ROOM = '21.5rem';

export function LendingBoard({ notes }: { notes: ReactNode }) {
  const { client } = useLiveClient();
  const reply = usePolledInfo<AllBorrowLendReserveStates>(
    client,
    { type: INFO.allBorrowLendReserveStates },
    LENDING_POLL_MS
  );
  if (!client) return <NotReady notes={notes} room={ROOM} />;
  if (!reply.data) {
    return (
      <NotReady notes={notes} room={ROOM}>
        {reply.error ? (
          <Problem>Could not load the lending market: {reply.error}</Problem>
        ) : (
          <Waiting>Loading the lending market…</Waiting>
        )}
      </NotReady>
    );
  }

  const rows = lendingRows(reply.data, client.universe.tokenNames);
  const stable = rows.filter((r) => !r.collateral);
  const collateral = rows.filter((r) => r.collateral);
  const sum = (rs: LendingRow[], k: 'suppliedUsd' | 'borrowedUsd'): number =>
    rs.reduce((s, r) => s + r[k], 0);
  const onModel = stable.filter((r) => r.borrowFollowsModel && r.supplyFollowsModel);
  const offModel = rows.filter((r) => r.borrowFollowsModel === false || !r.supplyFollowsModel);
  const th = { ...td, borderBottom: '1px solid var(--border)' };

  return (
    <>
      {reply.error && <Problem level="warning">Last refresh failed: {reply.error}</Problem>}
      <p style={{ fontSize: '1.05em' }}>
        Stablecoins: <b>{usdCompact(sum(stable, 'suppliedUsd'))}</b> supplied,{' '}
        <b>{usdCompact(sum(stable, 'borrowedUsd'))}</b> borrowed.
        {collateral.length > 0 && (
          <>
            {' '}
            Collateral posted: <b>{usdCompact(sum(collateral, 'suppliedUsd'))}</b> (
            {collateral.map((r) => r.name).join(', ')}).
          </>
        )}
      </p>
      <div {...tableBox()}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.9em' }}>
          <thead>
            <tr>
              {[
                'Token',
                'Supplied',
                'Borrowed',
                'Lent out',
                'Supply rate',
                'Borrow rate',
                'LTV',
              ].map((h, i) => (
                <th key={h} style={{ ...th, textAlign: i === 0 ? 'left' : 'right' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.token} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ ...td, textAlign: 'left' }}>
                  {r.name}
                  <br />
                  <span style={small}>{r.collateral ? 'collateral' : 'lent out'}</span>
                </td>
                <td style={td}>
                  <Amount usd={r.suppliedUsd} tokens={r.supplied} name={r.name} />
                </td>
                <td style={td}>
                  <Amount usd={r.borrowedUsd} tokens={r.borrowed} name={r.name} />
                </td>
                <td style={td}>{pct(r.utilization, 1)}</td>
                <td style={td}>{pct(r.supplyRate, 2)}</td>
                <td style={td}>{pct(r.borrowRate, 2)}</td>
                <td style={td}>{r.collateral ? r.ltv : MISSING}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {notes}
      {onModel.length > 0 && (
        <>
          <ul style={{ maxWidth: '50rem' }}>
            {onModel.map((r) => (
              <Explained key={r.token} r={r} />
            ))}
          </ul>
          <RateCurveChart rows={onModel} />
        </>
      )}
      {offModel.length > 0 && (
        <Problem level="warning">
          The rates Hyperliquid reports for {offModel.map((r) => r.name).join(', ')} do not follow
          the documented formula right now, so they are shown as reported and not explained here.
        </Problem>
      )}
    </>
  );
}
