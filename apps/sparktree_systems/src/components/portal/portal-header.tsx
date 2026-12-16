'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  AppWindow,
  Building2,
  ChevronDown,
  Code2,
  FileText,
  Globe,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Phone,
  Server,
  ShoppingCart,
  Ticket,
  UserRound,
  Wrench,
  X,
} from 'lucide-react'
import { EMPRESA } from '@/lib/constants'
import { NotificationBell } from './notification-bell'
import { cn } from '@/lib/utils'

const serviceMenuIcons = [Globe, AppWindow, ShoppingCart, Code2, Wrench, Server]

function ServiceMenuIcon({ className }: { className?: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(
      () => setIndex((current) => (current + 1) % serviceMenuIcons.length),
      2200
    )
    return () => clearInterval(id)
  }, [])

  const Icon = serviceMenuIcons[index]
  return (
    <Icon
      key={index}
      className={cn('animate-in fade-in zoom-in-50 duration-300', className)}
    />
  )
}

const links = [
  {
    href: '/portal',
    label: 'Resumen',
    icon: LayoutDashboard,
    exact: true,
    desc: 'Vista general de tu cuenta',
  },
  {
    href: '/portal/solicitudes',
    label: 'Mis solicitudes',
    icon: Ticket,
    desc: 'Crea tickets y sigue sus respuestas',
  },
  {
    href: '/portal/servicios',
    label: 'Servicios',
    icon: ServiceMenuIcon,
    desc: 'Sistemas web, páginas y TI',
  },
  {
    href: '/portal/cotizaciones',
    label: 'Cotizaciones',
    icon: FileText,
    desc: 'Presupuestos y propuestas',
  },
]

