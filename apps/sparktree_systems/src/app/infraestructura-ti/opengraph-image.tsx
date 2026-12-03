import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Infraestructura TI',
    title: 'La base tecnológica de tu empresa, bien construida',
    subtitle:
      'Redes, Wi-Fi, cableado estructurado, servidores y equipamiento implementados por especialistas.',
  })
}
