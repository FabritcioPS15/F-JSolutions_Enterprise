import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Proyectos y productos',
    title: 'Soluciones digitales para empresas',
    subtitle:
      'SparkBots, EDSUMI y sistemas para restaurantes, colegios e inventarios.',
  })
}
