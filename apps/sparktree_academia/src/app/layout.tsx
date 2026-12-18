import type { Metadata, Viewport } from 'next'
import { COURSES } from '@/lib/academy-data'
import './globals.css'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3004').replace(/\/$/, '')

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#263B73',
  colorScheme: 'light',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'SparkTree Academia | Instituto de Especialización Tecnológica & TI en Perú',
  description:
    'SparkTree Academia (FJ Systems S.A.C. · RUC 20616923782 · BYR Technologies). Instituto de tecnología en Lima, Perú: Desarrollo Web Full Stack, DevOps, Cloud, Ciberseguridad e Inteligencia Artificial.',
  keywords: [
    '20616923782',
    'RUC 20616923782',
    'FJ Systems',
    'FJ Systems SAC',
    'FJ Systems S.A.C.',
    'BYR Technologies',
    'BYRTEC',
    'BYRTECH',
    'BIRTEC',
    'instituto de tecnologia Lima peru',
    'cursos de programacion lima peru',
    'curso nextjs typescript peru',
    'academia devops cloud lima',
    'ciberseguridad empresas lima peru',
    'inteligencia artificial cursos peru',
    'sparktree academia',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'SparkTree Academia',
    title: 'SparkTree Academia | Instituto de Especialización Tecnológica & TI',
    description:
      'Cursos prácticos de Desarrollo Web, Cloud, DevOps, Ciberseguridad e IA dictados por ingenieros en producción.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SparkTree Academia | Especialización Tecnológica & TI',
    description:
      'Formación práctica en Desarrollo Web, Cloud, DevOps, Ciberseguridad e IA en Perú.',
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
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
}

const academySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: 'SparkTree Academia',
      url: SITE_URL,
      description:
        'Instituto de especialización tecnológica en desarrollo web, cloud, ciberseguridad, infraestructura TI e inteligencia artificial.',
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
    },
    {
      '@type': 'ItemList',
      name: 'Programas de SparkTree Academia',
      itemListElement: COURSES.map((course, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Course',
          name: course.title,
          description: course.shortDescription,
          provider: {
            '@type': 'EducationalOrganization',
            name: 'SparkTree Academia',
            sameAs: SITE_URL,
          },
          educationalLevel: course.level,
          inLanguage: 'es',
        },
      })),
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="bg-surface text-ink-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(academySchema) }}
        />
        {children}
      </body>
    </html>
  )
}
