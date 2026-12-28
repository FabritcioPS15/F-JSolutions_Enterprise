'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowLeft,
  Building2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Ticket,
  UserCog,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  {
    href: '/portal/admin',
    label: 'Resumen',
    icon: LayoutDashboard,
    exact: true,
    desc: 'Indicadores generales',
    color: 'from-slate-700 to-slate-800',
    activeBg: 'bg-slate-700/12',
    activeText: 'text-slate-700',
    iconBg: 'from-slate-700 to-slate-800',
  },
  {
    href: '/portal/admin/clientes',
    label: 'Clientes',
    icon: Building2,
    desc: 'Fichas y actividad por cliente',
    color: 'from-emerald-700 to-emerald-800',
    activeBg: 'bg-emerald-700/12',
    activeText: 'text-emerald-700',
    iconBg: 'from-emerald-700 to-emerald-800',
  },
  {
    href: '/portal/admin/usuarios',
    label: 'Usuarios',
    icon: UserCog,
    desc: 'Cuentas de acceso al portal',
    color: 'from-violet-700 to-violet-800',
    activeBg: 'bg-violet-700/12',
    activeText: 'text-violet-700',
    iconBg: 'from-violet-700 to-violet-800',
  },
  {
    href: '/portal/admin/solicitudes',
    label: 'Solicitudes',
    icon: Ticket,
    desc: 'Todas las solicitudes registradas',
    color: 'from-amber-700 to-amber-800',
    activeBg: 'bg-amber-700/12',
    activeText: 'text-amber-700',
    iconBg: 'from-amber-700 to-amber-800',
  },
  {
    href: '/portal/admin/cotizaciones',
    label: 'Cotizaciones',
    icon: FileText,
    desc: 'Presupuestos de todos los clientes',
    color: 'from-slate-700 to-slate-800',
    activeBg: 'bg-slate-700/12',
    activeText: 'text-slate-700',
    iconBg: 'from-slate-700 to-slate-800',
  },
  {
    href: '/portal/admin/proyectos',
    label: 'Proyectos',
    icon: FolderKanban,
    desc: 'Proyectos y servicios activos',
    color: 'from-rose-800 to-rose-900',
    activeBg: 'bg-rose-800/12',
    activeText: 'text-rose-800',
    iconBg: 'from-rose-800 to-rose-900',
  },
]

export function AdminSidebar() {
  const pathname = usePathname()

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  return (
    <aside className="hidden w-64 shrink-0 md:block">
        <nav
          className="sticky top-20 space-y-2 rounded-2xl border border-border/50 bg-gradient-to-br from-card to-muted/30 p-4 shadow-lg backdrop-blur-sm"
          aria-label="Administración del portal"
        >
          <div
            className="mb-4 flex items-center gap-2 rounded-xl p-3 text-white shadow-md"
            style={{
              background:
                'linear-gradient(135deg, var(--portal-accent, #334155), var(--portal-accent-dark, #1e293b))',
            }}
          >
            <LayoutDashboard className="size-5" />
            <div>
              <p className="text-sm font-bold">Administración</p>
              <p className="text-[10px] font-medium text-white/80">Portal SparkTree</p>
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
          <div className="mt-3 border-t border-border/60 pt-3">
            <Link
              href="/portal"
              className="group flex items-center gap-3 rounded-xl border border-border/70 bg-muted/40 px-3 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-foreground/80">
                <ArrowLeft className="size-4" />
              </span>
              <span className="min-w-0 flex-1 truncate">Volver a Mi Portal</span>
            </Link>
          </div>
        </nav>
      </aside>
  )
}
