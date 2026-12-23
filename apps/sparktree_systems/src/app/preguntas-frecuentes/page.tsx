import { pageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { FaqPage } from '@/components/sections/faq-page'
import { faqPageItems } from '@/lib/faqs'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'

const title = 'Preguntas frecuentes | Soporte, redes y garantías'
const description =
  'Respuestas a preguntas habituales sobre servicios de soporte TI, proyectos de redes, desarrollo de software a medida, facturación y garantías de equipamiento con SparkTree Systems.'

export const metadata: Metadata = pageMetadata({
  title: 'Preguntas Frecuentes | Soporte, Redes y Garantías | SparkTree Systems',
  description: description,
  path: '/preguntas-frecuentes',
  image: '/preguntas-frecuentes/opengraph-image',
})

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
