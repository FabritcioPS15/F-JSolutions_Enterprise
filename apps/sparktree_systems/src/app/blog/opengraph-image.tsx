import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: "Recursos",
    title: "Blog de SparkTree Systems",
    subtitle: "Artículos y noticias sobre tecnología, soporte TI y ciberseguridad.",
  })
}
