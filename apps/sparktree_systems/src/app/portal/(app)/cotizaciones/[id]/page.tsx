'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowLeft, Download } from 'lucide-react'
import {
  PortalCard,
  PortalEmptyState,
  quoteStatusBadge,
} from '@/components/portal/ui'
import { PortalDetailSkeleton } from '@/components/portal/portal-skeleton'
import {
  formatPortalDate,
  formatPortalMoney,
  getPortalQuote,
} from '@/lib/portal/client'
import { downloadQuoteDocument } from '@/lib/portal/quote-document'
import type { PortalQuote } from '@/lib/portal/types'

export default function PortalQuoteDetailPage() {
  const params = useParams<{ id: string }>()
  const [quote, setQuote] = useState<PortalQuote | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPortalQuote(params.id)
      .then(setQuote)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [params.id])

  if (loading) {
    return (
      <PortalDetailSkeleton />
    )
  }

  if (error || !quote) {
    return (
      <PortalEmptyState
        title="Cotización no encontrada"
        description={error || 'La cotización no existe o no pertenece a tu cuenta.'}
        action={
          <Link
            href="/portal/cotizaciones"
            className="text-sm font-medium text-primary hover:underline"
          >
            Volver a cotizaciones
          </Link>
        }
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/portal/cotizaciones"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" />
          Cotizaciones
        </Link>
      </div>

      <PortalCard>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="break-words text-lg font-bold text-foreground sm:text-xl">{quote.code}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Emitida el {formatPortalDate(quote.issuedAt ?? quote.createdAt)}
              {quote.validUntil
                ? ` · Vigente hasta ${formatPortalDate(quote.validUntil)}`
                : ''}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {quoteStatusBadge(quote.status)}
            <button
              type="button"
              onClick={() => downloadQuoteDocument(quote)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              <Download className="size-3.5" />
              Descargar
            </button>
          </div>
        </div>

        <dl className="mt-4 grid gap-3 rounded-xl border border-border bg-muted/30 p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs text-muted-foreground">Cliente</dt>
            <dd className="mt-0.5 font-medium text-foreground">
              {quote.clientCompany || quote.clientName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Emitida</dt>
            <dd className="mt-0.5 font-medium text-foreground">
              {formatPortalDate(quote.issuedAt ?? quote.createdAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Enviada</dt>
            <dd className="mt-0.5 font-medium text-foreground">
              {quote.sentAt ? formatPortalDate(quote.sentAt) : '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Vigente hasta</dt>
            <dd className="mt-0.5 font-medium text-foreground">
              {quote.validUntil ? formatPortalDate(quote.validUntil) : '—'}
            </dd>
          </div>
        </dl>

        {quote.notes ? (
          <p className="mt-4 rounded-xl bg-muted/50 p-4 text-sm text-foreground">
            {quote.notes}
          </p>
        ) : null}
      </PortalCard>

      <PortalCard className="overflow-hidden p-0 sm:p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-3 py-3 sm:px-5 font-medium">Ítem</th>
                <th className="px-3 py-3 text-right font-medium">Cant.</th>
                <th className="px-3 py-3 text-right font-medium">Precio</th>
                <th className="px-3 py-3 text-right font-medium">Dto.</th>
                <th className="px-3 py-3 sm:px-5 text-right font-medium">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {quote.items.map((item) => (
                <tr key={item.id}>
                  <td className="px-3 py-3 sm:px-5">
                    <p className="font-medium text-foreground">{item.name}</p>
                    {item.description ? (
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    ) : null}
                  </td>
                  <td className="px-3 py-3 text-right">{item.quantity}</td>
                  <td className="px-3 py-3 text-right">
                    {formatPortalMoney(item.unitPrice, quote.currency)}
                  </td>
                  <td className="px-3 py-3 text-right">
                    {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                  </td>
                  <td className="px-3 py-3 sm:px-5 text-right font-medium">
                    {formatPortalMoney(item.subtotal, quote.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="space-y-1.5 border-t border-border px-4 py-4 text-sm sm:px-5">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd>{formatPortalMoney(quote.subtotal, quote.currency)}</dd>
          </div>
          {quote.discountTotal > 0 ? (
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Descuentos</dt>
              <dd>-{formatPortalMoney(quote.discountTotal, quote.currency)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between">
            <dt className="text-muted-foreground">IGV</dt>
            <dd>{formatPortalMoney(quote.taxAmount, quote.currency)}</dd>
          </div>
          <div className="flex justify-between rounded-lg bg-primary/10 px-3 py-2.5 text-base font-extrabold text-foreground">
            <dt>Total</dt>
            <dd>{formatPortalMoney(quote.total, quote.currency)}</dd>
          </div>
        </dl>
      </PortalCard>
    </div>
  )
}
