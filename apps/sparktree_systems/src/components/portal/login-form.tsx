'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import styles from './login-form.module.css'
import { ArrowLeft, ArrowRight, Check, Loader2, Mail, ShieldCheck, Sparkles } from 'lucide-react'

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
    <main className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#071827] px-3 py-4 text-white sm:px-6 sm:py-8 lg:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className={styles.ambient} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_15%,rgba(18,70,111,0.78),transparent_48%),linear-gradient(135deg,#071827_10%,#0A1C2E_58%,#071827)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(132,196,222,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(132,196,222,0.22)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
        <div className="absolute -left-40 bottom-[-18rem] size-[34rem] rounded-full bg-[#00B8D9]/10 blur-[110px]" />
      </div>

      <div className={`${styles.surface} mx-auto w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/[0.035] p-1 shadow-[0_45px_130px_-55px_rgba(0,0,0,0.9)] sm:rounded-[2.5rem] sm:p-1.5 lg:max-w-6xl`}>
        <div className="grid overflow-hidden rounded-[1.6rem] border border-white/[0.06] bg-[#091D2D]/90 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:rounded-[2rem]">
          <section className="relative hidden flex-col justify-between overflow-hidden border-r border-white/[0.07] p-10 xl:p-14 lg:flex">
            <div aria-hidden="true" className="absolute -right-20 top-24 size-[27rem] rounded-full bg-[#00B8D9]/10 blur-[90px]" />
            <Link href="/" aria-label="SparkTree Systems, volver al inicio" className="relative inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75D7E8] focus-visible:ring-offset-4 focus-visible:ring-offset-[#091D2D]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Logotipo_SparkTree_Systems.svg" alt="SparkTree Systems" className="h-20 w-auto max-w-full object-contain object-left brightness-0 invert xl:h-24" />
            </Link>

            <div className="relative my-12">
              <h2 className="max-w-[12ch] font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white xl:text-5xl">Tu operación, <span className="bg-gradient-to-r from-[#75D7E8] to-[#00B8D9] bg-clip-text text-transparent">siempre en control.</span></h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-[#AFC2D1]">Un solo lugar para seguir solicitudes, proyectos y cotizaciones con tu equipo de soporte.</p>

              <div className="mt-10 max-w-md rounded-[1.7rem] border border-white/10 bg-white/[0.035] p-1.5 shadow-[0_30px_80px_-55px_rgba(0,0,0,0.8)]">
                <div className="rounded-[1.35rem] border border-white/[0.06] bg-[#0B2032]/90 p-5">
                  <div className="flex items-center gap-3 border-b border-white/[0.07] pb-4"><span className="grid size-9 place-items-center rounded-xl border border-[#75D7E8]/15 bg-[#00B8D9]/10 text-[#75D7E8]"><ShieldCheck className="size-[18px]" strokeWidth={1.7} /></span><div><p className="text-xs font-semibold text-white">Resumen de actividad</p><p className="mt-0.5 text-[10px] text-[#8199AB]">Estado de tus servicios</p></div></div>
                  <div className="mt-4 grid grid-cols-3 gap-2.5">{[{ n: '01', label: 'Solicitudes' }, { n: '02', label: 'Proyectos' }, { n: '03', label: 'Cotizaciones' }].map((item) => <div key={item.label} className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-3"><p className="text-lg font-semibold tracking-tight text-white">{item.n}</p><p className="mt-1 text-[9px] text-[#8FA6BA]">{item.label}</p></div>)}</div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/[0.07] pt-5 text-[10px] text-[#7F98AA]"><span>FJ Systems S.A.C.</span><span className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-white/[0.05] text-[#75D7E8]"><Check className="size-3" /></span>Acceso cifrado</span></div>
          </section>

          <section className="flex min-w-0 flex-col justify-center bg-[linear-gradient(150deg,#fff_0%,#f5f9fc_60%,#edf5fa_100%)] px-5 py-6 text-foreground sm:px-10 sm:py-10 lg:px-10 xl:px-14">
            <div className="mx-auto w-full max-w-[390px]">
              <div className="mb-7 flex flex-col items-start gap-5 lg:hidden">
                <Link href="/" aria-label="SparkTree Systems, volver al inicio" className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA]/50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/Logotipo_SparkTree_Systems.svg" alt="SparkTree Systems" className="h-16 w-auto max-w-full object-contain sm:h-20" />
                </Link>
                <Link href="/" className="order-first inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[#31536D] transition hover:text-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769AA]">
                  <ArrowLeft className="size-3.5" /> Inicio
                </Link>
              </div>
              <Link href="/" className="mb-8 hidden w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#31536D] transition hover:border-[#1769AA]/25 hover:text-[#1769AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA]/35 lg:inline-flex">
                <ArrowLeft className="size-3.5" /> Volver a la página principal
              </Link>
              <div className="mb-7">
                <h1 className="font-heading text-[2rem] font-semibold leading-tight tracking-[-0.045em] text-[#102A43] sm:text-[2.25rem]">Accede a tu portal</h1>
                <p className="mt-2.5 text-sm leading-6 text-slate-500">Ingresa tus credenciales para consultar tus servicios y proyectos.</p>
              </div>

        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="portal-email" className="text-sm font-medium text-foreground">
              Correo electrónico
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-[calc(50%+4px)] size-4 -translate-y-1/2 text-slate-400" />
              <input
                id="portal-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="tucorreo@empresa.com"
                className={`${fieldClass} pl-10`}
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
            className="group mt-1 flex h-12 w-full items-center justify-between rounded-xl border border-[#0E629D] bg-gradient-to-r from-[#12568C] via-[#1769AA] to-[#0F86B8] px-4 text-sm font-semibold text-white shadow-[0_14px_30px_-18px_rgba(23,105,170,0.75),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 disabled:opacity-50"
          >
            {loading ? <Loader2 className="size-4 animate-spin" /> : null}
            <span className="flex w-full items-center justify-between gap-3">Iniciar sesión <span className="grid size-8 place-items-center rounded-full bg-white/15"><ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></span></span>
          </button>

          {DEMO_LOGIN_ENABLED ? (
            <button
              type="button"
              onClick={onDemoLogin}
              disabled={loading}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-teal-700/15 bg-teal-50/70 text-xs font-semibold text-teal-800 transition hover:bg-teal-50 disabled:opacity-50"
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
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#1769AA]/15 bg-[#1769AA]/[0.04] text-xs font-semibold text-[#1769AA] transition hover:bg-[#1769AA]/[0.08] disabled:opacity-50"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
              Probar como administrador
            </button>
          ) : null}
          {DEMO_LOGIN_ENABLED ? (
            <p className="mt-2 break-words text-center text-[11px] leading-relaxed text-muted-foreground">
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

        <p className="mt-6 border-t border-slate-200 pt-5 text-center text-xs text-slate-500">
          ¿No tienes acceso?{' '}
          <a href="/contacto" className="font-semibold text-[#1769AA] hover:underline">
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
