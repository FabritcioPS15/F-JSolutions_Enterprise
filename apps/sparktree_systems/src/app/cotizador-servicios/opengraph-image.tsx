import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: "Servicios TI",
    title: "Cotizador de servicios",
    subtitle: "Explora rangos referenciales para soporte TI, infraestructura y desarrollo de software.",
  })
}
