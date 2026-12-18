import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SparkTree Studio | Marketing Digital, Diseño Web & SEO',
    short_name: 'SparkTree Studio',
    description:
      'Agencia de marketing digital en Lima especializada en diseño web, SEO, branding, automatización n8n y SparkBots con IA.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#10B981',
    lang: 'es-PE',
    icons: [
      {
        src: '/assets/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
