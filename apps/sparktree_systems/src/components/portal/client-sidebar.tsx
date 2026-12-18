'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Building2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ShieldCheck,
  Ticket,
  User,
  Wrench,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  {
    href: '/portal',
    label: 'Resumen',
    icon: LayoutDashboard,
    exact: true,
    desc: 'Estado general de tu cuenta',
    color: 'from-blue-500 to-blue-600',
  },
  {
    href: '/portal/solicitudes',
    label: 'Solicitudes',
    icon: Ticket,
    desc: 'Historial de solicitudes',
    color: 'from-orange-500 to-orange-600',
  },
  {
    href: '/portal/cotizaciones',
    label: 'Cotizaciones',
    icon: FileText,
    desc: 'Presupuestos recibidos',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    href: '/portal/proyectos',
    label: 'Proyectos',
    icon: FolderKanban,
    desc: 'Proyectos y servicios activos',
    color: 'from-pink-500 to-pink-600',
  },
  {
    href: '/portal/servicios',
    label: 'Servicios',
    icon: Wrench,
    desc: 'Servicios contratados',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    href: '/portal/perfil',
    label: 'Mi perfil',
    icon: User,
    desc: 'Información de la cuenta',
    color: 'from-purple-500 to-purple-600',
  },
]

export function ClientSidebar({ isStaff = false }: { isStaff?: boolean }) {
  const pathname = usePathname()

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  return (
    <>
      {/* Sidebar escritorio */}
      <aside className="hidden w-64 shrink-0 md:block">
        <nav
          className="sticky top-20 space-y-2 rounded-2xl border border-border/50 bg-gradient-to-br from-card to-muted/30 p-4 shadow-lg backdrop-blur-sm"
          aria-label="Portal de clientes"
        >
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1769AA] to-[#12568C] p-3 text-white shadow-md">
            <Building2 className="size-5" />
            <div>
              <p className="text-sm font-bold">Mi Portal</p>
              <p className="text-[10px] font-medium text-white/80">Clientes SparkTree</p>
            </div>
          </div>
          {items.map(({ href, label, icon: Icon, exact, desc, color }) => {
            const active = isActive(href, exact)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200',
                  active
                    ? 'bg-gradient-to-r from-[#1769AA]/20 to-[#12568C]/20 text-[#1769AA] shadow-md'
                    : 'text-foreground/80 hover:bg-gradient-to-r hover:from-muted/50 hover:to-muted/30 hover:text-foreground'
                )}
              >
                <span
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-lg transition-all duration-200',
                    active
                      ? 'bg-gradient-to-br from-[#1769AA] to-[#12568C] text-white shadow-lg scale-105'
                      : `bg-gradient-to-br ${color} text-white shadow-md group-hover:scale-105`
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{label}</span>
                  <span
                    className={cn(
                      'block truncate text-[10px] font-normal',
                      active ? 'text-[#1769AA]/70' : 'text-muted-foreground'
                    )}
                  >
                    {desc}
                  </span>
                </span>
                {active && (
                  <span className="size-2 rounded-full bg-[#1769AA] shadow-[0_0_8px_rgba(23,105,170,0.6)]" />
                )}
              </Link>
            )
          })}
          {isStaff && (
            <div className="mt-3 border-t border-border/60 pt-3">
              <Link
                href="/portal/admin"
                className="group flex items-center gap-3 rounded-xl border border-[#1769AA]/25 bg-[#1769AA]/5 px-3 py-2.5 text-xs font-bold text-[#1769AA] transition-colors hover:bg-[#1769AA]/12"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#0B1F33] to-[#1769AA] text-white">
                  <ShieldCheck className="size-4" />
                </span>
                <span className="min-w-0 flex-1 truncate">Ir a Administración</span>
              </Link>
            </div>
          )}
        </nav>
      </aside>

      {/* Navegación móvil horizontal */}
      <nav
        className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 md:hidden"
        aria-label="Portal de clientes"
      >
        {items.map(({ href, label, icon: Icon, exact, color }) => {
          const active = isActive(href, exact)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200',
                active
                  ? 'border-[#1769AA]/50 bg-gradient-to-r from-[#1769AA]/20 to-[#12568C]/20 text-[#1769AA] shadow-md'
                  : 'border-border/50 bg-card text-muted-foreground hover:border-[#1769AA]/30 hover:text-foreground'
              )}
            >
              <span className={cn(
                'grid size-5 place-items-center rounded-full',
                active
                  ? 'bg-gradient-to-br from-[#1769AA] to-[#12568C] text-white'
                  : `bg-gradient-to-br ${color} text-white`
              )}>
                <Icon className="size-2.5" />
              </span>
              {label}
            </Link>
          )
        })}
      </nav>
    </>
  )
}
