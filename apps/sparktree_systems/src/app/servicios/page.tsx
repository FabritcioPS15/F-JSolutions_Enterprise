import type { Metadata } from 'next'
import { ServicesPage } from '@/components/sections/services-page'
import { servicesFaqs } from '@/lib/faqs'
import { breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { SITE_NAME, SOCIAL_IMAGE } from '@/lib/site'

const title = 'Servicios TI para empresas | SparkTree Systems'
const description =
  'Soporte TI, redes, servidores, ciberseguridad, respaldos y desarrollo de software. Planes para empresas con diagnóstico sin costo.'

export const metadata: Metadata = {
  title: 'Servicios TI para empresas',
  description,
  alternates: { canonical: '/servicios' },
  openGraph: {
    title,
    description,
    url: '/servicios',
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
  { name: 'Servicios TI', path: '/servicios' },
])

export default function ServiciosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(servicesFaqs)).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <ServicesPage />
    </>
  )
}
