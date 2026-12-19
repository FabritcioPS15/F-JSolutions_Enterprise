'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  AppWindow,
  ArrowLeft,
  Building2,
  ChevronDown,
  ChevronRight,
  Code2,
  FileText,
  FolderKanban,
  Globe,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Phone,
  Server,
  ShieldCheck,
  ShoppingCart,
  Ticket,
  UserCog,
  UserRound,
  Wrench,
  X,
} from 'lucide-react'
import { EMPRESA } from '@/lib/constants'
import { NotificationBell } from './notification-bell'
import { PortalPersonalizePanel } from './portal-personalize'
import {
  applyPortalAccent,
  applyPortalThemeMode,
  readStoredPortalAccent,
  readStoredPortalTheme,
} from '@/lib/portal/theme'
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

const adminLink = {
  href: '/portal/admin',
  label: 'Administración',
  icon: ShieldCheck,
  exact: false,
  desc: 'Clientes y su información en el portal',
}

const mobileClientLinks = [
  {
    href: '/portal',
    label: 'Resumen',
    icon: LayoutDashboard,
    exact: true,
    desc: 'Estado general de tu cuenta',
  },
  {
    href: '/portal/solicitudes',
    label: 'Solicitudes',
    icon: Ticket,
    exact: false,
    desc: 'Historial de solicitudes',
  },
  {
    href: '/portal/cotizaciones',
    label: 'Cotizaciones',
    icon: FileText,
    exact: false,
    desc: 'Presupuestos recibidos',
  },
  {
    href: '/portal/proyectos',
    label: 'Proyectos',
    icon: FolderKanban,
    exact: false,
    desc: 'Proyectos y servicios activos',
  },
  {
    href: '/portal/infraestructura',
    label: 'Infraestructura',
    icon: Server,
    exact: false,
    desc: 'Equipos, redes y seguridad',
  },
  {
    href: '/portal/servicios',
    label: 'Servicios',
    icon: Wrench,
    exact: false,
    desc: 'Servicios contratados',
  },
]

const mobileAdminLinks = [
  {
    href: '/portal/admin',
    label: 'Resumen',
    icon: LayoutDashboard,
    exact: true,
    desc: 'Indicadores generales',
  },
  {
    href: '/portal/admin/clientes',
    label: 'Clientes',
    icon: Building2,
    exact: false,
    desc: 'Fichas y actividad por cliente',
  },
  {
    href: '/portal/admin/usuarios',
    label: 'Usuarios',
    icon: UserCog,
    exact: false,
    desc: 'Cuentas de acceso al portal',
  },
  {
    href: '/portal/admin/solicitudes',
    label: 'Solicitudes',
    icon: Ticket,
    exact: false,
    desc: 'Todas las solicitudes registradas',
  },
  {
    href: '/portal/admin/cotizaciones',
    label: 'Cotizaciones',
    icon: FileText,
    exact: false,
    desc: 'Presupuestos de todos los clientes',
  },
  {
    href: '/portal/admin/proyectos',
    label: 'Proyectos',
    icon: FolderKanban,
    exact: false,
    desc: 'Proyectos y servicios activos',
  },
]

