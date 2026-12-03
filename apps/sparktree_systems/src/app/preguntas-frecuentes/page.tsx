import type { Metadata } from 'next'
import { FaqPage } from '@/components/sections/faq-page'
import { faqPageItems } from '@/lib/faqs'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { SITE_NAME, SOCIAL_IMAGE } from '@/lib/site'

const title = 'Preguntas frecuentes | Soporte, redes y garantías'
const description =
  'Respuestas a preguntas habituales sobre servicios de soporte TI, proyectos de redes, desarrollo de software a medida, facturación y garantías de equipamiento con SparkTree Systems.'

export const metadata: Metadata = {
  title: 'Preguntas Frecuentes | Soporte, Redes y Garantías | SparkTree Systems',
  description,
  alternates: { canonical: '/preguntas-frecuentes' },
  openGraph: {
    title,
    description,
    url: '/preguntas-frecuentes',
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

const breadcrumbs = breadcrumbSchema([
  { name: 'Inicio', path: '/' },
  { name: 'Preguntas frecuentes', path: '/preguntas-frecuentes' },
])

export default function PreguntasFrecuentesRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqPageItems)).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <FaqPage />
    </>
  )
}
