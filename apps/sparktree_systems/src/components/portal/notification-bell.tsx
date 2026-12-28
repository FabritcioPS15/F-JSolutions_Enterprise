'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Bell,
  FileText,
  MessageSquareReply,
  Wrench,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { getPortalNotifications } from '@/lib/portal/client'
import type { PortalNotification } from '@/lib/portal/types'

export const NOTIFICATIONS_READ_KEY = 'portal:notifications:read'
export const NOTIFICATIONS_READ_EVENT = 'portal:notifications:read'

export function readNotificationIds(): Set<string> {
  if (typeof window === 'undefined') return new Set()
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_READ_KEY)
    const parsed = raw ? (JSON.parse(raw) as string[]) : []
    return new Set(parsed)
  } catch {
    return new Set()
  }
}

export function markNotificationsRead(ids: string[]) {
  if (typeof window === 'undefined' || ids.length === 0) return
  const read = readNotificationIds()
  for (const id of ids) read.add(id)
  window.localStorage.setItem(NOTIFICATIONS_READ_KEY, JSON.stringify([...read]))
  window.dispatchEvent(new Event(NOTIFICATIONS_READ_EVENT))
}

const TYPE_META: Record<
  PortalNotification['type'],
  { icon: typeof Bell; className: string }
> = {
  reply: { icon: MessageSquareReply, className: 'bg-slate-500/10 text-slate-600' },
  quote: { icon: FileText, className: 'bg-emerald-500/10 text-emerald-600' },
  service_expiry: { icon: Wrench, className: 'bg-amber-500/10 text-amber-600' },
}

function timeAgo(value: string) {
  const diff = Date.now() - new Date(value).getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return 'ahora'
  if (minutes < 60) return `hace ${minutes} min`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `hace ${hours} h`
  const days = Math.floor(hours / 24)
  if (days < 30) return `hace ${days} d`
  return new Intl.DateTimeFormat('es-PE', { day: '2-digit', month: 'short' }).format(
    new Date(value)
  )
}

export function useUnreadNotifications() {
  const pathname = usePathname()
  const [unread, setUnread] = useState(0)

  const refresh = useCallback(async () => {
    try {
      const notifications = await getPortalNotifications()
      const read = readNotificationIds()
      setUnread(notifications.filter((n) => !read.has(n.id)).length)
    } catch {
      setUnread(0)
    }
  }, [])

  useEffect(() => {
    void refresh()
    const onRead = () => void refresh()
    const onStorage = (event: StorageEvent) => {
      if (event.key === NOTIFICATIONS_READ_KEY) onRead()
    }
    window.addEventListener(NOTIFICATIONS_READ_EVENT, onRead)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(NOTIFICATIONS_READ_EVENT, onRead)
      window.removeEventListener('storage', onStorage)
    }
  }, [refresh, pathname])

  return unread
}

export function NotificationBell() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<PortalNotification[] | null>(null)
  const [readIds, setReadIds] = useState<Set<string>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)
  const unread = useUnreadNotifications()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  async function toggle() {
    if (open) {
      setOpen(false)
      return
    }
    setOpen(true)
    setItems(null)
    try {
      const data = await getPortalNotifications()
      setItems(data.slice(0, 5))
      setReadIds(readNotificationIds())
      // Al desplegar el panel el usuario ya vio los avisos: se marcan como leídos.
      markNotificationsRead(data.map((n) => n.id))
      setReadIds(readNotificationIds())
    } catch {
      setItems([])
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-label={unread > 0 ? `Notificaciones, ${unread} sin leer` : 'Notificaciones'}
        aria-expanded={open}
        aria-haspopup="menu"
        className="relative grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white/85 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cbd5e1]/60"
      >
        <Bell className="size-5" />
        {unread > 0 && (
          <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-[#64748b] px-1 text-[10px] font-bold leading-5 text-[#1e293b] shadow">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Notificaciones recientes"
          className="absolute right-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] origin-top-right overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-xl animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="text-sm font-bold">Notificaciones</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar notificaciones"
              className="grid size-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {items === null ? (
              <div className="space-y-2 p-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex items-start gap-3 rounded-xl p-2">
                    <div className="size-9 shrink-0 animate-pulse rounded-lg bg-muted" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-3/4 animate-pulse rounded bg-muted" />
                      <div className="h-2.5 w-1/2 animate-pulse rounded bg-muted" />
                    </div>
                  </div>
                ))}
              </div>
            ) : items.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                No tienes notificaciones por ahora.
              </p>
            ) : (
              items.map((notification) => {
                const meta = TYPE_META[notification.type] ?? TYPE_META.reply
                const Icon = meta.icon
                const isUnread = !readIds.has(notification.id)
                return (
                  <Link
                    key={notification.id}
                    href={notification.href}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-start gap-3 px-4 py-3 transition-colors hover:bg-muted/60',
                      isUnread && 'bg-primary/[0.05]'
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg',
                        meta.className
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-xs font-bold text-foreground">
                          {notification.title}
                        </span>
                        {isUnread && (
                          <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-label="Sin leer" />
                        )}
                      </span>
                      <span className="mt-0.5 line-clamp-2 block text-[11px] text-muted-foreground">
                        {notification.message}
                      </span>
                      <span className="mt-1 block text-[10px] font-medium uppercase tracking-wide text-muted-foreground/70">
                        {timeAgo(notification.at)}
                      </span>
                    </span>
                  </Link>
                )
              })
            )}
          </div>

          <Link
            href="/portal/notificaciones"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-1.5 border-t border-border bg-muted/40 px-4 py-2.5 text-xs font-bold text-primary transition-colors hover:bg-muted"
          >
            Ver todas las notificaciones
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      )}
    </div>
  )
}
