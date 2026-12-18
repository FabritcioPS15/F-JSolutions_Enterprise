import type { MetadataRoute } from 'next'
import { STORE_URL } from '@/lib/structured-data'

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

const DISALLOW = ['/api/', '/mi-cuenta', '/login', '/registro', '/cotizacion']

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
    sitemap: `${STORE_URL}/sitemap.xml`,
    host: STORE_URL,
  }
}
