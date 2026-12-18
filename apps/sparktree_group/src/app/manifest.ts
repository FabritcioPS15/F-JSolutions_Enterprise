import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SparkTree Group | Ecosistema Empresarial en Perú',
    short_name: 'SparkTree Group',
    description:
      'Studio, Systems, Academia, Store y Legal: unidades de negocio especializadas para hacer crecer empresas en Perú.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F3F7F2',
    theme_color: '#123B2A',
    lang: 'es-PE',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
