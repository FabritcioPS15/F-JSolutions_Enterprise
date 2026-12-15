import { NextRequest, NextResponse } from 'next/server'
import { clearPortalSessionCookies, isCrossOrigin } from '@/lib/portal/bff'
import { getPortalAccessToken, portalApiBaseUrl } from '@/lib/portal/session'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  if (isCrossOrigin(request)) {
    return NextResponse.json(
      { success: false, message: 'Origen no autorizado.' },
      { status: 403 }
    )
  }

  const token = await getPortalAccessToken()
  if (token) {
    // Cierre de sesión en la API (best-effort): las cookies se limpian igual.
    await fetch(`${portalApiBaseUrl()}/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(5_000),
    }).catch(() => undefined)
  }

  const response = NextResponse.json({ success: true, message: 'Sesión cerrada.' })
  clearPortalSessionCookies(response)
  return response
}
