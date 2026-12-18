import type { Metadata, Viewport } from 'next'
import { Fira_Sans } from 'next/font/google'
import { StoreFooter } from '@/components/store-footer'
import { StoreHeader } from '@/components/store-header'
import { products, getTaxonomyCategory } from '@/lib/catalog'
import { listBrands, listCategories } from '@/lib/catalog-query'
import { STORE_NAME, STORE_URL, storeOrganizationSchema, storeWebsiteSchema } from '@/lib/structured-data'
import './globals.css'

const firaSans = Fira_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-fira-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(STORE_URL),
  title: {
    template: '%s | SparkTree Store',
    default: 'SparkTree Store | Tienda Oficial de Hardware & Equipamiento TI en Perú',
  },
  description:
    'Tienda oficial de FJ Systems S.A.C. (RUC 20616923782) — BYR Technologies. Servidores, laptops corporativas, equipos de red Cisco y MikroTik, componentes y soporte especializado para empresas en Lima, Perú.',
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
    'tienda hardware Lima Peru',
    'equipamiento ti empresas Lima Peru',
    'soporte especializado para empresas Lima',
    'soporte ti para empresas Peru',
    'servidores corporativos Lima Peru',
    'laptops empresariales Lima',
    'cisco mikrotik peru',
    'componentes pc lima',
    'sparktree store',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: STORE_NAME,
    title: 'SparkTree Store | Tienda Oficial de Hardware & Equipamiento TI en Perú',
    description:
      'Servidores, laptops empresariales, redes Cisco/MikroTik, componentes y licencias con garantía corporativa en Lima y Perú.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SparkTree Store | Hardware & Equipamiento TI en Perú',
    description:
      'Servidores, laptops, redes y licencias corporativas con garantía en Lima y Perú.',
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
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: 'white',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const categories = listCategories().map(({ value, label, count }) => {
    const taxonomy = getTaxonomyCategory(value)
    return {
      value,
      label,
      count,
      subcategories:
        taxonomy?.subcategories.map((sub) => ({
          label: sub.label,
          types: sub.subSubcategories?.map((type) => type.label) ?? [],
        })) ?? [],
    }
  })

  const brandCounts = new Map<string, number>()
  for (const product of products) {
    brandCounts.set(product.brand, (brandCounts.get(product.brand) ?? 0) + 1)
  }
  const topBrands = listBrands()
    .sort((a, b) => (brandCounts.get(b) ?? 0) - (brandCounts.get(a) ?? 0))
    .slice(0, 10)

  const storeSchema = {
    '@context': 'https://schema.org',
    '@graph': [storeOrganizationSchema(), storeWebsiteSchema()],
  }

  return (
    <html lang="es" className={firaSans.variable}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }}
        />
        <StoreHeader categories={categories} brands={topBrands} />
        {children}
        <StoreFooter categories={categories} />
      </body>
    </html>
  )
}
