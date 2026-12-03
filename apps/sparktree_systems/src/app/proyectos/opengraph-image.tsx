import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Proyectos y experiencia',
    title: 'Proyectos documentados con rigor',
    subtitle:
      'Alcance real, resultados verificables y autorización del cliente antes de publicar cada caso.',
  })
}
