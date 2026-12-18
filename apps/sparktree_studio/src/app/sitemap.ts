import type { MetadataRoute } from 'next'
import { STUDIO_URL } from '@/lib/structured-data'

const routes: {
  path: string
  priority: number
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
}[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/services/web', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/services/seo', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/services/branding', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/services/bots', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/services/automation', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/content', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/ti', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/apps', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services/consulting', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/services/marketing', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/portfolio', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/blog/tendencias-marketing-digital-2025', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog/redes-sociales-ecommerce', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog/posicionamiento-seo-crecimiento', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog/estrategias-contenido-redes-sociales', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog/ia-marketing-digital', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog/aumentar-tasa-conversion', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/nosotros', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return routes.map((route) => ({
    url: `${STUDIO_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
