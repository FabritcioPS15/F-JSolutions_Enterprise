'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  PortalCard,
  PortalEmptyState,
  PortalPageHeader,
  quoteStatusBadge,
} from '@/components/portal/ui'
import { PortalListSkeleton } from '@/components/portal/portal-skeleton'
import {
  formatPortalDate,
  formatPortalMoney,
  getPortalQuotes,
} from '@/lib/portal/client'
import type { PortalQuote } from '@/lib/portal/types'

type QuoteFilter = 'todas' | 'pendiente' | 'aprobada' | 'rechazada'

const FILTER_GROUPS: Record<Exclude<QuoteFilter, 'todas'>, string[]> = {
  pendiente: ['DRAFT', 'NEW', 'REVIEW', 'SENT'],
  aprobada: ['APPROVED'],
  rechazada: ['REJECTED', 'EXPIRED'],
}

const FILTERS: { id: QuoteFilter; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'pendiente', label: 'Pendientes' },
  { id: 'aprobada', label: 'Aprobadas' },
  { id: 'rechazada', label: 'Rechazadas / expiradas' },
]

export default function PortalQuotesPage() {
  const [quotes, setQuotes] = useState<PortalQuote[] | null>(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<QuoteFilter>('todas')

  useEffect(() => {
    getPortalQuotes()
      .then(setQuotes)
      .catch((err: Error) => setError(err.message))
  }, [])

  const counts = (quotes ?? []).reduce<Record<QuoteFilter, number>>(
    (acc, quote) => {
      acc.todas += 1
      for (const [key, statuses] of Object.entries(FILTER_GROUPS) as [
        Exclude<QuoteFilter, 'todas'>,
        string[],
      ][]) {
        if (statuses.includes(quote.status)) acc[key] += 1
      }
      return acc
    },
    { todas: 0, pendiente: 0, aprobada: 0, rechazada: 0 }
  )

  const visible =
    filter === 'todas'
      ? (quotes ?? [])
      : (quotes ?? []).filter((quote) => FILTER_GROUPS[filter].includes(quote.status))

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Cotizaciones"
        description="Cotizaciones emitidas a tu nombre y su estado actual."
      />

      {error ? (
        <PortalEmptyState title="No se pudieron cargar tus cotizaciones" description={error} />
      ) : quotes === null ? (
        <PortalListSkeleton />
      ) : quotes.length === 0 ? (
        <PortalEmptyState
          title="No hay cotizaciones"
          description="Las cotizaciones que te enviemos aparecerán aquí."
        />
      ) : (
        <>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar cotizaciones">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
                  filter === item.id
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'rounded-full px-1.5 py-px text-[10px] font-bold',
                    filter === item.id
                      ? 'bg-white/20 text-white'
                      : 'bg-muted text-muted-foreground'
                  )}
                >
                  {counts[item.id]}
                </span>
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <PortalEmptyState
              title="Sin cotizaciones en este filtro"
              description="Prueba con otro estado o vuelve más tarde."
            />
          ) : (
        <ul className="space-y-3">
          {visible.map((quote) => (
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
        </>
      )}
    </div>
  )
}
