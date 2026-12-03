import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Nosotros',
    title: 'Un socio técnico, no solo un proveedor',
    subtitle:
      'Conoce al equipo de SparkTree Systems y cómo acompañamos a las empresas en Lima y el Perú.',
  })
}
