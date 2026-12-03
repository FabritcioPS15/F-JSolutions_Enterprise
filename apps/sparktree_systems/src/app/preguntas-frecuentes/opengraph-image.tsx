import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Preguntas frecuentes',
    title: 'Respuestas claras sobre servicios, soporte y garantías',
    subtitle:
      'Soporte TI, redes, desarrollo de software, facturación y garantías de equipamiento.',
  })
}
