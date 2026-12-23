'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import styles from './login-form.module.css'
import { ArrowLeft, ArrowRight, Loader2, Mail, Sparkles } from 'lucide-react'

const fieldClass =
  'mt-2 h-14 w-full rounded-2xl border border-slate-200/90 bg-white px-4 text-base text-[#102A43] shadow-[0_2px_5px_rgba(16,42,67,0.025)] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#1769AA] focus:ring-4 focus:ring-[#1769AA]/10'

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

export function LoginForm({ canRefresh }: { canRefresh: boolean }) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [checkingSession, setCheckingSession] = useState(canRefresh)
  const [demoDropdownOpen, setDemoDropdownOpen] = useState(false)

  // Si el token de acceso expiró pero el de renovación sigue vigente, se
  // renueva la sesión en silencio antes de mostrar el formulario.
  useEffect(() => {
    if (!canRefresh) {
      setCheckingSession(false)
      return
    }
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
  }, [router, canRefresh])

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
      <main className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-[#071827] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(23,105,170,0.22),transparent_55%)]" />
        <Loader2 className="relative size-7 animate-spin text-[#75D7E8]" />
      </main>
    )
  }

  return (
    <main className="relative isolate flex h-[100svh] items-center overflow-hidden px-3 py-4 text-white sm:px-6 sm:py-8 lg:px-8">
      {/* Fondo de pantalla completa */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/Panel/Fondo.png")' }}
      />

      <div className="mx-auto w-full max-w-xl sm:max-w-2xl lg:max-w-6xl">
        <div className="flex justify-start items-center pl-4 sm:pl-8 lg:pl-12">
          <section className="flex min-w-0 flex-col justify-center text-foreground px-4 py-4 sm:px-6 sm:py-5 lg:px-8 xl:px-12 bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl">
            <div className="mx-auto w-full max-w-[390px]">
              <div className="mb-4 flex flex-col items-start gap-3 lg:hidden w-full">
                <div className="flex items-center justify-between w-full">
                  <Link href="/" aria-label="SparkTree Systems, volver al inicio" className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA]/50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/Logotipo_SparkTree_Systems.svg" alt="SparkTree Systems" className="h-10 w-auto max-w-full object-contain" />
                  </Link>
                  <Link href="/" className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[#31536D] transition hover:text-[#1769AA] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769AA]">
                    <ArrowLeft className="size-3.5" /> Inicio
                  </Link>
                </div>
              </div>
              <div className="mb-4 flex justify-start -ml-4">
                <Link href="/" className="hidden lg:inline-flex w-fit items-center gap-2 rounded-full bg-transparent px-3 py-1.5 text-xs font-semibold text-[#31536D] transition hover:text-[#1769AA] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA]/35">
                  <ArrowLeft className="size-3.5" /> Volver a la página principal
                </Link>
              </div>
              <div className="mb-4">
                <h1 className="font-heading text-[1.5rem] font-semibold leading-tight tracking-[-0.045em] text-[#102A43] sm:text-[1.75rem] lg:text-[1.75rem]">Accede a tu portal</h1>
                <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">Ingresa tus credenciales para consultar tus servicios y proyectos.</p>
              </div>

        <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4" noValidate>
          <div>
            <label htmlFor="portal-email" className="text-[11px] sm:text-xs font-medium text-foreground">
              Correo electrónico
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-[calc(50%+2px)] size-4 -translate-y-1/2 text-slate-400" />
              <input
                id="portal-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="tucorreo@empresa.com"
                className={`${fieldClass} h-11 sm:h-12 pl-10 pr-10`}
              />
              {DEMO_LOGIN_ENABLED && (
                <div className="absolute right-2 top-[calc(50%+2px)] -translate-y-1/2">
                  <button
                    type="button"
                    onClick={() => setDemoDropdownOpen(!demoDropdownOpen)}
                    disabled={loading}
                    className="grid size-7 sm:size-8 place-items-center rounded-lg border border-[#1769AA]/15 bg-[#1769AA]/[0.04] text-[#1769AA] transition hover:bg-[#1769AA]/[0.08] disabled:opacity-50"
                    title="Probar cuentas demo"
                  >
                    <Sparkles className="size-3.5 sm:size-4" />
                  </button>
                  {demoDropdownOpen && (
                    <div className="absolute right-0 top-full z-10 mt-2 w-44 sm:w-48 rounded-xl border border-border bg-white shadow-lg">
                      <button
                        type="button"
                        onClick={() => {
                          setDemoDropdownOpen(false)
                          onDemoLogin()
                        }}
                        disabled={loading}
                        className="flex w-full items-center gap-2 rounded-t-xl border-b border-border px-3 py-2 sm:px-3 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-teal-800 transition hover:bg-teal-50 disabled:opacity-50"
                      >
                        {loading ? <Loader2 className="size-3 sm:size-3.5 animate-spin" /> : <Sparkles className="size-3 sm:size-3.5" />}
                        Cliente demo
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDemoDropdownOpen(false)
                          onAdminDemoLogin()
                        }}
                        disabled={loading}
                        className="flex w-full items-center gap-2 rounded-b-xl px-3 py-2 sm:px-3 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-[#1769AA] transition hover:bg-[#1769AA]/[0.08] disabled:opacity-50"
                      >
                        {loading ? <Loader2 className="size-3 sm:size-3.5 animate-spin" /> : <Sparkles className="size-3 sm:size-3.5" />}
                        Admin demo
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="portal-password" className="text-[11px] sm:text-xs font-medium text-foreground">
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
              className={`${fieldClass} h-11 sm:h-12`}
            />
          </div>

          {error ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] sm:text-xs text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="group mt-1 flex h-10 sm:h-11 w-full items-center justify-between rounded-xl border border-[#0E629D] bg-gradient-to-r from-[#12568C] via-[#1769AA] to-[#0F86B8] px-4 text-xs sm:text-sm font-semibold text-white shadow-[0_14px_30px_-18px_rgba(23,105,170,0.75),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 disabled:opacity-50"
          >
            {loading ? <Loader2 className="size-3.5 sm:size-4 animate-spin" /> : null}
            <span className="flex w-full items-center justify-between gap-3">Iniciar sesión <span className="grid size-6 sm:size-7 place-items-center rounded-full bg-white/15"><ArrowRight className="size-3 sm:size-3.5 transition-transform group-hover:translate-x-0.5" /></span></span>
          </button>
        </form>

        <p className="mt-5 sm:mt-6 border-t border-slate-200 pt-3 sm:pt-4 text-center text-[12px] sm:text-sm font-semibold text-slate-600">
          ¿No tienes acceso?{' '}
          <a href="/contacto" className="font-bold text-[#1769AA] hover:underline">
            Contáctanos
          </a>{' '}
          para que te generemos tus credenciales.
        </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
