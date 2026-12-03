import type { Metadata } from 'next'
import { ProjectsPage } from '@/components/sections/projects-page'
import { breadcrumbSchema } from '@/lib/structured-data'
import { SITE_NAME, SITE_URL } from '@/lib/site'

const title = 'Proyectos y experiencia | SparkTree Systems'
const description =
  'Cómo documentamos los proyectos de SparkTree Systems: alcance real, resultados verificables y autorización del cliente antes de publicar cada caso.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/proyectos' },
  openGraph: {
    title,
    description,
    url: '/proyectos',
    siteName: SITE_NAME,
    locale: 'es_PE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

const projectsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: title,
  description,
  url: `${SITE_URL}/proyectos`,
}

const breadcrumbs = breadcrumbSchema([
  { name: 'Inicio', path: '/' },
  { name: 'Proyectos', path: '/proyectos' },
])

export default function ProyectosRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <ProjectsPage />
    </>
  )
}
