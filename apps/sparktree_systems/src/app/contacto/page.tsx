import type { Metadata } from 'next'
import { ContactPage } from '@/components/sections/contact-page'
import { breadcrumbSchema, organizationSchema } from '@/lib/structured-data'
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from '@/lib/site'

const title = 'Contacto y ventas | SparkTree Systems'
const description =
  'Hablemos de tu proyecto. Contacta a SparkTree Systems para cotizaciones de equipos, soporte TI, redes, infraestructura o desarrollo de software. Respuesta en menos de 24 horas hábiles.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contacto' },
  openGraph: {
    title,
    description,
    url: '/contacto',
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

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: title,
  description,
  url: `${SITE_URL}/contacto`,
  mainEntity: organizationSchema(),
}

const breadcrumbs = breadcrumbSchema([
  { name: 'Inicio', path: '/' },
  { name: 'Contacto', path: '/contacto' },
])

export default function ContactoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <ContactPage />
    </>
  )
}
