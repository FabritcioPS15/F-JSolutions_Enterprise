import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Soporte TI',
    title: 'Tu operación no puede detenerse',
    subtitle:
      'Soporte remoto y en sitio, mantenimiento preventivo y seguridad para que tu empresa siga funcionando.',
  })
}
