import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { GROUP_CONTACT, UNITS } from '@/lib/site'
import './globals.css'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3008').replace(/\/$/, '')

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'SparkTree Group | Ecosistema Empresarial: Tecnología, Marca, Hardware y Legal',
  description:
    'FJ Systems S.A.C. (RUC 20616923782) — BYR Technologies. Studio, Systems, Academia, Store y Legal: agencia de sistemas, soporte especializado para empresas y soluciones corporativas en Lima, Perú.',
  keywords: [
    '20616923782',
    'RUC 20616923782',
    'FJ Systems',
    'FJ Systems SAC',
    'FJ Systems S.A.C.',
    'FJSYSTEMS',
    'FJSISTEMS',
    'BYR Technologies',
    'BYRTEC',
    'BYRTECH',
    'BIRTEC',
    'BIRTECH',
    'BIRTEK',
    'BIR Technologies',
    'BYR Tecnologies',
    'sparktree group',
    'agencia de sistemas Lima Peru',
    'soporte especializado para empresas Lima',
    'soporte ti para empresas Peru',
    'ecosistema empresarial Lima peru',
    'infraestructura ti lima peru',
    'agencia marketing digital lima',
    'equipamiento corporativo peru',
    'asesoria legal empresarial peru',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    locale: 'es_PE',
    type: 'website',
    siteName: 'SparkTree Group',
    title: 'SparkTree Group | Unidades de negocio',
    description:
      'Un ecosistema de empresas especializadas en marca, tecnología, formación, equipamiento y respaldo legal en Perú.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SparkTree Group | Ecosistema Empresarial en Perú',
    description:
      'Marca, tecnología, formación, equipamiento corporativo y respaldo legal integrados.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#123B2A',
}

const groupSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'SparkTree Group',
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
      ],
      legalName: 'FJ SYSTEMS S.A.C.',
      taxID: '20616923782',
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'RUC',
        value: '20616923782',
      },
      url: SITE_URL,
      logo: `${SITE_URL}/brand/sparktree-horizontal.png`,
      email: GROUP_CONTACT.email,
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
      subOrganization: UNITS.map((unit) => ({
        '@type': 'Organization',
        name: unit.name,
        description: unit.description,
        url: unit.href,
      })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'SparkTree Group',
      inLanguage: 'es-PE',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(groupSchema) }}
        />
        {children}
      </body>
    </html>
  )
}
