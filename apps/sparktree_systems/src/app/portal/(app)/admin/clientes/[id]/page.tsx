'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowLeft, Building2, Mail, MapPin, Phone } from 'lucide-react'
import {
  PortalCard,
  PortalEmptyState,
  PortalPageHeader,
  projectStatusBadge,
  projectTypeLabel,
  quoteStatusBadge,
  requestStatusBadge,
} from '@/components/portal/ui'
import { PortalDetailSkeleton } from '@/components/portal/portal-skeleton'
import { ClientAssetsManager } from '@/components/portal/client-assets-manager'
import {
  formatPortalDate,
  formatPortalMoney,
  getPortalAdminClient,
} from '@/lib/portal/client'
import type { PortalAdminClientDetail } from '@/lib/portal/types'

export default function PortalAdminClientPage() {
  const params = useParams<{ id: string }>()
  const [detail, setDetail] = useState<PortalAdminClientDetail | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPortalAdminClient(params.id)
      .then(setDetail)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [params.id])

  if (loading) {
    return <PortalDetailSkeleton />
  }

  if (error || !detail) {
    return (
      <PortalEmptyState
        title="No se pudo cargar el cliente"
        description={error || 'El cliente no existe o no está disponible.'}
        action={
          <Link
            href="/portal/admin/clientes"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-muted"
          >
            <ArrowLeft className="size-4" />
            Volver a clientes
          </Link>
        }
      />
    )
  }

  const { client, requests, quotes, projects } = detail

  return (
    <div className="space-y-6">
      <Link
        href="/portal/admin/clientes"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Volver a clientes
      </Link>

      <PortalPageHeader
        title={client.company?.trim() || client.name}
        description={
          client.company?.trim() && client.company !== client.name
            ? client.name
            : 'Ficha del cliente en el portal'
        }
      />

      <PortalCard>
        <div className="flex flex-wrap items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Building2 className="size-6" />
          </span>
          <div className="min-w-0 flex-1 space-y-1 text-sm">
            <p className="font-semibold text-foreground">
              {client.company?.trim() || client.name}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
              {client.email ? (
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="size-3.5" /> {client.email}
                </span>
              ) : null}
              {client.phone ? (
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="size-3.5" /> {client.phone}
                </span>
              ) : null}
              {client.city ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" /> {client.city}
                </span>
              ) : null}
            </div>
            <p className="text-xs text-muted-foreground">
              Cliente desde {formatPortalDate(client.createdAt)} ·{' '}
              {client.portalUsers} cuenta{client.portalUsers === 1 ? '' : 's'} de portal
            </p>
          </div>
          <div className="flex gap-4 text-center">
            <div>
              <p className="text-xl font-bold text-foreground">{requests.length}</p>
              <p className="text-[11px] text-muted-foreground">Solicitudes</p>
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">{quotes.length}</p>
              <p className="text-[11px] text-muted-foreground">Cotizaciones</p>
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">{projects.length}</p>
              <p className="text-[11px] text-muted-foreground">Proyectos</p>
            </div>
          </div>
        </div>
      </PortalCard>

      <ClientAssetsManager clientId={client.id} />

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-foreground">Solicitudes</h2>
        {requests.length === 0 ? (
          <PortalEmptyState
            title="Sin solicitudes"
            description="Este cliente no ha registrado solicitudes en el portal."
          />
        ) : (
          <ul className="space-y-3">
            {requests.map((request) => (
              <li
                key={request.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">
                      {request.code} · {request.asunto}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatPortalDate(request.createdAt)}
                      {request.categoria ? ` · ${request.categoria}` : ''}
                    </p>
                  </div>
                  {requestStatusBadge(request.status)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-foreground">Cotizaciones</h2>
        {quotes.length === 0 ? (
          <PortalEmptyState
            title="Sin cotizaciones"
            description="Este cliente no tiene cotizaciones registradas."
          />
        ) : (
          <ul className="space-y-3">
            {quotes.map((quote) => (
              <li
                key={quote.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">
                      {quote.code} · {formatPortalMoney(quote.total, quote.currency)}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Emitida {formatPortalDate(quote.issuedAt ?? quote.createdAt)}
                      {quote.validUntil
                        ? ` · Válida hasta ${formatPortalDate(quote.validUntil)}`
                        : ''}
                    </p>
                  </div>
                  {quoteStatusBadge(quote.status)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-foreground">Proyectos</h2>
        {projects.length === 0 ? (
          <PortalEmptyState
            title="Sin proyectos"
            description="Este cliente no tiene proyectos registrados."
          />
        ) : (
          <ul className="space-y-3">
            {projects.map((project) => (
              <li
                key={project.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">{project.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {projectTypeLabel(project.type)}
                      {project.productionUrl ? ` · ${project.productionUrl}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {projectStatusBadge(project.status)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
