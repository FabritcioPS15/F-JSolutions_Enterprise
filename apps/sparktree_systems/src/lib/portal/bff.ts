import type { NextRequest, NextResponse } from 'next/server'
import {
  PORTAL_ACCESS_COOKIE,
  PORTAL_ACCESS_MAX_AGE,
  PORTAL_REFRESH_COOKIE,
  PORTAL_REFRESH_MAX_AGE,
} from './session'

export function isCrossOrigin(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (!origin) return false

  try {
    return new URL(origin).host !== request.headers.get('host')
  } catch {
    return true
  }
}

export function applyPortalSessionCookies(
  response: NextResponse,
  tokens: { accessToken: string; refreshToken: string },
  secure?: boolean
) {
  const isSecure = secure ?? process.env.NODE_ENV === 'production'

  response.cookies.set({
    name: PORTAL_ACCESS_COOKIE,
    value: tokens.accessToken,
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: PORTAL_ACCESS_MAX_AGE,
  })

  response.cookies.set({
    name: PORTAL_REFRESH_COOKIE,
    value: tokens.refreshToken,
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: PORTAL_REFRESH_MAX_AGE,
  })
}

export function clearPortalSessionCookies(response: NextResponse, secure?: boolean) {
  const isSecure = secure ?? process.env.NODE_ENV === 'production'

  for (const name of [PORTAL_ACCESS_COOKIE, PORTAL_REFRESH_COOKIE]) {
    response.cookies.set({
      name,
      value: '',
      httpOnly: true,
      sameSite: 'lax',
      secure: isSecure,
      path: '/',
      maxAge: 0,
    })
  }
}
