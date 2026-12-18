'use client'

import { useEffect, useState } from 'react'
import { PortalEmptyState, PortalPageHeader, quoteStatusBadge } from '@/components/portal/ui'
import { PortalListSkeleton } from '@/components/portal/portal-skeleton'
import { formatPortalDate, formatPortalMoney, getPortalAdminQuotes } from '@/lib/portal/client'
import type { PortalQuote } from '@/lib/portal/types'

export default function PortalAdminQuotesPage() {
  const [quotes, setQuotes] = useState<PortalQuote[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPortalAdminQuotes()
      .then(setQuotes)
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Cotizaciones"
        description="Presupuestos y propuestas emitidas a todos los clientes."
      />

      {error ? (
        <PortalEmptyState title="No se pudieron cargar las cotizaciones" description={error} />
      ) : quotes === null ? (
        <PortalListSkeleton />
      ) : quotes.length === 0 ? (
        <PortalEmptyState
          title="Sin cotizaciones"
          description="No hay cotizaciones registradas."
        />
      ) : (
        <ul className="space-y-3">
          {quotes.map((quote) => (
            <li
              key={quote.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">
                    {quote.code} · {formatPortalMoney(quote.total, quote.currency)}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {quote.clientCompany?.trim() || quote.clientName}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Emitida {formatPortalDate(quote.issuedAt ?? quote.createdAt)}
                    {quote.validUntil ? ` · Válida hasta ${formatPortalDate(quote.validUntil)}` : ''}
                  </p>
                </div>
                {quoteStatusBadge(quote.status)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
