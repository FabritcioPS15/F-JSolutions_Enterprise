'use client'

import { useEffect, useState } from 'react'
import { PortalEmptyState, PortalPageHeader, requestChannelLabel, requestStatusBadge } from '@/components/portal/ui'
import { PortalListSkeleton } from '@/components/portal/portal-skeleton'
import { formatPortalDate, getPortalAdminRequests } from '@/lib/portal/client'
import type { PortalRequest } from '@/lib/portal/types'

export default function PortalAdminRequestsPage() {
  const [requests, setRequests] = useState<PortalRequest[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPortalAdminRequests()
      .then(setRequests)
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Solicitudes"
        description="Todas las solicitudes de soporte y servicios registradas en el portal."
      />

      {error ? (
        <PortalEmptyState title="No se pudieron cargar las solicitudes" description={error} />
      ) : requests === null ? (
        <PortalListSkeleton />
      ) : requests.length === 0 ? (
        <PortalEmptyState
          title="Sin solicitudes"
          description="No hay solicitudes registradas en el portal."
        />
      ) : (
        <ul className="space-y-3">
          {requests.map((request) => (
            <li
              key={request.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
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
                    {formatPortalDate(request.createdAt)} · {requestChannelLabel(request.channel)}
                    {request.categoria ? ` · ${request.categoria}` : ''}
                    {request.clientName ? ` · ${request.clientName}` : ''}
                  </p>
                </div>
                {requestStatusBadge(request.status)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
