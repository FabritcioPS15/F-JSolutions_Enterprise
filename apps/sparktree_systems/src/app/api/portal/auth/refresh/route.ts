import { NextRequest, NextResponse } from 'next/server'
import { applyPortalSessionCookies, isCrossOrigin } from '@/lib/portal/bff'
import { getPortalRefreshToken, portalApiBaseUrl } from '@/lib/portal/session'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  if (isCrossOrigin(request)) {
    return NextResponse.json(
      { success: false, message: 'Origen no autorizado.' },
      { status: 403 }
    )
  }

  const refreshToken = await getPortalRefreshToken()
  if (!refreshToken) {
    return NextResponse.json(
      { success: false, message: 'No hay una sesión para renovar.' },
      { status: 401 }
    )
  }

  try {
    const response = await fetch(`${portalApiBaseUrl()}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ refreshToken }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })

    const data = (await response.json().catch(() => null)) as
      | {
          success?: boolean
          data?: { tokens?: { accessToken: string; refreshToken: string } }
          message?: string
        }
      | null

    const tokens = data?.data?.tokens
    if (!response.ok || !tokens) {
      return NextResponse.json(
        { success: false, message: data?.message ?? 'La sesión expiró.' },
        { status: 401 }
      )
    }

    const result = NextResponse.json({ success: true })
    applyPortalSessionCookies(result, tokens)
    return result
  } catch {
    return NextResponse.json(
      { success: false, message: 'No se pudo conectar con el servidor de acceso.' },
      { status: 502 }
    )
  }
}
