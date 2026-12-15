import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/portal/login-form'
import { getPortalAccessToken, portalApiBaseUrl } from '@/lib/portal/session'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Portal de clientes | SparkTree Systems',
  robots: { index: false, follow: false },
}

export default async function PortalLoginPage() {
  const token = await getPortalAccessToken()

  if (token) {
    try {
      const response = await fetch(`${portalApiBaseUrl()}/portal/me`, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
        cache: 'no-store',
        signal: AbortSignal.timeout(8_000),
      })
      if (response.ok) redirect('/portal')
    } catch {
      // Si la API no responde se muestra el formulario igualmente.
    }
  }

  return <LoginForm />
}
