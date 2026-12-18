'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Building2, Users } from 'lucide-react'
import {
  PortalCard,
  PortalEmptyState,
  PortalPageHeader,
} from '@/components/portal/ui'
import { PortalListSkeleton } from '@/components/portal/portal-skeleton'
import { formatPortalDate, getPortalAdminClients } from '@/lib/portal/client'
import type { PortalAdminClient } from '@/lib/portal/types'

export default function PortalAdminClientsPage() {
  const [clients, setClients] = useState<PortalAdminClient[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPortalAdminClients()
      .then(setClients)
      .catch((err: Error) => setError(err.message))
  }, [])

  const totals = clients?.reduce(
    (acc, client) => ({
      requests: acc.requests + client.counts.requests,
      quotes: acc.quotes + client.counts.quotes,
      projects: acc.projects + client.counts.projects,
    }),
    { requests: 0, quotes: 0, projects: 0 }
  )

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Clientes"
        description="Clientes registrados en el portal y un resumen de su actividad."
      />

      {error ? (
        <PortalEmptyState
          title="No se pudieron cargar los clientes"
          description={error}
        />
      ) : clients === null ? (
        <PortalListSkeleton />
      ) : clients.length === 0 ? (
        <PortalEmptyState
          title="Aún no hay clientes"
          description="Cuando registres clientes en el CRM aparecerán aquí."
        />
      ) : (
        <>
          {totals ? (
            <div className="grid grid-cols-3 gap-3">
              <PortalCard className="p-4 text-center">
                <p className="text-2xl font-bold text-foreground">{totals.requests}</p>
                <p className="text-xs text-muted-foreground">Solicitudes</p>
              </PortalCard>
              <PortalCard className="p-4 text-center">
                <p className="text-2xl font-bold text-foreground">{totals.quotes}</p>
                <p className="text-xs text-muted-foreground">Cotizaciones</p>
              </PortalCard>
              <PortalCard className="p-4 text-center">
                <p className="text-2xl font-bold text-foreground">{totals.projects}</p>
                <p className="text-xs text-muted-foreground">Proyectos</p>
              </PortalCard>
            </div>
          ) : null}

          <ul className="space-y-3">
            {clients.map((client) => (
              <li key={client.id}>
                <Link
                  href={`/portal/admin/clientes/${client.id}`}
                  className="block rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Building2 className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground">
                          {client.company?.trim() || client.name}
                        </p>
                        {client.company?.trim() && client.company !== client.name ? (
                          <p className="text-sm text-muted-foreground">{client.name}</p>
                        ) : null}
                        <p className="mt-1 text-xs text-muted-foreground">
                          {client.email ?? 'Sin correo'}
                          {client.phone ? ` · ${client.phone}` : ''}
                          {client.city ? ` · ${client.city}` : ''}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Cliente desde {formatPortalDate(client.createdAt)}
                          {client.portalUsers > 0
                            ? ` · ${client.portalUsers} cuenta${client.portalUsers === 1 ? '' : 's'} de portal`
                            : ''}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Users className="size-3.5" />
                        <span>
                          {client.counts.requests} sol. · {client.counts.quotes} cot. ·{' '}
                          {client.counts.projects} proy.
                        </span>
                      </div>
                      <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