export function PortalHeader({
  userName,
  accountName,
  userEmail,
  isCompany = false,
}: {
  userName: string
  accountName: string
  userEmail: string
  isCompany?: boolean
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)

  const AccountIcon = isCompany ? Building2 : UserRound

  const initials = accountName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  // Cierra los menús al navegar y bloquea el scroll del body mientras el drawer está abierto.
  useEffect(() => {
    setMenuOpen(false)
    setUserMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!userMenuOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setUserMenuOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [userMenuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  async function logout() {
    setLoading(true)
    try {
      await fetch('/api/portal/auth/logout', { method: 'POST' })
    } finally {
      router.replace('/')
      router.refresh()
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-gradient-to-r from-[#0B1F33] via-[#102A43] to-[#0E3A4D] text-white shadow-[0_10px_30px_-18px_rgba(10,28,46,0.85)]">
        <div
          className="h-[3px] w-full bg-gradient-to-r from-[#1769AA] via-[#14B8A6] to-[#00B8D9]"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex h-14 max-w-6xl items-center gap-3 px-3 sm:h-16 sm:gap-6 sm:px-6">
          <Link
            href="/portal"
            className="flex shrink-0 items-center gap-3 text-white"
            aria-label="Portal de clientes"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Logotipo_SparkTree_Systems.svg"
              alt="SparkTree Systems"
              className="h-12 w-auto object-contain brightness-0 invert transition-transform duration-200 hover:scale-105 sm:h-14"
            />
            <span className="hidden h-7 w-px bg-white/20 min-[420px]:block" aria-hidden="true" />
            <span className="hidden text-base font-extrabold tracking-tight min-[420px]:inline sm:text-lg">
              Portal de clientes
            </span>
          </Link>

          {/* Navegación escritorio (centrada) */}
          <nav
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 md:flex"
            aria-label="Navegación del portal"
          >
            {links.map(({ href, label, icon: Icon, exact }) => {
              const active = isActive(href, exact)
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'bg-white/14 text-white ring-1 ring-white/15 shadow-xs'
                      : 'text-white/75 hover:bg-white/[0.08] hover:text-white'
                  )}
                >
                  <Icon className={cn('size-4 shrink-0', active && 'text-[#5EEAD4]')} />
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Cuenta y menú desplegable (escritorio) */}
          <div ref={userMenuRef} className="relative ml-auto hidden items-center gap-2 md:flex">
            <NotificationBell />
            <button
              type="button"
              onClick={() => setUserMenuOpen((prev) => !prev)}
              aria-expanded={userMenuOpen}
              aria-haspopup="menu"
              title={userName}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 text-xs font-medium text-white/90 transition-colors hover:border-white/25 hover:bg-white/[0.12] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]/60"
            >
              <AccountIcon aria-hidden="true" className="size-3.5 shrink-0 text-[#5EEAD4]" />
              <span className="max-w-44 truncate">{accountName}</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  'size-3.5 shrink-0 text-white/65 transition-transform duration-200',
                  userMenuOpen && 'rotate-180'
                )}
              />
            </button>

            {userMenuOpen && (
              <div
                role="menu"
                aria-label="Opciones de cuenta"
                className="absolute right-0 top-full z-50 mt-2 w-64 origin-top-right rounded-2xl border border-border bg-card p-2 text-foreground shadow-xl animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="flex items-center gap-2.5 rounded-xl bg-muted/50 px-3 py-2.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary">
                    <AccountIcon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-xs font-bold text-foreground">{accountName}</p>
                      <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-primary">
                        {isCompany ? 'Empresa' : 'Cliente'}
                      </span>
                    </div>
                    {userEmail && (
                      <p className="truncate text-[11px] text-muted-foreground">{userEmail}</p>
                    )}
                    {!userEmail && userName !== accountName && (
                      <p className="truncate text-[11px] text-muted-foreground">{userName}</p>
                    )}
                  </div>
                </div>

                <div className="my-1.5 border-t border-border" />

                <Link
                  href="/portal/perfil"
                  role="menuitem"
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none"
                >
                  <UserRound aria-hidden="true" className="size-4 shrink-0" />
                  <span>Mi perfil y seguridad</span>
                </Link>

                <button
                  type="button"
                  role="menuitem"
                  onClick={logout}
                  disabled={loading}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-600 focus-visible:bg-red-500/10 focus-visible:text-red-600 focus-visible:outline-none disabled:opacity-50"
                >
                  <LogOut aria-hidden="true" className="size-4 shrink-0" />
                  <span>{loading ? 'Cerrando sesión...' : 'Cerrar sesión'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Notificaciones + menú móvil */}
          <div className="ml-auto flex items-center gap-2 md:hidden">
            <NotificationBell />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white/85 transition-colors hover:bg-white/12 hover:text-white"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Drawer móvil */}
      {menuOpen && (
        <div className="fixed inset-0 z-[90] md:hidden">
          <div
            className="absolute inset-0 bg-slate-900/60 animate-in fade-in duration-200"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menú del portal"
            className="absolute inset-y-0 right-0 flex w-[min(20rem,85vw)] flex-col border-l border-border bg-card shadow-2xl animate-in slide-in-from-right duration-300 ease-out"
          >
            <div className="bg-gradient-to-r from-primary via-[#0F766E] to-[#14B8A6] px-4 pb-5 pt-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/Logotipo_SparkTree_Systems.svg"
                    alt="SparkTree Systems"
                    className="h-10 w-auto object-contain brightness-0 invert"
                  />
                  <span className="h-6 w-px bg-white/30" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-base font-extrabold tracking-tight">
                      Portal de clientes
                    </p>
                    <p className="text-[11px] font-medium text-white/75">
                      SparkTree Systems
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Cerrar menú"
                  className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/50 text-white transition-colors hover:bg-white hover:text-primary"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Navegación móvil">
              {links.map(({ href, label, icon: Icon, exact, desc }) => {
                const active = isActive(href, exact)
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors',
                      active
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground/85 hover:bg-muted hover:text-foreground'
                    )}
                  >
                    <span
                      className={cn(
                        'grid size-10 shrink-0 place-items-center rounded-lg transition-colors',
                        active
                          ? 'bg-primary/15 text-primary'
                          : 'bg-muted text-muted-foreground'
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{label}</span>
                      <span
                        className={cn(
                          'block truncate text-[11px] font-normal',
                          active ? 'text-primary/70' : 'text-muted-foreground'
                        )}
                      >
                        {desc}
                      </span>
                    </span>
                    {active && <span className="ml-auto size-1.5 shrink-0 rounded-full bg-primary" />}
                  </Link>
                )
              })}
            </nav>

            <div className="border-t border-border p-3">
              <div className="mb-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
                <p className="text-xs font-bold text-foreground">¿Necesitas ayuda?</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Nuestro equipo de soporte está para atenderte.
                </p>
                <div className="mt-2.5 flex gap-2">
                  <a
                    href={`mailto:${EMPRESA.emailSoporte}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2 py-2 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    <Mail className="size-3.5 shrink-0 text-primary" />
                    Soporte
                  </a>
                  <a
                    href={`tel:${EMPRESA.telefono.replace(/\s/g, '')}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2 py-2 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    <Phone className="size-3.5 shrink-0 text-primary" />
                    Llamar
                  </a>
                </div>
              </div>
              <div className="mb-3 flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                  {initials || <LayoutDashboard className="size-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <Link
                    href="/portal/perfil"
                    className="block truncate text-sm font-bold text-foreground transition-colors hover:text-primary"
                  >
                    {accountName}
                  </Link>
                  <p className="truncate text-xs text-muted-foreground">
                    {userEmail || userName}
                  </p>
                  <Link
                    href="/portal/perfil"
                    className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                  >
                    Mi perfil y seguridad
                  </Link>
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-600 disabled:opacity-50"
              >
                <LogOut className="size-4 shrink-0" />
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
