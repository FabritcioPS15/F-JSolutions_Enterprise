/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    minimumCacheTTL: 86400,
  },
  experimental: {
    agentUpgrade: 'security',
    optimizePackageImports: ['lucide-react', 'react-icons', '@base-ui/react'],
  },
  async redirects() {
    return [
      {
        source: '/servicios/soporte-remoto-y-presencial',
        destination: '/servicios/soporte-tecnico',
        permanent: true,
      },
      {
        source: '/servicios/configuracion-de-equipos-de-red',
        destination: '/servicios/redes-y-conectividad',
        permanent: true,
      },
    ]
  },
  output: 'standalone',
  async headers() {
    return [
      {
        source: '/:name.animated.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
      {
        source: '/robotcito/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
  turbopack: {},
}

export default nextConfig
