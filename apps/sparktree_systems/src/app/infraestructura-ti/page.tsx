import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'
import { getStoreServicesByCategory } from '@/lib/service-offerings'
import { breadcrumbSchema, ORGANIZATION_ID } from '@/lib/structured-data'
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from '@/lib/site'

export const revalidate = 60

const title = 'Infraestructura TI para empresas | Redes, servidores y cableado'
const description =
  'Redes, Wi-Fi, cableado estructurado, servidores y equipamiento tecnológico para empresas. Diseñamos e implementamos una infraestructura estable, segura y escalable.'

export const metadata: Metadata = {
  title: 'Infraestructura TI para empresas | SparkTree Systems',
  description,
  alternates: { canonical: '/infraestructura-ti' },
  openGraph: {
    title,
    description,
    url: '/infraestructura-ti',
    siteName: SITE_NAME,
    locale: 'es_PE',
    type: 'website',
    images: [{ ...SOCIAL_IMAGE, alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [SOCIAL_IMAGE.url],
  },
}

const infrastructureJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Infraestructura TI para empresas',
  serviceType: 'Infraestructura TI',
  description,
  url: `${SITE_URL}/infraestructura-ti`,
  areaServed: { '@type': 'Country', name: 'Perú' },
  provider: { '@id': ORGANIZATION_ID },
}

const breadcrumbs = breadcrumbSchema([
  { name: 'Inicio', path: '/' },
  { name: 'Infraestructura TI', path: '/infraestructura-ti' },
])

export default async function InfraestructuraPage() {
  const infrastructureServices = await getStoreServicesByCategory('Infraestructura TI')
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(infrastructureJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <ServicePage
        kind="infraestructura"
        infrastructureServices={infrastructureServices}
      />
    </>
  )
}
