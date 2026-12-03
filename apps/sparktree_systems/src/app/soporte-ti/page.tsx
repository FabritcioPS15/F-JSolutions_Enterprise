import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'
import { breadcrumbSchema, ORGANIZATION_ID } from '@/lib/structured-data'
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from '@/lib/site'

const title = 'Soporte TI para empresas | Mesa de ayuda y visitas en sitio'
const description =
  'Soporte técnico remoto y presencial, mantenimiento preventivo, configuración de software e impresoras y planes mensuales con SLA por escrito para empresas en Lima y todo el Perú.'

export const metadata: Metadata = {
  title: 'Soporte TI para empresas | SparkTree Systems',
  description,
  alternates: { canonical: '/soporte-ti' },
  openGraph: {
    title,
    description,
    url: '/soporte-ti',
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

const supportServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Soporte TI para empresas',
  serviceType: 'Soporte técnico empresarial',
  description,
  url: `${SITE_URL}/soporte-ti`,
  areaServed: { '@type': 'Country', name: 'Perú' },
  provider: { '@id': ORGANIZATION_ID },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Planes de soporte TI',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Plan Esencial',
          description: 'Hasta 10 equipos, soporte remoto 8×5, mesa de ayuda por correo, monitoreo básico y respaldo en la nube.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Plan Empresarial',
          description: 'Hasta 30 equipos, soporte remoto y visitas en sitio, SLA por escrito, ciberseguridad gestionada y respaldo.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Plan Corporativo',
          description: 'Equipos ilimitados, gestor de cuenta dedicado, auditorías, continuidad operativa y SLA personalizado.',
        },
      },
    ],
  },
}

const breadcrumbs = breadcrumbSchema([
  { name: 'Inicio', path: '/' },
  { name: 'Soporte TI', path: '/soporte-ti' },
])

export default function SoportePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(supportServiceJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <ServicePage kind="soporte" />
    </>
  )
}
