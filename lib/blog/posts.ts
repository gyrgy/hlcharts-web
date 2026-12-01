/**
 * The posts, newest first: the blog's list, the sitemap, llms.txt and each
 * post's head read this. A slug never changes once published (plan §6).
 */
export interface Post {
  slug: string;
  title: string;
  /** One sentence: the list, the search result and the link preview. */
  summary: string;
  /** Day published, "2026-12-01". */
  date: string;
}

export const OPEN_INTEREST_POST: Post = {
  slug: 'how-open-interest-is-counted-on-hyperliquid',
  title: 'How open interest is counted on Hyperliquid',
  summary:
    "Hyperliquid's open interest adds longs and shorts together. How to check it yourself, what it adds up to, and what different sites show.",
  date: '2026-12-01',
};

export const POSTS: Post[] = [OPEN_INTEREST_POST];

export const postPath = (post: Post): string => `/blog/${post.slug}/`;
