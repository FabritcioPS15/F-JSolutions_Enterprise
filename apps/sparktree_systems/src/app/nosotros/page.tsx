import { pageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { AboutPage } from '@/components/sections/about-page'
import { breadcrumbSchema, organizationSchema } from '@/lib/structured-data'
import { SITE_URL } from '@/lib/site'

const title = 'Sobre nosotros, proyectos y experiencia | SparkTree Systems'
const description =
  'Conoce a SparkTree Systems: nuestro equipo, proyectos y experiencia en infraestructura TI, soporte y desarrollo de software. Cómo trabajamos, preguntas frecuentes y contacto.'

export const metadata: Metadata = pageMetadata({
  title: title,
  description: description,
  path: '/nosotros',
  image: '/nosotros/opengraph-image',
})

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
