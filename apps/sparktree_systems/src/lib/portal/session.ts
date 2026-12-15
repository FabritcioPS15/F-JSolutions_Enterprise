import { cookies } from 'next/headers'

export const PORTAL_ACCESS_COOKIE = 'fj_portal_access'
export const PORTAL_REFRESH_COOKIE = 'fj_portal_refresh'

export const PORTAL_ACCESS_MAX_AGE = 60 * 60 * 24 * 7
export const PORTAL_REFRESH_MAX_AGE = 60 * 60 * 24 * 30

export function portalApiBaseUrl() {
  const base =
    process.env.API_INTERNAL_URL ??
    process.env.HELPDESK_API_URL ??
    'http://localhost:4000/api/v1'

  return base.replace(/\/+$/, '')
}

export async function getPortalAccessToken() {
  return (await cookies()).get(PORTAL_ACCESS_COOKIE)?.value ?? null
}

export async function getPortalRefreshToken() {
  return (await cookies()).get(PORTAL_REFRESH_COOKIE)?.value ?? null
}
