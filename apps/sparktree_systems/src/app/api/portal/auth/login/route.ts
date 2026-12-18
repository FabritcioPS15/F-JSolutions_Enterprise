import { NextRequest, NextResponse } from 'next/server'
import { applyPortalSessionCookies, isCrossOrigin } from '@/lib/portal/bff'
import { portalApiBaseUrl } from '@/lib/portal/session'

export const dynamic = 'force-dynamic'

type LoginPayload = {
  user?: { id: string; name: string; email: string; role: string }
  tokens?: { accessToken: string; refreshToken: string }
  twoFactorRequired?: boolean
  message?: string
}

export async function POST(request: NextRequest) {
  if (isCrossOrigin(request)) {
    return NextResponse.json(
      { success: false, message: 'Origen no autorizado.' },
      { status: 403 }
    )
  }

  let body: { email?: unknown; password?: unknown }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return NextResponse.json(
      { success: false, message: 'La solicitud no tiene un formato válido.' },
      { status: 400 }
    )
  }

  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : ''
  const password = typeof body.password === 'string' ? body.password : ''

  if (!email || !password) {
    return NextResponse.json(
      { success: false, message: 'Ingresa tu correo y contraseña.' },
      { status: 400 }
    )
  }

  try {
    const response = await fetch(`${portalApiBaseUrl()}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, password }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; data?: LoginPayload; message?: string }
      | null

    const payload = data?.data

    if (response.ok && payload?.tokens) {
      // El portal admite cuentas de cliente y de administración (admin /
      // superadmin), que además pueden revisar la información de todos los
      // clientes desde la sección /portal/admin.
      const role = payload.user?.role
      if (role !== 'cliente' && role !== 'admin' && role !== 'superadmin') {
        return NextResponse.json(
          {
            success: false,
            message:
              'Esta cuenta no tiene acceso al portal de clientes. Usa las credenciales de cliente que te brindamos.',
          },
          { status: 403 }
        )
      }

      const result = NextResponse.json({
        success: true,
        data: { user: payload.user },
        message: data?.message ?? 'Sesión iniciada',
      })
      applyPortalSessionCookies(result, payload.tokens)
      return result
    }

    if (payload?.twoFactorRequired) {
      return NextResponse.json(
        {
          success: false,
          twoFactorRequired: true,
          message:
            'Esta cuenta tiene verificación en dos pasos. Inicia sesión desde el panel de administración o contacta a soporte.',
        },
        { status: 403 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        message: data?.message ?? 'Credenciales incorrectas.',
      },
      { status: response.status === 401 ? 401 : response.status || 502 }
    )
  } catch {
    return NextResponse.json(
      { success: false, message: 'No se pudo conectar con el servidor de acceso.' },
      { status: 502 }
    )
  }
}