export function PortalHeader({
  userName,
  accountName,
  userEmail,
  isCompany = false,
  isStaff = false,
}: {
  userName: string
  accountName: string
  userEmail: string
  isCompany?: boolean
  isStaff?: boolean
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)

  const AccountIcon = isCompany ? Building2 : UserRound
  const navLinks = isStaff ? [...links, adminLink] : links
  const inAdminArea = pathname.startsWith('/portal/admin')
  const mobileDrawerLinks = inAdminArea ? mobileAdminLinks : mobileClientLinks

  useEffect(() => {
    applyPortalAccent(readStoredPortalAccent())
    applyPortalThemeMode(readStoredPortalTheme())
  }, [])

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
    setMobileProfileOpen(false)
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
      <header
        className="sticky top-0 z-40 border-b border-white/10 text-white shadow-[0_10px_30px_-18px_rgba(10,28,46,0.85)]"
        style={{
          background:
            'linear-gradient(90deg, var(--portal-accent-deep, #0B1F33), color-mix(in srgb, var(--portal-accent-dark, #12568C) 78%, var(--portal-accent-deep, #0B1F33)), color-mix(in srgb, var(--portal-accent, #1769AA) 55%, var(--portal-accent-deep, #0B1F33)))',
        }}
      >
        <div
          className="h-[3px] w-full"
          style={{
            background:
              'linear-gradient(90deg, var(--portal-accent, #1769AA), var(--portal-accent-light, #60A5FA), var(--portal-accent, #1769AA))',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto flex h-14 max-w-7xl items-center gap-3 px-3 sm:h-16 sm:gap-6 sm:px-6">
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
              <AccountIcon
                aria-hidden="true"
                className="size-3.5 shrink-0"
                style={{ color: 'var(--portal-accent-light, #60A5FA)' }}
              />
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
                        {isStaff ? 'Admin' : isCompany ? 'Empresa' : 'Cliente'}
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

                <div className="my-1.5 border-t border-border" />

                <PortalPersonalizePanel />

                <div className="my-1.5 border-t border-border" />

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
            className="absolute inset-0 bg-[#0B1F33]/60 backdrop-blur-[3px] animate-in fade-in duration-200"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menú del portal"
            className="absolute inset-y-0 right-0 flex w-[min(21rem,88vw)] flex-col border-l border-border/80 bg-card shadow-2xl animate-in slide-in-from-right duration-300 ease-out"
          >
            {/* Cabecera unificada de marca */}
            <div
              className="relative overflow-hidden px-4 pb-4 pt-4 text-white"
              style={{
                background:
                  'linear-gradient(135deg, var(--portal-accent-deep, #0B1F33), var(--portal-accent-dark, #12568C), var(--portal-accent, #1769AA))',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-white/10 blur-2xl"
              />
              <div className="relative flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/Logotipo_SparkTree_Systems.svg"
                    alt="SparkTree Systems"
                    className="h-9 w-auto shrink-0 object-contain brightness-0 invert"
                  />
                  <span className="h-6 w-px shrink-0 bg-white/25" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold tracking-tight">
                      {inAdminArea ? 'Administración' : 'Mi Portal'}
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
                  className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3" aria-label="Navegación móvil">
              <p className="px-2 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {inAdminArea ? 'Panel administrativo' : 'Secciones del portal'}
              </p>

              {mobileDrawerLinks.map(({ href, label, icon: Icon, exact, desc }) => {
                const active = isActive(href, exact)
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-semibold transition-all duration-150',
                      active
                        ? 'bg-[var(--portal-accent,#1769AA)]/10 text-[var(--portal-accent,#1769AA)] ring-1 ring-[var(--portal-accent,#1769AA)]/20'
                        : 'text-foreground/85 hover:bg-muted/70 hover:text-foreground'
                    )}
                  >
                    <span
                      className={cn(
                        'grid size-9 shrink-0 place-items-center rounded-lg transition-colors',
                        active
                          ? 'text-white shadow-sm'
                          : 'bg-[var(--portal-accent,#1769AA)]/10 text-[var(--portal-accent,#1769AA)] group-hover:bg-[var(--portal-accent,#1769AA)]/15'
                      )}
                      style={
                        active
                          ? {
                              background:
                                'linear-gradient(135deg, var(--portal-accent, #1769AA), var(--portal-accent-dark, #12568C))',
                            }
                          : undefined
                      }
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate leading-tight">{label}</span>
                      <span
                        className={cn(
                          'block truncate text-[11px] font-normal leading-tight mt-0.5',
                          active ? 'text-[var(--portal-accent,#1769AA)]/75' : 'text-muted-foreground'
                        )}
                      >
                        {desc}
                      </span>
                    </span>
                    {active ? (
                      <span className="size-2 shrink-0 rounded-full bg-[var(--portal-accent,#1769AA)]" />
                    ) : (
                      <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/50 transition group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
                    )}
                  </Link>
                )
              })}

              {isStaff && (
                <div className="mt-3 border-t border-border/60 pt-3">
                  {inAdminArea ? (
                    <Link
                      href="/portal"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/40 px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#1769AA]/10 text-[#1769AA]">
                        <ArrowLeft className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1 truncate">Volver a Mi Portal</span>
                    </Link>
                  ) : (
                    <Link
                      href="/portal/admin"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl border border-[#1769AA]/25 bg-[#1769AA]/5 px-3 py-2.5 text-xs font-bold text-[#1769AA] transition-colors hover:bg-[#1769AA]/12"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#0B1F33] to-[#1769AA] text-white">
                        <ShieldCheck className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1 truncate">Ir a Administración</span>
                      <ChevronRight className="size-3.5 shrink-0 text-[#1769AA]/70" />
                    </Link>
                  )}
                </div>
              )}
            </nav>

            {/* Footer: soporte rápido + perfil desplegable en la parte inferior */}
            <div className="space-y-2.5 border-t border-border/80 bg-muted/20 p-3">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`mailto:${EMPRESA.emailSoporte}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2.5 py-2 text-xs font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <Mail className="size-3.5 shrink-0 text-primary" />
                  Soporte
                </a>
                <a
                  href={`tel:${EMPRESA.telefono.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2.5 py-2 text-xs font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <Phone className="size-3.5 shrink-0 text-primary" />
                  Llamar
                </a>
              </div>

              {/* Opciones desplegables del perfil (Mi perfil, Personalizar, Cerrar sesión) */}
              {mobileProfileOpen && (
                <div className="space-y-1.5 rounded-2xl border border-border bg-card p-2 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-150">
                  <Link
                    href="/portal/perfil"
                    onClick={() => {
                      setMobileProfileOpen(false)
                      setMenuOpen(false)
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <UserRound aria-hidden="true" className="size-4 shrink-0" />
                    <span>Mi perfil y seguridad</span>
                  </Link>

                  <div className="border-t border-border/80" />

                  <PortalPersonalizePanel compact />

                  <div className="border-t border-border/80" />

                  <button
                    type="button"
                    onClick={logout}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-600 disabled:opacity-50"
                  >
                    <LogOut className="size-3.5 shrink-0" />
                    {loading ? 'Cerrando sesión...' : 'Cerrar sesión'}
                  </button>
                </div>
              )}

              {/* Tarjeta de perfil (clic para desplegar opciones) */}
              <button
                type="button"
                onClick={() => setMobileProfileOpen((prev) => !prev)}
                aria-expanded={mobileProfileOpen}
                className={cn(
                  'flex w-full items-center gap-3 rounded-2xl border bg-card p-2.5 text-left transition',
                  mobileProfileOpen
                    ? 'border-primary/40 ring-1 ring-primary/20'
                    : 'border-border hover:border-primary/30'
                )}
              >
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold text-white shadow-sm"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--portal-accent, #1769AA), var(--portal-accent-dark, #12568C))',
                  }}
                >
                  {initials || <LayoutDashboard className="size-4" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-bold text-foreground">{accountName}</p>
                    <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-primary">
                      {isStaff ? 'Admin' : isCompany ? 'Empresa' : 'Cliente'}
                    </span>
                  </div>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {userEmail || userName}
                  </p>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'size-4 shrink-0 text-muted-foreground transition-transform duration-200',
                    mobileProfileOpen ? 'rotate-0' : 'rotate-180'
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
