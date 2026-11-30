import type { CSSProperties, ReactNode } from 'react';

/**
 * The line in place of live data that has not arrived. Search engines' readers
 * often see nothing else there, and Google showed it as a page's description
 * (/exchanges/, 2026-11-30): data-nosnippet keeps it out of search results.
 * Google reads that attribute on span, div and section only, not on p.
 */
export function Waiting({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div data-nosnippet="">
      <p style={{ color: 'var(--muted-foreground)', ...style }}>{children}</p>
    </div>
  );
}
