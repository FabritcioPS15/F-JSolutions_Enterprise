import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getPortalAccessToken, portalApiBaseUrl } from '@/lib/portal/session'
import type { PortalMe } from '@/lib/portal/types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Administración | Portal SparkTree Systems',
  robots: { index: false, follow: false },
}

const STAFF_ROLES = new Set(['admin', 'superadmin'])

async function isStaff(token: string): Promise<boolean> {
  try {
    const response = await fetch(`${portalApiBaseUrl()}/portal/me`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(8_000),
    })
    if (!response.ok) return false
    const body = (await response.json()) as { data?: PortalMe }
    return STAFF_ROLES.has(body.data?.user.role ?? '')
  } catch {
    return false
  }
}

export default async function PortalAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const token = await getPortalAccessToken()
  if (!token) redirect('/portal/login')
  if (!(await isStaff(token))) redirect('/portal')

  return <>{children}</>
}
