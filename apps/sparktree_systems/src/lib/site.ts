const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
const vercelDeploymentHost = process.env.VERCEL_URL?.trim()
const vercelHost = vercelProductionHost || vercelDeploymentHost

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (vercelHost ? `https://${vercelHost}` : 'https://fjsolutions.pe')
).replace(/\/+$/, '')
export const SITE_NAME = 'SparkTree Systems'

export const SOCIAL_IMAGE = {
  url: '/images/og/portada-social-v3.jpg',
  width: 1200,
  height: 630,
  alt: 'SparkTree Systems — Soluciones TI para empresas',
}
