import type { MetadataRoute } from 'next'
import { getStoreServiceCatalog } from '@/lib/service-offerings'
import { getServicePathFor } from '@/lib/services'
import { showcaseProducts } from '@/lib/showcase'
import { SITE_URL } from '@/lib/site'

const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/servicios', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/soporte-ti', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/infraestructura-ti', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/sistemas', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/nosotros', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/proyectos', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/como-trabajamos', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/cotizador-servicios', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contacto', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/preguntas-frecuentes', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/productos', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/terminos-y-condiciones', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/politica-de-privacidad', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/informacion-legal', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/libro-de-reclamaciones', priority: 0.4, changeFrequency: 'yearly' },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const serviceCatalog = await getStoreServiceCatalog()

  const pages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  const services: MetadataRoute.Sitemap = serviceCatalog.map((service) => ({
    url: `${SITE_URL}${getServicePathFor(service)}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const products: MetadataRoute.Sitemap = showcaseProducts.map((product) => ({
    url: `${SITE_URL}/productos/${product.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))
  return [...new Map([...pages, ...services, ...products].map((entry) => [entry.url, entry])).values()]
}
