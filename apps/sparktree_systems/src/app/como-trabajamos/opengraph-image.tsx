import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Cómo trabajamos',
    title: 'Un método claro, de principio a fin',
    subtitle:
      'Diagnóstico sin costo, propuestas con alcance cerrado, implementación por fases y acompañamiento continuo.',
  })
}
