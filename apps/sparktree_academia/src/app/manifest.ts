import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SparkTree Academia | Instituto Tecnológico & TI',
    short_name: 'SparkTree Academia',
    description:
      'Formación práctica en Desarrollo Web Full Stack, Cloud, DevOps, Ciberseguridad e Inteligencia Artificial en Perú.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F9FE',
    theme_color: '#263B73',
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
