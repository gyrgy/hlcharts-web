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

export const ANT_POST: Post = {
  slug: 'how-anthropic-traded-on-hyperliquid-before-its-ipo',
  title: 'How Anthropic traded on Hyperliquid before its IPO',
  summary:
    "A perp on Anthropic traded on Hyperliquid for 24 days before the Nasdaq listing. Its prices next to Nasdaq's, and why one company has a price of 110 and of 1,950.",
  date: '2026-12-01',
};

export const FUNDING_POST: Post = {
  slug: 'why-hyperliquid-funding-rates-differ-from-binance-and-bybit',
  title: 'Why Hyperliquid funding rates differ from Binance and Bybit',
  summary:
    'One week of funding payments on Hyperliquid, Binance and Bybit for 168 coins: what each paid, the formula they share, the premium, the intervals and the caps.',
  date: '2026-12-01',
};

export const POSTS: Post[] = [FUNDING_POST, ANT_POST, OPEN_INTEREST_POST];

export const postPath = (post: Post): string => `/blog/${post.slug}/`;
