import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SparkTree Store | Tienda Oficial de Hardware y TI',
    short_name: 'SparkTree Store',
    description:
      'Equipamiento corporativo, servidores, laptops, redes Cisco/MikroTik, componentes y licencias en Perú.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8FAFC',
    theme_color: '#172554',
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
