import { pageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { HomePage } from '@/components/home/home-page'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'

export const metadata: Metadata = pageMetadata({
  title: 'SparkTree Systems | Tecnología para empresas: infraestructura, soporte y seguridad',
  description: 'Diseñamos, implementamos y gestionamos soluciones tecnológicas que conectan, protegen y potencian las operaciones de tu negocio. Infraestructura TI, soporte y seguridad para empresas en Lima y el Perú.',
  path: '/',
})

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [organizationSchema(), websiteSchema()],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, '\\u003c') }}
      />
      <HomePage />
    </>
  )
}
