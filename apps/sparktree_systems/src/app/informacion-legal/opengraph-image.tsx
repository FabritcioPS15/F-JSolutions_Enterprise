import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: "Información corporativa",
    title: "Información legal",
    subtitle: "Datos de la empresa, facturación y canales de atención.",
  })
}
