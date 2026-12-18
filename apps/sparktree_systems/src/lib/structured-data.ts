import { EMPRESA } from './constants'
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from './site'

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Calle Los Claveles 404',
  addressLocality: 'San Juan de Miraflores',
  addressRegion: 'Lima',
  addressCountry: 'PE',
} as const

const BRAND_ALIASES = [
  'BYR TECHNOLOGIES',
  'FJ SYSTEMS',
  'FJ SYSTEMS SAC',
  'FJ SYSTEMS S.A.C.',
  'FJSYSTEMS',
  'FJSISTEMS',
  'F&J Systems S.A.C.',
  'BYRTEC',
  'BYRTECH',
  'BIRTEC',
  'BIRTECH',
  'BIRTEK',
  'BIR TECHNOLOGIES',
  'BYR TECNOLOGIES',
  'SparkTree Systems',
]

const KNOWS_ABOUT = [
  'Agencia de sistemas',
  'Soporte TI para empresas',
  'Infraestructura TI',
  'Soporte técnico empresarial',
  'Redes y conectividad',
  'Cableado estructurado',
  'Servidores y almacenamiento',
  'Ciberseguridad para empresas',
  'Respaldos y continuidad operativa',
  'Desarrollo de software a medida',
  'Sistemas web y ERP',
  'Equipamiento empresarial',
]

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: BRAND_ALIASES,
    legalName: EMPRESA.nombre,
    taxID: EMPRESA.ruc,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'RUC',
      value: EMPRESA.ruc,
    },
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/logos/logo.png`,
    },
    image: `${SITE_URL}${SOCIAL_IMAGE.url}`,
    description:
      'FJ SYSTEMS S.A.C. (RUC 20616923782) — BYR TECHNOLOGIES. Agencia de sistemas y soporte TI especializado para empresas en Lima, Perú: infraestructura TI, redes, ciberseguridad, equipamiento y desarrollo de software a medida.',
    email: EMPRESA.email,
    telephone: EMPRESA.telefono,
    address: POSTAL_ADDRESS,
    areaServed: [
      { '@type': 'City', name: 'Lima' },
      { '@type': 'Country', name: 'Perú' },
    ],
    sameAs: [
      EMPRESA.redesSociales.linkedin,
      EMPRESA.redesSociales.facebook,
      EMPRESA.redesSociales.instagram,
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: EMPRESA.telefono,
        email: EMPRESA.email,
        areaServed: 'PE',
        availableLanguage: ['es'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: EMPRESA.telefono,
        email: EMPRESA.emailSoporte,
        areaServed: 'PE',
        availableLanguage: ['es'],
      },
    ],
    knowsAbout: KNOWS_ABOUT,
  }
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: 'es-PE',
    publisher: { '@id': ORGANIZATION_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/buscar?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}
