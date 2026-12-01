import type { ReactNode } from 'react';

const COLOUR = { error: 'var(--destructive)', warning: 'var(--warning)' } as const;

/**
 * A line saying that live data did not load or cannot be used right now.
 * Search engines' readers get these where a visitor does not, and Google
 * showed one as a page's description (/exchanges/, 2026-12-01): kept out of
 * search results as <Waiting> is, on a div because Google ignores the
 * attribute on p.
 */
export function Problem({
  children,
  level = 'error',
  small = false,
}: {
  children: ReactNode;
  level?: keyof typeof COLOUR;
  small?: boolean;
}) {
  return (
    <div data-nosnippet="">
      <p style={{ color: COLOUR[level], maxWidth: '50rem', fontSize: small ? '0.8em' : undefined }}>
        {children}
      </p>
    </div>
  );
}
