import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: 'Desarrollo de software',
    title: 'Convertimos tus procesos en soluciones digitales',
    subtitle:
      'Páginas web, sistemas a medida, ERP, automatización e integraciones para empresas.',
  })
}
