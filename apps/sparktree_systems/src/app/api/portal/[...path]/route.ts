import { NextRequest, NextResponse } from 'next/server'
import { applyPortalSessionCookies, isCrossOrigin } from '@/lib/portal/bff'
import {
  getPortalAccessToken,
  getPortalRefreshToken,
  portalApiBaseUrl,
} from '@/lib/portal/session'

export const dynamic = 'force-dynamic'

const ALLOWED_METHODS = new Set(['GET', 'POST'])

type SessionTokens = { accessToken: string; refreshToken: string }

async function refreshSession(refreshToken: string): Promise<SessionTokens | null> {
  try {
    const response = await fetch(`${portalApiBaseUrl()}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ refreshToken }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; data?: { tokens?: SessionTokens } }
      | null

    return response.ok ? (data?.data?.tokens ?? null) : null
  } catch {
    return null
  }
}

async function proxy(
  request: NextRequest,
  path: string[],
  tokens: SessionTokens & { rotated?: boolean }
) {
  const search = new URL(request.url).searchParams
  const query = search.toString()
  const target = `${portalApiBaseUrl()}/portal/${path
    .map(encodeURIComponent)
    .join('/')}${query ? `?${query}` : ''}`

  const headers = new Headers({ Accept: 'application/json' })
  headers.set('Authorization', `Bearer ${tokens.accessToken}`)

  const hasBody = request.method !== 'GET' && request.method !== 'HEAD'
  const body = hasBody ? await request.text() : undefined
  if (hasBody && body) headers.set('Content-Type', 'application/json')

  const response = await fetch(target, {
    method: request.method,
    headers,
    body,
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  })

  const data = await response.json().catch(() => ({
    success: false,
    message: 'La API devolvió una respuesta no válida.',
  }))

  const result = NextResponse.json(data, { status: response.status })
  if (tokens.rotated) {
    applyPortalSessionCookies(result, {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    })
  }
  return result
}

async function handle(request: NextRequest, path: string[]) {
  if (isCrossOrigin(request)) {
    return NextResponse.json(
      { success: false, message: 'Origen no autorizado.' },
      { status: 403 }
    )
  }

  if (!ALLOWED_METHODS.has(request.method)) {
    return NextResponse.json(
      { success: false, message: 'Método no permitido.' },
      { status: 405 }
    )
  }

  const accessToken = await getPortalAccessToken()
  if (!accessToken) {
    return NextResponse.json(
      { success: false, message: 'Inicia sesión para continuar.' },
      { status: 401 }
    )
  }

  const refreshToken = await getPortalRefreshToken()
  let tokens: (SessionTokens & { rotated?: boolean }) = {
    accessToken,
    refreshToken: refreshToken ?? '',
  }

  try {
    let result = await proxy(request, path, tokens)

    // Token de acceso expirado: se intenta una sola renovación y se reintenta.
    if (result.status === 401 && refreshToken) {
      const renewed = await refreshSession(refreshToken)
      if (renewed) {
        tokens = { ...renewed, rotated: true }
        result = await proxy(request, path, tokens)
      }
    }

    return result
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'No se pudo conectar con el portal. Inténtalo nuevamente.',
      },
      { status: 502 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params
  return handle(request, path)
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params
  return handle(request, path)
}
