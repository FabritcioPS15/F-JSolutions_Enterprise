import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Contacto',
    title: 'Conversemos sobre lo que tu empresa necesita',
    subtitle:
      'Cuéntanos tu necesidad y recibe un siguiente paso concreto. Respuesta en menos de 24 horas hábiles.',
  })
}
