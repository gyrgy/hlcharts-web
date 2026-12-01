import type { ReactNode } from 'react';
import { tableBox } from '../components/table-box';

/** A table in a post: the first `labels` columns read from the left, figures from the right. */
export function PostTable({
  head,
  rows,
  labels = 1,
}: {
  head: readonly string[];
  rows: readonly (readonly ReactNode[])[];
  labels?: number;
}) {
  const cell = (i: number) => ({
    padding: '0.25rem 0.7rem',
    textAlign: i < labels ? ('left' as const) : ('right' as const),
    borderBottom: '1px solid var(--border)',
  });
  return (
    <div {...tableBox()}>
      <table
        style={{
          borderCollapse: 'collapse',
          fontSize: '0.9em',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} style={cell(i)}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, n) => (
            <tr key={n}>
              {r.map((c, i) => (
                <td key={i} style={cell(i)}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
