import type { Metadata } from 'next'
import { HowWeWorkPage } from '@/components/sections/how-we-work-page'
import { breadcrumbSchema } from '@/lib/structured-data'
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from '@/lib/site'

const title = 'Cómo trabajamos | Metodología y garantías'
const description =
  'Conoce la metodología de SparkTree Systems: diagnóstico sin costo, propuestas claras con alcance cerrado, implementación por fases, actas de entrega y acompañamiento continuo.'

export const metadata: Metadata = {
  title: 'Cómo Trabajamos | Metodología y Garantías | SparkTree Systems',
  description,
  alternates: { canonical: '/como-trabajamos' },
  openGraph: {
    title,
    description,
    url: '/como-trabajamos',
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

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: title,
  description,
  url: `${SITE_URL}/como-trabajamos`,
}

const breadcrumbs = breadcrumbSchema([
  { name: 'Inicio', path: '/' },
  { name: 'Cómo trabajamos', path: '/como-trabajamos' },
])

export default function ComoTrabajamosRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <HowWeWorkPage />
    </>
  )
}
