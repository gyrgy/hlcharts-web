/** Posts: each has its page, a place in the site's lists, and a head that says what it is. */
import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { blogPosting } from '../../seo/blog-posting';
import { pageMetadata } from '../../seo/page-metadata';
import { SITE_URL } from '../../site';
import { SITE_PAGES } from '../../site-pages';
import { dateText } from '../date-text';
import { POSTS, postPath } from '../posts';

const APP = path.join(__dirname, '../../../app');

describe('posts', () => {
  it('have a page each, and no page is missing from the list', () => {
    const pages = fs
      .readdirSync(path.join(APP, 'blog'), { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name);
    expect(pages.sort()).toEqual(POSTS.map((p) => p.slug).sort());
  });

  it('are in the site list, so in the sitemap and llms.txt', () => {
    for (const p of POSTS) expect(SITE_PAGES.map((s) => s.path)).toContain(postPath(p));
  });

  it('are listed newest first, with real dates and safe slugs', () => {
    const dates = POSTS.map((p) => p.date);
    expect([...dates].sort().reverse()).toEqual(dates);
    for (const p of POSTS) {
      expect(new Date(`${p.date}T00:00:00Z`).toISOString().slice(0, 10)).toBe(p.date);
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
    }
    expect(dateText('2026-12-01')).toBe('1 December 2026');
  });

  it('say in their head what they are', () => {
    for (const p of POSTS) {
      const ld = blogPosting(p);
      expect(ld).toMatchObject({
        '@type': 'BlogPosting',
        headline: p.title,
        datePublished: p.date,
      });
      expect(ld.url).toBe(`${SITE_URL}${postPath(p)}`);
    }
    const head = { title: 't', description: 'd', path: '/x/' };
    expect(pageMetadata({ ...head, published: '2026-12-01' }).openGraph).toMatchObject({
      type: 'article',
      publishedTime: '2026-12-01',
    });
    expect(pageMetadata(head).openGraph).toMatchObject({ type: 'website' });
  });
});
