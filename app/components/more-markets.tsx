import Link from 'next/link';

export interface MarketLink {
  href: string;
  label: string;
}

/** Plain links to other markets at the end of a market's page (lib/markets/more-markets.ts). */
export function MoreMarkets({ title, links }: { title: string; links: readonly MarketLink[] }) {
  if (links.length === 0) return null;
  return (
    <>
      <h2>{title}</h2>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem 1rem', maxWidth: '50rem' }}>
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </p>
    </>
  );
}
