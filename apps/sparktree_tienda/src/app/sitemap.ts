import type { MetadataRoute } from 'next'
import { products } from '@/lib/catalog'
import { STORE_URL } from '@/lib/structured-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${STORE_URL}/`,
      lastModified,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${STORE_URL}/productos`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${STORE_URL}/buscar`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ]

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${STORE_URL}/productos/${product.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [...staticPages, ...productPages]
}
