import { pageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { HomePage } from '@/components/home/home-page'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'

export const metadata: Metadata = pageMetadata({
  title: 'SparkTree Systems | Tecnología para empresas',
description: 'Tecnología que simplifica lo que haces y potencia lo que puedes lograr. Software propio y a medida, infraestructura TI y soporte adaptados a tus necesidades. 🌎 Desde Perú para el mundo.',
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
