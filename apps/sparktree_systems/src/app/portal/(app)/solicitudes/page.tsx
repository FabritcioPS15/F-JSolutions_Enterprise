'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Loader2, Plus } from 'lucide-react'
import {
  PortalEmptyState,
  PortalPageHeader,
  requestChannelLabel,
  requestStatusBadge,
} from '@/components/portal/ui'
import { formatPortalDate, getPortalRequests } from '@/lib/portal/client'
import type { PortalRequest } from '@/lib/portal/types'

export default function PortalRequestsPage() {
  const [requests, setRequests] = useState<PortalRequest[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPortalRequests()
      .then(setRequests)
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Mis solicitudes"
        description="Solicitudes de soporte y servicios registradas en tu cuenta."
        action={
          <Link
            href="/portal/solicitudes/nueva"
            className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:w-auto"
          >
            <Plus className="size-4" />
            Nueva solicitud
          </Link>
        }
      />

      {error ? (
        <PortalEmptyState title="No se pudieron cargar tus solicitudes" description={error} />
      ) : requests === null ? (
        <div className="flex min-h-[30vh] items-center justify-center">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : requests.length === 0 ? (
        <PortalEmptyState
          title="Aún no tienes solicitudes"
          description="Cuando necesites soporte o quieras consultar por un servicio, crea tu primera solicitud."
          action={
            <Link
              href="/portal/solicitudes/nueva"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:w-auto"
            >
              <Plus className="size-4" />
              Crear solicitud
            </Link>
          }
        />
      ) : (
        <ul className="space-y-3">
          {requests.map((request) => (
            <li key={request.id}>
              <Link
                href={`/portal/solicitudes/${request.id}`}
                className="block rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">
                      {request.code} · {request.asunto}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {request.mensaje}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {formatPortalDate(request.createdAt)} ·{' '}
                      {requestChannelLabel(request.channel)}
                      {request.categoria ? ` · ${request.categoria}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {requestStatusBadge(request.status)}
                    <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
