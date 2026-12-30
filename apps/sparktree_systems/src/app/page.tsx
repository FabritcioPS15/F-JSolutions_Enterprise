import { pageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { HomePage } from '@/components/home/home-page'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'

export const metadata: Metadata = pageMetadata({
  title: 'Soporte TI y software para empresas | FJ Systems S.A.C.',
description: 'SparkTree Systems, unidad de FJ Systems S.A.C.: soporte TI, infraestructura y software para empresas en Lima y Perú. Conoce nuestros servicios y productos.',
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
