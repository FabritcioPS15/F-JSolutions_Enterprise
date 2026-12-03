import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'SparkTree Systems',
    title: 'Tecnología que sostiene tu empresa',
    subtitle:
      'Infraestructura TI, soporte técnico, seguridad y software a medida para empresas en Lima y el Perú.',
  })
}
