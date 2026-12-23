import { pageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { ComplaintsBookPage } from '@/components/complaints/complaints-book-page'

const TITLE = 'Libro de Reclamaciones Virtual | SparkTree Systems'
const DESCRIPTION =
  'Registra tu reclamo o queja en línea y obtén tu constancia con código de seguimiento. Libro de Reclamaciones Virtual de SparkTree Systems conforme al Código de Protección y Defensa del Consumidor.'

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/libro-de-reclamaciones',
  image: '/libro-de-reclamaciones/opengraph-image',
})

export default function LibroDeReclamacionesPage() {
  return <ComplaintsBookPage />
}
