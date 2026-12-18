import type { Product } from '@/lib/catalog'
import { COMPANY } from '@/lib/store-nav'

export const STORE_URL = (
  process.env.NEXT_PUBLIC_STORE_APP_URL ?? 'http://localhost:3006'
).replace(/\/$/, '')

export const STORE_NAME = 'SparkTree Store'

export function storeOrganizationSchema() {
  return {
    '@type': 'Store',
    '@id': `${STORE_URL}/#store`,
    name: STORE_NAME,
    alternateName: [
      COMPANY.name,
      'FJ SYSTEMS S.A.C.',
      'FJ SYSTEMS SAC',
      'FJ SYSTEMS',
      'FJSYSTEMS',
      'FJSISTEMS',
      'BYRTEC',
      'BYRTECH',
      'BIRTEC',
      'BIRTECH',
      'BIRTEK',
      'BIR TECHNOLOGIES',
      'BYR TECNOLOGIES',
    ],
    legalName: 'FJ SYSTEMS S.A.C.',
    taxID: COMPANY.ruc,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'RUC',
      value: COMPANY.ruc,
    },
    url: STORE_URL,
    logo: `${STORE_URL}/brand/sparktree-horizontal.png`,
    description:
      'Tienda oficial de hardware corporativo, servidores, laptops empresariales, equipos de red Cisco/MikroTik, componentes y licencias en Lima y el Perú.',
    email: COMPANY.email,
    telephone: COMPANY.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lima',
      addressRegion: 'Lima',
      addressCountry: 'PE',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Perú',
    },
    sameAs: COMPANY.socials.map((s) => s.href),
  }
}

export function storeWebsiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${STORE_URL}/#website`,
    url: STORE_URL,
    name: STORE_NAME,
    inLanguage: 'es-PE',
    publisher: { '@id': `${STORE_URL}/#store` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${STORE_URL}/productos?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function storeBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${STORE_URL}${item.path}`,
    })),
  }
}

export function productSchema(product: Product) {
  const images = (product.images?.length ? product.images : [product.image]).map((img) =>
    /^https?:\/\//i.test(img) ? img : `${STORE_URL}${img}`
  )
  const availabilityUrl =
    product.availability === 'available' || product.availability === 'limited'
      ? 'https://schema.org/InStock'
      : 'https://schema.org/PreOrder'

  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    url: `${STORE_URL}/productos/${product.slug}`,
    availability: availabilityUrl,
    itemCondition: 'https://schema.org/NewCondition',
    seller: {
      '@type': 'Organization',
      name: `${STORE_NAME} — ${COMPANY.name}`,
    },
  }
  if (typeof product.price === 'number' && Number.isFinite(product.price)) {
    offer.priceCurrency = 'PEN'
    offer.price = product.price.toFixed(2)
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: images,
    sku: product.sku || product.id,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    category: product.category,
    offers: offer,
  }
}
