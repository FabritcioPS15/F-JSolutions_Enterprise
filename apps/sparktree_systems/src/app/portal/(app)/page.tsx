'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  FileText,
  Globe,
  Headset,
  Loader2,
  Mail,
  Phone,
  Plus,
} from 'lucide-react'
import {
  PortalCard,
  PortalEmptyState,
  projectStatusBadge,
  projectTypeLabel,
  quoteStatusBadge,
  requestStatusBadge,
} from '@/components/portal/ui'
import { EMPRESA } from '@/lib/constants'
import {
  formatPortalDate,
  formatPortalMoney,
  getPortalMe,
  getPortalSummary,
} from '@/lib/portal/client'
import type { PortalMe, PortalSummary } from '@/lib/portal/types'

function SummaryCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType
  label: string
  value: number
  href: string
}) {
  return (
    <Link href={href} className="block">
      <PortalCard className="flex items-center gap-4 transition hover:border-primary/40">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xl font-bold leading-none text-foreground sm:text-2xl">{value}</p>
          <p className="mt-1 text-sm leading-snug text-muted-foreground">{label}</p>
        </div>
      </PortalCard>
    </Link>
  )
}

export default function PortalDashboardPage() {
  const [summary, setSummary] = useState<PortalSummary | null>(null)
  const [me, setMe] = useState<PortalMe | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getPortalSummary(), getPortalMe().catch(() => null)])
      .then(([summaryData, meData]) => {
        setSummary(summaryData)
        setMe(meData)
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error || !summary) {
    return (
      <PortalEmptyState
        title="No se pudo cargar tu resumen"
        description={error || 'Inténtalo nuevamente en unos minutos.'}
      />
    )
  }

  const clientName = summary.client?.name ?? summary.client?.company ?? 'tu cuenta'
  const accountName =
    me?.client?.company ?? me?.user.company ?? me?.user.name ?? clientName
  const userEmail = me?.user.email
  const initials = accountName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-[#0F766E] to-[#14B8A6] p-5 text-white shadow-lg sm:p-7">
        <div
          className="absolute -right-12 -top-12 size-44 rounded-full bg-white/10"
          aria-hidden="true"
        />
        <div className="absolute -bottom-16 right-24 size-32 rounded-full bg-white/5"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/15 text-lg font-extrabold text-white ring-1 ring-white/25">
              {initials || 'FJ'}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                Portal de clientes
              </p>
              <h1 className="truncate text-xl font-extrabold sm:text-2xl">
                Hola, {clientName.split(' ')[0]}
              </h1>
              <p className="truncate text-sm text-white/80">
                {accountName}
                {userEmail ? ` · ${userEmail}` : ''}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href="/portal/solicitudes/nueva"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-white/90"
            >
              <Plus className="size-4" />
              Nueva solicitud
            </Link>
            <Link
              href="/portal/cotizaciones"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <FileText className="size-4" />
              Cotizaciones
            </Link>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        <SummaryCard
          icon={Headset}
          label="Solicitudes abiertas"
          value={summary.requests.open}
          href="/portal/solicitudes"
        />
        <SummaryCard
          icon={Globe}
          label="Servicios activos"
          value={summary.projects.active}
          href="/portal/servicios"
        />
        <SummaryCard
          icon={Clock}
          label="Cotizaciones pendientes"
          value={summary.quotes.pending}
          href="/portal/cotizaciones"
        />
        <SummaryCard
          icon={BadgeCheck}
          label="Cotizaciones aprobadas"
          value={summary.quotes.approved}
          href="/portal/cotizaciones"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PortalCard>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Solicitudes recientes</h2>
            <Link
              href="/portal/solicitudes"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Ver todas <ArrowRight className="size-3.5" />
            </Link>
          </div>
          {summary.recentRequests.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Aún no tienes solicitudes registradas.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {summary.recentRequests.map((request) => (
                <li key={request.id}>
                  <Link
                    href={`/portal/solicitudes/${request.id}`}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3 transition hover:bg-muted/50"
                  >
                    <div className="min-w-0 flex-1 basis-40">
                      <p className="truncate text-sm font-medium text-foreground">
                        {request.code} · {request.asunto}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatPortalDate(request.createdAt)}
                      </p>
                    </div>
                    {requestStatusBadge(request.status)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </PortalCard>

        <PortalCard>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Cotizaciones recientes</h2>
            <Link
              href="/portal/cotizaciones"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Ver todas <ArrowRight className="size-3.5" />
            </Link>
          </div>
          {summary.recentQuotes.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Aún no tienes cotizaciones registradas.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {summary.recentQuotes.map((quote) => (
                <li key={quote.id}>
                  <Link
                    href={`/portal/cotizaciones/${quote.id}`}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3 transition hover:bg-muted/50"
                  >
                    <div className="min-w-0 flex-1 basis-40">
                      <p className="truncate text-sm font-medium text-foreground">
                        {quote.code}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatPortalMoney(quote.total, quote.currency)} ·{' '}
                        {formatPortalDate(quote.createdAt)}
                      </p>
                    </div>
                    {quoteStatusBadge(quote.status)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </PortalCard>
      </div>

      <PortalCard>
        <h2 className="mb-3 font-semibold text-foreground">Tus servicios</h2>
        {summary.projects.total === 0 ? (
          <p className="text-sm text-muted-foreground">
            No hay servicios registrados a tu nombre todavía.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Tienes {summary.projects.active} servicio(s) en curso.{' '}
            <Link
              href="/portal/servicios"
              className="font-medium text-primary hover:underline"
            >
              Ver servicios
            </Link>
          </p>
        )}
      </PortalCard>

      <PortalCard className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-foreground">¿No encuentras lo que buscas?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Escríbenos o llámanos y te ayudaremos con tu cuenta.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <a
            href={`mailto:${EMPRESA.emailSoporte}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted"
          >
            <Mail className="size-4 text-primary" />
            Soporte por email
          </a>
          <a
            href={`tel:${EMPRESA.telefono.replace(/\s/g, '')}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Phone className="size-4" />
            {EMPRESA.telefono}
          </a>
        </div>
      </PortalCard>
    </div>
  )
}
