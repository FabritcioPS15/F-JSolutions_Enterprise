'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  AppWindow,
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
  Wrench,
  X,
} from 'lucide-react'
import { EMPRESA } from '@/lib/constants'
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
}: {
  userName: string
  accountName: string
  userEmail: string
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const initials = accountName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  // Cierra el menú al navegar y bloquea el scroll del body mientras está abierto.
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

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
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div
          className="h-1 w-full bg-gradient-to-r from-primary via-teal-400 to-primary"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex h-14 max-w-6xl items-center gap-3 px-3 sm:h-16 sm:gap-6 sm:px-6">
          <Link
            href="/portal"
            className="flex shrink-0 items-center gap-2.5 font-bold text-foreground"
            aria-label="Portal de clientes"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <LayoutDashboard className="size-5" />
            </span>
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
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Usuario y salir (escritorio) */}
          <div className="ml-auto hidden items-center gap-3 md:flex">
            <span
              className="max-w-44 truncate text-sm text-muted-foreground"
              title={userName}
            >
              {accountName}
            </span>
            <button
              type="button"
              onClick={logout}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
            >
              <LogOut className="size-4 shrink-0" />
              Salir
            </button>
          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className="ml-auto grid size-10 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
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
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-primary">
                    <LayoutDashboard className="size-5" />
                  </span>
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
                  <p className="truncate text-sm font-bold text-foreground">{accountName}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {userEmail || userName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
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
