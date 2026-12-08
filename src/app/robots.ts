import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// Search engines and AI assistants are all welcome: being readable by ChatGPT, Claude, Perplexity
// and Gemini is part of how people find the studio. Listing the AI crawlers by name makes that
// explicit rather than relying on the catch-all rule.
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
  'Bingbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_CRAWLERS, allow: '/' },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
