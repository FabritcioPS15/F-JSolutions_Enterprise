import type { Metadata } from 'next'
import { AboutPage } from '@/components/sections/about-page'
import { breadcrumbSchema, organizationSchema } from '@/lib/structured-data'
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from '@/lib/site'

const title = 'Sobre nosotros, proyectos y experiencia | SparkTree Systems'
const description =
  'Conoce a SparkTree Systems: nuestro equipo, proyectos y experiencia en infraestructura TI, soporte y desarrollo de software. Cómo trabajamos, preguntas frecuentes y contacto.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/nosotros' },
  openGraph: {
    title,
    description,
    url: '/nosotros',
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

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: title,
  description,
  url: `${SITE_URL}/nosotros`,
  mainEntity: organizationSchema(),
}

const breadcrumbs = breadcrumbSchema([
  { name: 'Inicio', path: '/' },
  { name: 'Nosotros', path: '/nosotros' },
])

export default function NosotrosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <AboutPage />
    </>
  )
}
