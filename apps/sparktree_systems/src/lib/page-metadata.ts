import type { Metadata } from 'next'
import { OG_SIZE } from './social-image'
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from './site'

const BRAND_NAME = 'FJ Systems S.A.C. · BYR Technologies'

export type PageMetadata = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  ogTitle?: string
  ogDescription?: string
  type?: 'website' | 'article'
  noIndex?: boolean
}

/** Paths and images are resolved against the configured public origin. */
export function pageMetadata(page: PageMetadata): Metadata {
  const title = page.title.replace(/SparkTree Systems/g, BRAND_NAME)
  const socialTitle = (page.ogTitle ?? page.title).replace(/SparkTree Systems/g, BRAND_NAME)
  const canonical = new URL(page.path, SITE_URL).href
  const image = new URL(page.image ?? SOCIAL_IMAGE.url, SITE_URL).href
  const imageSize = page.image
    ? OG_SIZE
    : { width: SOCIAL_IMAGE.width, height: SOCIAL_IMAGE.height }
  const alt = page.imageAlt ?? `${SITE_NAME} — ${page.ogTitle ?? page.title}`
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical },
    robots: { index: !page.noIndex, follow: !page.noIndex },
    openGraph: {
      title: socialTitle,
      description: page.ogDescription ?? page.description,
      url: canonical,
      siteName: BRAND_NAME,
      locale: 'es_PE',
      type: page.type ?? 'website',
      images: [{ url: image, ...imageSize, alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: page.ogDescription ?? page.description,
      images: [{ url: image, alt }],
    },
  }
}
