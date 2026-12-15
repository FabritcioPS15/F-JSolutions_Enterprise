import {
  AppWindow,
  Code2,
  Globe,
  Server,
  ShoppingCart,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  projectStatusLabels,
  projectStatusTones,
  projectTypeLabels,
  quoteStatusLabels,
  quoteStatusTones,
  requestChannelLabels,
  requestStatusLabels,
  requestStatusTones,
} from '@/lib/portal/client'

export function PortalBadge({
  label,
  tone = 'bg-slate-200 text-slate-700',
  className,
}: {
  label: string
  tone?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium',
        tone,
        className
      )}
    >
      {label}
    </span>
  )
}

export function requestStatusBadge(status: string) {
  return (
    <PortalBadge
      label={requestStatusLabels[status] ?? status}
      tone={requestStatusTones[status] ?? 'bg-slate-200 text-slate-700'}
    />
  )
}

export function projectStatusBadge(status: string) {
  return (
    <PortalBadge
      label={projectStatusLabels[status] ?? status}
      tone={projectStatusTones[status] ?? 'bg-slate-200 text-slate-700'}
    />
  )
}

export function projectTypeLabel(type: string) {
  return projectTypeLabels[type] ?? type
}

const projectTypeIcons: Record<string, LucideIcon> = {
  LANDING: Globe,
  WEBSITE: Globe,
  WEBAPP: AppWindow,
  ECOMMERCE: ShoppingCart,
  SOFTWARE: Code2,
  MAINTENANCE: Wrench,
}

export function projectTypeIcon(type: string): LucideIcon {
  return projectTypeIcons[type] ?? Server
}

export function quoteStatusBadge(status: string) {
  return (
    <PortalBadge
      label={quoteStatusLabels[status] ?? status}
      tone={quoteStatusTones[status] ?? 'bg-slate-200 text-slate-700'}
    />
  )
}

export function requestChannelLabel(channel: string) {
  return requestChannelLabels[channel] ?? channel
}

export function PortalCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5',
        className
      )}
    >
      {children}
    </div>
  )
}

export function PortalEmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-14 text-center">
      <p className="text-base font-semibold text-foreground">{title}</p>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}

export function PortalPageHeader({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
