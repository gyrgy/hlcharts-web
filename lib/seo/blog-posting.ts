/** A post as schema.org BlogPosting data (plan §3.6), by and from hlcharts. */
import { Post, postPath } from '../blog/posts';
import { SITE_URL } from '../site';
import { OG_IMAGE_PATH, SITE_NAME } from './page-metadata';
import { LOGO_PATH, ORGANIZATION_ID } from './website-ld';

export function blogPosting(post: Post): Record<string, unknown> {
  const url = `${SITE_URL}${postPath(post)}`;
  const organization = {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}${LOGO_PATH}`,
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    inLanguage: 'en',
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    author: organization,
    publisher: organization,
  };
}
