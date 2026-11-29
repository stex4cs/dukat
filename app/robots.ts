import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/**
 * AI search and answer crawlers, named so it is explicit that they are
 * welcome. A bare `*` already allows them, but several assistants treat an
 * explicit entry as the site's stated intent, and naming them here makes it
 * a deliberate choice rather than an accident of the default.
 *
 * Recommendations from ChatGPT, Perplexity, Claude and Google's AI answers
 * are a real source of visitors for a desk like this one.
 */
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  // The legal routes are noindex. They are deliberately NOT disallowed:
  // a blocked page can still be indexed URL-only, because the crawler
  // never fetches it and so never sees the noindex.
  const disallow = ['/api/'];

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      { userAgent: AI_CRAWLERS, allow: '/', disallow },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
