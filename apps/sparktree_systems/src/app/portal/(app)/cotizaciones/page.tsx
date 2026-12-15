'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, FileText, Loader2 } from 'lucide-react'
import {
  PortalCard,
  PortalEmptyState,
  PortalPageHeader,
  quoteStatusBadge,
} from '@/components/portal/ui'
import {
  formatPortalDate,
  formatPortalMoney,
  getPortalQuotes,
} from '@/lib/portal/client'
import type { PortalQuote } from '@/lib/portal/types'

export default function PortalQuotesPage() {
  const [quotes, setQuotes] = useState<PortalQuote[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPortalQuotes()
      .then(setQuotes)
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Cotizaciones"
        description="Cotizaciones emitidas a tu nombre y su estado actual."
      />

      {error ? (
        <PortalEmptyState title="No se pudieron cargar tus cotizaciones" description={error} />
      ) : quotes === null ? (
        <div className="flex min-h-[30vh] items-center justify-center">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : quotes.length === 0 ? (
        <PortalEmptyState
          title="No hay cotizaciones"
          description="Las cotizaciones que te enviemos aparecerán aquí."
        />
      ) : (
        <ul className="space-y-3">
          {quotes.map((quote) => (
            <li key={quote.id}>
              <Link
                href={`/portal/cotizaciones/${quote.id}`}
                className="block"
              >
                <PortalCard className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 transition hover:border-primary/40">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <FileText className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground">{quote.code}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        {formatPortalDate(quote.createdAt)}
                        {quote.validUntil
                          ? ` · Vigente hasta ${formatPortalDate(quote.validUntil)}`
                          : ''}
                      </p>
                    </div>
                  </div>
                  <div className="ml-auto flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-bold text-foreground">
                        {formatPortalMoney(quote.total, quote.currency)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {quote.items.length} ítem{quote.items.length === 1 ? '' : 's'}
                      </p>
                    </div>
                    {quoteStatusBadge(quote.status)}
                    <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
                  </div>
                </PortalCard>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
