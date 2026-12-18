import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fira_Sans } from 'next/font/google'
import { SiteFooter } from '@/components/layout/site-footer'
import { CookieConsent } from '@/components/layout/cookie-consent'
import { ClickSpark } from '@/components/layout/click-spark'
import { EngagementPopup } from '@/components/layout/engagement-popup'
import { RobotAssistant } from '@/components/robot-assistant/robot-assistant'
import { NavigationSkeleton } from '@/components/layout/navigation-skeleton'
import { ScrollManager } from '@/components/layout/scroll-manager'
import { ThemeScript } from '@/components/theme-script'
import { serviceDefinitions } from '@/lib/services'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const firaSans = Fira_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-fira-sans',
  display: 'swap',
})

// Fija el tema claro antes del primer pintado y descarta preferencias previas.
const themeScript = `(function(){try{var r=document.documentElement;r.classList.remove('dark');r.classList.add('light');r.style.colorScheme='light';localStorage.removeItem('fj-theme');}catch(e){}})()`

const quoteCartServices = serviceDefinitions.map(({ slug, title, category }) => ({
  slug,
  title,
  category,
}))

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | FJ Systems S.A.C. · BYR Technologies',
    default:
      'FJ Systems S.A.C. (BYR Technologies) | Soporte Especializado y Agencia de Sistemas en Lima, Perú',
  },
  description:
    'FJ Systems S.A.C. (RUC 20616923782) — nombre comercial BYR Technologies. Agencia de sistemas y soporte TI especializado para empresas en Lima, Perú: infraestructura, redes, ciberseguridad y desarrollo de software.',
  keywords: [
    '20616923782',
    'RUC 20616923782',
    'FJ Systems RUC 20616923782',
    'BYR Technologies RUC 20616923782',
    'FJ Systems',
    'FJ Systems SAC',
    'FJ Systems S.A.C.',
    'FJSYSTEMS',
    'FJSISTEMS',
    'F&J Systems',
    'BYR Technologies',
    'BYRTEC',
    'BYRTECH',
    'BIRTEC',
    'BIRTECH',
    'BIRTEK',
    'BIR Technologies',
    'BYR Tecnologies',
    'SparkTree Systems',
    'agencia de sistemas en Lima Peru',
    'empresa de sistemas Lima Peru',
    'soporte especializado para empresas Lima Peru',
    'soporte TI especializado para empresas',
    'soporte TI para empresas en Lima',
    'soporte tecnico empresarial Lima Peru',
    'mantenimiento TI empresas Lima',
    'mesa de ayuda empresarial Lima',
    'infraestructura TI Lima Peru',
    'desarrollo de software a medida Lima Peru',
    'ciberseguridad para empresas Peru',
    'redes y cableado estructurado Lima',
    'equipamiento tecnologico corporativo Peru',
  ],
  alternates: {
    canonical: '/',
  },
  applicationName: 'FJ Systems S.A.C. · BYR Technologies',
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'FJ Systems S.A.C. — BYR Technologies',
    title: 'FJ Systems S.A.C. (BYR Technologies) | Agencia de Sistemas y Soporte TI para Empresas',
    description:
      'Agencia de sistemas, soporte TI para empresas, infraestructura TI, ciberseguridad y desarrollo de software a medida en Lima y el Perú.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FJ Systems S.A.C. · BYR Technologies | Soporte TI y Sistemas',
    description:
      'Agencia de sistemas, soporte TI para empresas, infraestructura y desarrollo de software en Perú.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: 'white',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={firaSans.variable}
    >
      <body className="antialiased">
        <ThemeScript script={themeScript} />
        <ScrollManager />
        <NavigationSkeleton />
        {children}
        <SiteFooter />
        <CookieConsent />
        <EngagementPopup />
        <RobotAssistant services={quoteCartServices} />
        <ClickSpark />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
