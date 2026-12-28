'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Bell, CheckCheck, FileText, MessageSquareReply, Wrench } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  markNotificationsRead,
  readNotificationIds,
} from '@/components/portal/notification-bell'
import {
  PortalCard,
  PortalEmptyState,
  PortalPageHeader,
} from '@/components/portal/ui'
import { PortalDetailSkeleton } from '@/components/portal/portal-skeleton'
import { getPortalNotifications } from '@/lib/portal/client'
import type { PortalNotification } from '@/lib/portal/types'

const TYPE_META: Record<
  PortalNotification['type'],
  { icon: typeof Bell; label: string; className: string }
> = {
  reply: {
    icon: MessageSquareReply,
    label: 'Respuesta',
    className: 'bg-slate-500/10 text-slate-600',
  },
  quote: {
    icon: FileText,
    label: 'Cotización',
    className: 'bg-emerald-500/10 text-emerald-600',
  },
  service_expiry: {
    icon: Wrench,
    label: 'Servicio',
    className: 'bg-amber-500/10 text-amber-600',
  },
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

export default function PortalNotificationsPage() {
  const [notifications, setNotifications] = useState<PortalNotification[] | null>(null)
  const [error, setError] = useState('')
  const [readIds, setReadIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    getPortalNotifications()
      .then((data) => {
        setNotifications(data)
        setReadIds(readNotificationIds())
        markNotificationsRead(data.map((n) => n.id))
        setReadIds(readNotificationIds())
      })
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error) {
    return (
      <PortalCard>
        <p className="text-sm text-red-600">{error}</p>
      </PortalCard>
    )
  }

  if (!notifications) return <PortalDetailSkeleton />

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Notificaciones"
        description="Respuestas a tus solicitudes, novedades de cotizaciones y avisos de servicios."
        action={
          notifications.length > 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground">
              <Bell className="size-3.5" />
              {notifications.length} {notifications.length === 1 ? 'aviso' : 'avisos'}
            </span>
          ) : undefined
        }
      />

      {notifications.length === 0 ? (
        <PortalEmptyState
          title="Sin notificaciones"
          description="Aquí verás las respuestas de nuestro equipo, cambios en tus cotizaciones y avisos de renovación de servicios."
        />
      ) : (
        <PortalCard className="divide-y divide-border p-0">
          {notifications.map((notification) => {
            const meta = TYPE_META[notification.type] ?? TYPE_META.reply
            const Icon = meta.icon
            const isUnread = !readIds.has(notification.id)
            return (
              <Link
                key={notification.id}
                href={notification.href}
                className={cn(
                  'flex items-start gap-3 px-4 py-4 transition-colors hover:bg-muted/50 sm:px-5',
                  isUnread && 'bg-primary/[0.04]'
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl',
                    meta.className
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">
                      {notification.title}
                    </span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {meta.label}
                    </span>
                    {isUnread && (
                      <span className="size-2 shrink-0 rounded-full bg-primary" aria-label="Sin leer" />
                    )}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {notification.message}
                  </span>
                  <span className="mt-1.5 block text-xs text-muted-foreground/80">
                    {formatDateTime(notification.at)}
                  </span>
                </span>
              </Link>
            )
          })}
        </PortalCard>
      )}

      {notifications.length > 0 && (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CheckCheck className="size-3.5" />
          Las notificaciones se marcan como leídas al abrir esta página.
        </p>
      )}
    </div>
  )
}
