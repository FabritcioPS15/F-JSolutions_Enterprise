export const STUDIO_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sparktree.pe'
).replace(/\/$/, '')

export const STUDIO_NAME = 'SparkTree Studio'

export function studioOrganizationSchema() {
  return {
    '@type': 'ProfessionalService',
    '@id': `${STUDIO_URL}/#organization`,
    name: STUDIO_NAME,
    alternateName: [
      'BYR TECHNOLOGIES',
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
      'SparkTree',
    ],
    legalName: 'FJ SYSTEMS S.A.C.',
    taxID: '20616923782',
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'RUC',
      value: '20616923782',
    },
    url: STUDIO_URL,
    logo: `${STUDIO_URL}/assets/sparktree-horizontal.png`,
    image: `${STUDIO_URL}/assets/branding.webp`,
    description:
      'Agencia de marketing digital, diseño web profesional, posicionamiento SEO, branding, automatización n8n e inteligencia artificial (SparkBots) en Lima y todo el Perú.',
    email: 'sparktree.rs@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lima',
      addressRegion: 'Lima',
      addressCountry: 'PE',
    },
    areaServed: [
      { '@type': 'City', name: 'Lima' },
      { '@type': 'Country', name: 'Perú' },
    ],
    knowsAbout: [
      'Diseño de páginas web',
      'Posicionamiento SEO y GEO',
      'Branding e identidad visual',
      'Automatización con n8n',
      'Chatbots con Inteligencia Artificial (SparkBots)',
      'Marketing de contenidos',
      'Desarrollo de aplicaciones web',
    ],
    sameAs: [
      'https://www.linkedin.com/company/sparktree-studio-marketing-digital',
      'https://www.instagram.com/sparktree',
    ],
  }
}

export function studioWebsiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${STUDIO_URL}/#website`,
    url: STUDIO_URL,
    name: STUDIO_NAME,
    inLanguage: 'es-PE',
    publisher: { '@id': `${STUDIO_URL}/#organization` },
  }
}

export function studioBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${STUDIO_URL}${item.path}`,
    })),
  }
}

export function studioServiceSchema(service: {
  name: string
  description: string
  path: string
  serviceType: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    serviceType: service.serviceType,
    url: `${STUDIO_URL}${service.path}`,
    provider: { '@id': `${STUDIO_URL}/#organization` },
    areaServed: {
      '@type': 'Country',
      name: 'Perú',
    },
  }
}

export function studioArticleSchema(article: {
  title: string
  description: string
  path: string
  datePublished: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    mainEntityOfPage: `${STUDIO_URL}${article.path}`,
    author: {
      '@type': 'Organization',
      name: STUDIO_NAME,
    },
    publisher: { '@id': `${STUDIO_URL}/#organization` },
    inLanguage: 'es-PE',
  }
}
