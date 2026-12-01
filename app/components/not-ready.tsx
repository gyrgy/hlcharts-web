import type { ReactNode } from 'react';

/**
 * A live page's state before its data: what it is waiting for, and its notes
 * all the same. They are written at build time, so search engines, which often
 * see no live data, read them too. The room kept above them holds them where
 * they will be, so they do not jump when the tables arrive (layout shift).
 */
export function NotReady({
  notes,
  children,
  room = '56rem',
}: {
  notes: ReactNode;
  children?: ReactNode;
  /** About the height of the live part, when it is shorter than a screen. */
  room?: string;
}) {
  return (
    <>
      <div style={{ minHeight: room }}>{children}</div>
      {notes}
    </>
  );
}
