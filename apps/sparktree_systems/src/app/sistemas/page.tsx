import { pageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'
import { getStoreServicesByCategory } from '@/lib/service-offerings'
import { breadcrumbSchema, ORGANIZATION_ID } from '@/lib/structured-data'
import { SITE_URL } from '@/lib/site'

export const revalidate = 60

const title = 'Desarrollo de software a medida | SparkTree Systems'
const description =
  'Páginas web, sistemas a medida, ERP, automatización de procesos e integraciones para empresas. Desarrollo por etapas, con alcance claro y soporte posterior.'

export const metadata: Metadata = pageMetadata({
  title: title,
  description: description,
  path: '/sistemas',
  image: '/sistemas/opengraph-image',
})

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Desarrollo de software a medida',
  serviceType: 'Desarrollo de software',
  description,
  url: `${SITE_URL}/sistemas`,
  areaServed: { '@type': 'Country', name: 'Perú' },
  provider: { '@id': ORGANIZATION_ID },
}

const breadcrumbs = breadcrumbSchema([
  { name: 'Inicio', path: '/' },
  { name: 'Desarrollo de software', path: '/sistemas' },
])

export default async function SistemasPage() {
  const softwareServices = await getStoreServicesByCategory('Desarrollo de software')
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <ServicePage kind="sistemas" softwareServices={softwareServices} />
    </>
  )
}
