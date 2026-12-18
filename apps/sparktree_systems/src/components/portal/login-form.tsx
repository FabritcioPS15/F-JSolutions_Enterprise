'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Loader2, Lock, Mail, Sparkles } from 'lucide-react'

const fieldClass =
  'mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15'

// Acceso demo de un clic: visible en todos los entornos (incluido producción
// en Vercel). Para ocultarlo en producción define
// NEXT_PUBLIC_PORTAL_DEMO_LOGIN=false en las variables de entorno.
const DEMO_LOGIN_ENABLED = process.env.NEXT_PUBLIC_PORTAL_DEMO_LOGIN !== 'false'

const DEMO_CREDENTIALS = {
  email: 'cliente.demo@fjsolutions.pe',
  password: 'Cliente123',
}

const ADMIN_DEMO_CREDENTIALS = {
  email: 'admin@fjsolutions.com.pe',
  password: 'Admin12345!',
}

export function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)

  // Si el token de acceso expiró pero el de renovación sigue vigente, se
  // renueva la sesión en silencio antes de mostrar el formulario.
  useEffect(() => {
    let cancelled = false
    fetch('/api/portal/auth/refresh', { method: 'POST' })
      .then(async (response) => {
        if (cancelled) return
        if (response.ok) {
          router.replace('/portal')
          router.refresh()
          return
        }
        setCheckingSession(false)
      })
      .catch(() => {
        if (!cancelled) setCheckingSession(false)
      })
    return () => {
      cancelled = true
    }
  }, [router])

  async function loginWith(emailValue: string, passwordValue: string) {
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/portal/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailValue, password: passwordValue }),
      })
      const body = (await response.json().catch(() => null)) as {
        success?: boolean
        message?: string
      } | null

      if (!response.ok || body?.success === false) {
        setError(body?.message ?? 'No se pudo iniciar sesión.')
        return
      }

      router.replace('/portal')
      router.refresh()
    } catch {
      setError('No se pudo conectar con el servidor de acceso.')
    } finally {
      setLoading(false)
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    await loginWith(email.trim(), password)
  }

  async function onDemoLogin() {
    setEmail(DEMO_CREDENTIALS.email)
    setPassword(DEMO_CREDENTIALS.password)
    await loginWith(DEMO_CREDENTIALS.email, DEMO_CREDENTIALS.password)
  }

  async function onAdminDemoLogin() {
    setEmail(ADMIN_DEMO_CREDENTIALS.email)
    setPassword(ADMIN_DEMO_CREDENTIALS.password)
    await loginWith(ADMIN_DEMO_CREDENTIALS.email, ADMIN_DEMO_CREDENTIALS.password)
  }

  if (checkingSession) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Lock className="size-5" />
          </div>
          <h1 className="text-xl font-bold text-foreground">Portal de clientes</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Ingresa con las credenciales que te brindamos para ver el estado de tus
            solicitudes, proyectos y cotizaciones.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="portal-email" className="text-sm font-medium text-foreground">
              Correo electrónico
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="portal-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="tucorreo@empresa.com"
                className={`${fieldClass} pl-9`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="portal-password" className="text-sm font-medium text-foreground">
              Contraseña
            </label>
            <input
              id="portal-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className={fieldClass}
            />
          </div>

          {error ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? <Loader2 className="size-4 animate-spin" /> : null}
            Iniciar sesión
          </button>

          {DEMO_LOGIN_ENABLED ? (
            <button
              type="button"
              onClick={onDemoLogin}
              disabled={loading}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-teal-600/40 bg-teal-50/60 text-sm font-semibold text-teal-800 transition hover:bg-teal-50 disabled:opacity-50"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
              Probar con cuenta demo
            </button>
          ) : null}
          {DEMO_LOGIN_ENABLED ? (
            <button
              type="button"
              onClick={onAdminDemoLogin}
              disabled={loading}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#1769AA]/40 bg-[#1769AA]/5 text-sm font-semibold text-[#1769AA] transition hover:bg-[#1769AA]/10 disabled:opacity-50"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
              Probar como administrador
            </button>
          ) : null}
          {DEMO_LOGIN_ENABLED ? (
            <p className="mt-2 text-center text-[11px] leading-relaxed text-muted-foreground">
              Demo:{' '}
              <span className="font-mono font-medium text-foreground">
                {DEMO_CREDENTIALS.email}
              </span>{' '}
              /{' '}
              <span className="font-mono font-medium text-foreground">
                {DEMO_CREDENTIALS.password}
              </span>
            </p>
          ) : null}
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          ¿No tienes acceso?{' '}
          <a href="/contacto" className="font-medium text-primary hover:underline">
            Contáctanos
          </a>{' '}
          para que te generemos tus credenciales.
        </p>
      </div>
    </div>
  )
}
