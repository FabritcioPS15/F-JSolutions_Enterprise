import type { Metadata, Viewport } from 'next';
import './globals.css';
import { StudioShell } from './studio-shell';
import {
  STUDIO_NAME,
  STUDIO_URL,
  studioOrganizationSchema,
  studioWebsiteSchema,
} from '@/lib/structured-data';

export const viewport: Viewport = {
  themeColor: '#10b981',
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO_URL),
  title: {
    template: '%s | SparkTree Studio',
    default: 'SparkTree Studio | Agencia de Marketing Digital en Lima - Diseño Web & SEO',
  },
  description:
    'FJ Systems S.A.C. (RUC 20616923782) — BYR Technologies / SparkTree Studio. Agencia de sistemas, diseño web profesional, SEO/GEO, branding, automatización n8n y SparkBots en Lima, Perú.',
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
    'agencia de sistemas en Lima Peru',
    'soporte especializado para empresas Lima Peru',
    'soporte TI para empresas en Lima',
    'agencia marketing digital Lima Peru',
    'diseño web Lima Perú',
    'posicionamiento SEO Lima Peru',
    'optimización GEO Perú',
    'branding empresarial Lima',
    'automatización IA n8n Peru',
    'SparkBots WhatsApp IA',
    'desarrollo web Next.js Lima',
    'estrategia digital Lima',
  ],
  authors: [{ name: 'SparkTree Studio - Agencia de Marketing Digital' }],
  alternates: {
    canonical: '/',
  },
  appleWebApp: {
    capable: true,
    title: STUDIO_NAME,
    statusBarStyle: 'default',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/assets/favicon.svg', type: 'image/svg+xml' }],
    apple: '/assets/favicon.svg',
  },
  openGraph: {
    locale: 'es_PE',
    type: 'website',
    title: 'SparkTree Studio | Agencia de Marketing Digital en Lima - Diseño Web & SEO',
    description:
      'Agencia líder de marketing digital en Lima. Diseño web profesional, posicionamiento SEO/GEO, branding y automatización con IA.',
    url: '/',
    siteName: STUDIO_NAME,
    images: [
      {
        url: '/assets/branding.webp',
        width: 1200,
        height: 630,
        alt: 'SparkTree Studio — Agencia de Marketing Digital, Diseño Web y SEO en Lima',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SparkTree Studio | Agencia de Marketing Digital en Lima',
    description:
      'Especialistas en diseño web, SEO, branding y automatización con IA. Resultados reales para empresas en Perú.',
    images: ['/assets/branding.webp'],
  },
};

const studioSchema = {
  '@context': 'https://schema.org',
  '@graph': [studioOrganizationSchema(), studioWebsiteSchema()],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studioSchema) }}
        />
        <StudioShell>{children}</StudioShell>
      </body>
    </html>
  );
}
