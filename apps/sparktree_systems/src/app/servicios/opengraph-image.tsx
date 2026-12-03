import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Servicios TI',
    title: 'La base tecnológica de tu operación, sin interrupciones',
    subtitle:
      'Soporte técnico, mantenimiento, redes e infraestructura con atención cercana y un plan de trabajo claro.',
  })
}
