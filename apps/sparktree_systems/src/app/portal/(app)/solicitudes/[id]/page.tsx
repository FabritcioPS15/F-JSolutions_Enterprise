'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowLeft, Loader2, MessageSquareReply } from 'lucide-react'
import {
  PortalCard,
  PortalEmptyState,
  requestChannelLabel,
  requestStatusBadge,
} from '@/components/portal/ui'
import {
  formatPortalDate,
  getPortalRequest,
} from '@/lib/portal/client'
import type { PortalRequest } from '@/lib/portal/types'

export default function PortalRequestDetailPage() {
  const params = useParams<{ id: string }>()
  const [request, setRequest] = useState<PortalRequest | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPortalRequest(params.id)
      .then(setRequest)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [params.id])

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error || !request) {
    return (
      <PortalEmptyState
        title="Solicitud no encontrada"
        description={error || 'La solicitud no existe o no pertenece a tu cuenta.'}
        action={
          <Link
            href="/portal/solicitudes"
            className="text-sm font-medium text-primary hover:underline"
          >
            Volver a mis solicitudes
          </Link>
        }
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/portal/solicitudes"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" />
          Mis solicitudes
        </Link>
      </div>

      <PortalCard>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="break-words text-lg font-bold text-foreground sm:text-xl">
              {request.code} · {request.asunto}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Creada el {formatPortalDate(request.createdAt)} ·{' '}
              {requestChannelLabel(request.channel)}
              {request.categoria ? ` · ${request.categoria}` : ''}
              {request.quoteCode ? ` · Cotización ${request.quoteCode}` : ''}
            </p>
          </div>
          {requestStatusBadge(request.status)}
        </div>
        <p className="mt-4 whitespace-pre-wrap rounded-xl bg-muted/50 p-4 text-sm text-foreground">
          {request.mensaje}
        </p>
      </PortalCard>

      <PortalCard>
        <h2 className="mb-4 font-semibold text-foreground">Respuestas del equipo</h2>
        {(request.replies ?? []).length === 0 ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MessageSquareReply className="size-4" />
            Aún no hay respuestas. Te notificaremos cuando nuestro equipo revise tu
            solicitud.
          </p>
        ) : (
          <ol className="space-y-4">
            {(request.replies ?? []).map((reply, index) => (
              <li
                key={index}
                className="rounded-xl border border-border bg-muted/30 p-4"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-foreground">
                    {reply.subject || 'Respuesta de soporte'}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {formatPortalDate(reply.at)}
                  </span>
                </div>
                <p className="whitespace-pre-wrap text-sm text-foreground">
                  {reply.message}
                </p>
              </li>
            ))}
          </ol>
        )}
      </PortalCard>
    </div>
  )
}
