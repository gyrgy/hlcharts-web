/** `/blog/`: the posts, newest first. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { dateText } from '@/lib/blog/date-text';
import { POSTS, postPath } from '@/lib/blog/posts';
import { breadcrumbList } from '@/lib/seo/breadcrumbs';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { JsonLd } from '../components/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Blog: how Hyperliquid data is counted | hlcharts',
  description:
    'Posts on Hyperliquid data: how each figure is counted, what it adds up to, and how to check it yourself.',
  path: '/blog/',
});

export default function BlogPage() {
  return (
    <main style={{ maxWidth: '50rem' }}>
      <JsonLd data={breadcrumbList([{ name: 'Blog', path: '/blog/' }])} />
      <h1>Blog</h1>
      {POSTS.map((p) => (
        <article key={p.slug} style={{ margin: '1.5rem 0' }}>
          <h2 style={{ margin: 0 }}>
            <Link href={postPath(p)}>{p.title}</Link>
          </h2>
          <p style={{ margin: '0.2rem 0', fontSize: '0.85em', color: 'var(--muted-foreground)' }}>
            <time dateTime={p.date}>{dateText(p.date)}</time>
          </p>
          <p style={{ margin: 0 }}>{p.summary}</p>
        </article>
      ))}
    </main>
  );
}
