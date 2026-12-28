'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Building2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Server,
  ShieldCheck,
  Ticket,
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
    color: 'from-slate-700 to-slate-800',
    activeBg: 'bg-slate-700/12',
    activeText: 'text-slate-700',
    iconBg: 'from-slate-700 to-slate-800',
  },
  {
    href: '/portal/solicitudes',
    label: 'Solicitudes',
    icon: Ticket,
    desc: 'Historial de solicitudes',
    color: 'from-amber-700 to-amber-800',
    activeBg: 'bg-amber-700/12',
    activeText: 'text-amber-700',
    iconBg: 'from-amber-700 to-amber-800',
  },
  {
    href: '/portal/cotizaciones',
    label: 'Cotizaciones',
    icon: FileText,
    desc: 'Presupuestos recibidos',
    color: 'from-slate-700 to-slate-800',
    activeBg: 'bg-slate-700/12',
    activeText: 'text-slate-700',
    iconBg: 'from-slate-700 to-slate-800',
  },
  {
    href: '/portal/proyectos',
    label: 'Proyectos',
    icon: FolderKanban,
    desc: 'Proyectos y servicios activos',
    color: 'from-rose-800 to-rose-900',
    activeBg: 'bg-rose-800/12',
    activeText: 'text-rose-800',
    iconBg: 'from-rose-800 to-rose-900',
  },
  {
    href: '/portal/infraestructura',
    label: 'Infraestructura',
    icon: Server,
    desc: 'Equipos, redes y seguridad',
    color: 'from-emerald-700 to-emerald-800',
    activeBg: 'bg-emerald-700/12',
    activeText: 'text-emerald-700',
    iconBg: 'from-emerald-700 to-emerald-800',
  },
  {
    href: '/portal/servicios',
    label: 'Servicios',
    icon: Wrench,
    desc: 'Servicios contratados',
    color: 'from-violet-700 to-violet-800',
    activeBg: 'bg-violet-700/12',
    activeText: 'text-violet-700',
    iconBg: 'from-violet-700 to-violet-800',
  },
]

export function ClientSidebar({ isStaff = false }: { isStaff?: boolean }) {
  const pathname = usePathname()

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  return (
    <aside className="hidden w-64 shrink-0 md:block">
        <nav
          className="sticky top-20 space-y-2 rounded-2xl border border-border/50 bg-gradient-to-br from-card to-muted/30 p-4 shadow-lg backdrop-blur-sm"
          aria-label="Portal de clientes"
        >
          <div
            className="mb-4 flex items-center gap-2 rounded-xl p-3 text-white shadow-md"
            style={{
              background:
                'linear-gradient(135deg, var(--portal-accent, #334155), var(--portal-accent-dark, #1e293b))',
            }}
          >
            <Building2 className="size-5" />
            <div>
              <p className="text-sm font-bold">Mi Portal</p>
              <p className="text-[10px] font-medium text-white/80">Clientes SparkTree</p>
            </div>
          </div>
          {items.map(({ href, label, icon: Icon, exact, desc, color, activeBg, activeText, iconBg }) => {
            const active = isActive(href, exact)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200',
                  active
                    ? `${activeBg} ${activeText} shadow-sm`
                    : 'text-foreground/80 hover:bg-muted/60 hover:text-foreground'
                )}
              >
                <span
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-lg transition-all duration-200',
                    active
                      ? 'text-white shadow-md'
                      : `bg-gradient-to-br ${color} text-white group-hover:scale-105`
                  )}
                  style={
                    active
                      ? {
                          background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))`,
                        }
                      : undefined
                  }
                >
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{label}</span>
                  <span
                    className={cn(
                      'block truncate text-[10px] font-normal',
                      active ? `${activeText}/75` : 'text-muted-foreground'
                    )}
                  >
                    {desc}
                  </span>
                </span>
                {active && (
                  <span className={cn('size-2 rounded-full', activeText.replace('/12', ''))} />
                )}
              </Link>
            )
          })}
          {isStaff && (
            <div className="mt-3 border-t border-border/60 pt-3">
              <Link
                href="/portal/admin"
                className="group flex items-center gap-3 rounded-xl border border-[#334155]/25 bg-[#334155]/5 px-3 py-2.5 text-xs font-bold text-[#334155] transition-colors hover:bg-[#334155]/12"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#1e293b] to-[#334155] text-white">
                  <ShieldCheck className="size-4" />
                </span>
                <span className="min-w-0 flex-1 truncate">Ir a Administración</span>
              </Link>
            </div>
          )}
        </nav>
      </aside>
  )
}
