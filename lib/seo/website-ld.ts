import { CONTACT_EMAIL, SITE_URL, X_URL } from '../site';
import { SITE_NAME } from './page-metadata';

/** Other names for the site, most important first. Not "Hyperliquid Charts": the site is not Hyperliquid's. */
const ALTERNATE_NAMES = ['HL Charts', 'hlcharts.com'];
/** Square, 180 pixels (scripts/make-icons.mjs). */
export const LOGO_PATH = '/apple-icon.png';
const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * The site and the name behind it as schema.org data, on the home page only:
 * Google read "hlcharts" as a misspelling of Highcharts (2026-11-30). `sameAs`
 * names only accounts that are hlcharts' own.
 */
export function websiteLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        alternateName: ALTERNATE_NAMES,
        url: `${SITE_URL}/`,
        description:
          "Live Hyperliquid markets, funding rates, open interest, liquidity and lending, from Hyperliquid's public API.",
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: ALTERNATE_NAMES,
        url: `${SITE_URL}/`,
        email: CONTACT_EMAIL,
        logo: `${SITE_URL}${LOGO_PATH}`,
        sameAs: [X_URL],
      },
    ],
  };
}
