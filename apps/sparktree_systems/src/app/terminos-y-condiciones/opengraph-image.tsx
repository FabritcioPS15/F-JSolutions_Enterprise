import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: "Información legal",
    title: "Términos y condiciones",
    subtitle: "Condiciones de uso del sitio y contratación de servicios.",
  })
}
