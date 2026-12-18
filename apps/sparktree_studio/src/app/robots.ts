import type { MetadataRoute } from 'next'
import { STUDIO_URL } from '@/lib/structured-data'

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Bingbot',
]

const DISALLOW = ['/admin/', '/PortfolioEditor', '/api/']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOW,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: DISALLOW,
      })),
    ],
    sitemap: `${STUDIO_URL}/sitemap.xml`,
    host: STUDIO_URL,
  }
}
