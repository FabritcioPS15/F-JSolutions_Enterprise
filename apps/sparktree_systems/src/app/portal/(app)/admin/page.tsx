'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Building2, FileText, FolderKanban, Ticket, UserCog, Users } from 'lucide-react'
import { PortalCard, PortalEmptyState, PortalPageHeader } from '@/components/portal/ui'
import { PortalListSkeleton } from '@/components/portal/portal-skeleton'
import { getPortalAdminOverview } from '@/lib/portal/client'
import type { PortalAdminOverview } from '@/lib/portal/types'

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string
  value: number
  hint?: string
  icon: typeof Users
}) {
  return (
    <PortalCard className="p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          {hint ? <p className="mt-0.5 text-[11px] text-muted-foreground/80">{hint}</p> : null}
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
      </div>
    </PortalCard>
  )
}

export default function PortalAdminOverviewPage() {
  const [overview, setOverview] = useState<PortalAdminOverview | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPortalAdminOverview()
      .then(setOverview)
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Resumen de administración"
        description="Indicadores generales del portal de clientes."
      />

      {error ? (
        <PortalEmptyState title="No se pudo cargar el resumen" description={error} />
      ) : overview === null ? (
        <PortalListSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard label="Clientes" value={overview.clients} icon={Building2} />
            <StatCard label="Usuarios" value={overview.users} icon={Users} />
            <StatCard
              label="Solicitudes"
              value={overview.requests.total}
              hint={`${overview.requests.open} abiertas · ${overview.requests.attended} atendidas`}
              icon={Ticket}
            />
            <StatCard
              label="Cotizaciones"
              value={overview.quotes.total}
              hint={`${overview.quotes.pending} pendientes · ${overview.quotes.approved} aprobadas`}
              icon={FileText}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <StatCard
              label="Proyectos"
              value={overview.projects.total}
              hint={`${overview.projects.active} activos`}
              icon={FolderKanban}
            />
            <PortalCard className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Gestiona las cuentas</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Crea usuarios del portal y vincúlalos a un cliente.
                </p>
              </div>
              <Link
                href="/portal/admin/usuarios"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                <UserCog className="size-4" />
                Usuarios
              </Link>
            </PortalCard>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {(
              [
                { href: '/portal/admin/clientes', label: 'Ver clientes', desc: 'Fichas y actividad' },
                { href: '/portal/admin/solicitudes', label: 'Ver solicitudes', desc: 'Todas las solicitudes' },
                { href: '/portal/admin/proyectos', label: 'Ver proyectos', desc: 'Proyectos y servicios' },
              ] as const
            ).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:border-primary/40"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
