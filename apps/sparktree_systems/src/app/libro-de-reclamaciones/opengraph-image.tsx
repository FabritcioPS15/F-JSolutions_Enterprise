import { OG_SIZE, ogImage } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({
    eyebrow: "Atención al cliente",
    title: "Libro de Reclamaciones",
    subtitle: "Registra tu reclamo o queja en línea y obtén una constancia.",
  })
}
