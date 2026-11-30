/** The site's own schema.org data: what it names must exist, since no page shows it. */
import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { SITE_URL } from '../../site';
import { LOGO_PATH, websiteLd } from '../website-ld';

const graph = websiteLd()['@graph'] as Record<string, unknown>[];
const byType = (type: string) => graph.find((g) => g['@type'] === type) ?? {};

describe('websiteLd', () => {
  it('names the site hlcharts, published by the organization it describes', () => {
    expect(byType('WebSite')).toMatchObject({ name: 'hlcharts', url: `${SITE_URL}/` });
    expect(byType('Organization')).toMatchObject({ name: 'hlcharts', url: `${SITE_URL}/` });
    expect(byType('WebSite').publisher).toEqual({ '@id': byType('Organization')['@id'] });
  });

  it('gives a logo that the site serves', () => {
    expect(byType('Organization').logo).toBe(`${SITE_URL}${LOGO_PATH}`);
    expect(fs.existsSync(path.join(__dirname, '../../../app', LOGO_PATH))).toBe(true);
  });

  it('links no account unless it is a page of its own, never a whole service', () => {
    const accounts = (byType('Organization').sameAs ?? []) as string[];
    expect(accounts).toContain('https://x.com/hlcharts_com');
    for (const a of accounts) expect(new URL(a).pathname.length).toBeGreaterThan(1);
  });
});
