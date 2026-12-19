import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { PortalHeader } from '@/components/portal/portal-header'
import { PortalSidebar } from '@/components/portal/portal-sidebar'
import { getPortalAccessToken, portalApiBaseUrl } from '@/lib/portal/session'
import type { PortalMe } from '@/lib/portal/types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Mi portal | SparkTree Systems',
  robots: { index: false, follow: false },
}

type MeResult = { status: 'ok'; me: PortalMe } | { status: 'unauthorized' } | { status: 'error' }

async function loadMe(token: string): Promise<MeResult> {
  try {
    const response = await fetch(`${portalApiBaseUrl()}/portal/me`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(8_000),
    })
    if (response.status === 401 || response.status === 403) return { status: 'unauthorized' }
    if (!response.ok) return { status: 'error' }
    const body = (await response.json()) as { data?: PortalMe }
    return body.data ? { status: 'ok', me: body.data } : { status: 'error' }
  } catch {
    return { status: 'error' }
  }
}

export default async function PortalAppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const token = await getPortalAccessToken()
  if (!token) redirect('/portal/login')

  const result = await loadMe(token)
  // Sesión inválida o cuenta sin rol de cliente: se pide iniciar sesión de nuevo.
  if (result.status === 'unauthorized') redirect('/portal/login')

  const me = result.status === 'ok' ? result.me : null
  const userName = me?.user.name ?? 'Mi cuenta'
  const userEmail = me?.user.email ?? ''
  const isStaff = me?.user.role === 'admin' || me?.user.role === 'superadmin'
  // Nombre visible de la cuenta: empresa del cliente > empresa del usuario > nombre de la persona.
  const companyName = me?.client?.company?.trim() || me?.user.company?.trim() || ''
  const isCompany = Boolean(companyName)
  const accountName = companyName || me?.user.name || 'Mi cuenta'

  return (
    <div className="portal-shell min-h-screen bg-background text-foreground transition-colors duration-200">
      <PortalHeader
        userName={userName}
        accountName={accountName}
        userEmail={userEmail}
        isCompany={isCompany}
        isStaff={isStaff}
      />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 sm:py-8 md:flex-row md:gap-6">
        <PortalSidebar isStaff={isStaff} />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
