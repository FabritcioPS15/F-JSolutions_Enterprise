import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SparkTree Systems | Tecnología e Infraestructura TI',
    short_name: 'SparkTree Systems',
    description:
      'Infraestructura TI, soporte técnico gestionado, ciberseguridad y desarrollo de software a medida para empresas en Lima y el Perú.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#1e293b',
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
