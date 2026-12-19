import {
  Cable,
  Cloud,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react'
import type { AssetCategory, AssetNoteKind, AssetStatus } from '@/lib/portal/types'

export const ASSET_CATEGORIES: {
  value: AssetCategory
  label: string
  short: string
  icon: typeof Server
}[] = [
  { value: 'NETWORK', label: 'Redes y Wi-Fi', short: 'Redes', icon: Network },
  { value: 'SECURITY', label: 'Seguridad y antivirus', short: 'Seguridad', icon: ShieldCheck },
  { value: 'SERVER', label: 'Servidores', short: 'Servidores', icon: Server },
  { value: 'CLOUD', label: 'Nube', short: 'Nube', icon: Cloud },
  { value: 'CABLING', label: 'Cableado e infraestructura', short: 'Cableado', icon: Cable },
]

export function assetCategoryMeta(category: AssetCategory) {
  return (
    ASSET_CATEGORIES.find((item) => item.value === category) ?? {
      value: category,
      label: category,
      short: category,
      icon: Server,
    }
  )
}

export function assetStatusBadge(status: AssetStatus) {
  const map: Record<AssetStatus, { label: string; className: string }> = {
    OPERATIONAL: {
      label: 'Operativo',
      className: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    },
    WARNING: {
      label: 'Atención',
      className: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    },
    CRITICAL: {
      label: 'Crítico',
      className: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
    },
    MAINTENANCE: {
      label: 'Mantenimiento',
      className: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20',
    },
    RETIRED: {
      label: 'Retirado',
      className: 'bg-muted text-muted-foreground border-border',
    },
  }
  const info = map[status] ?? map.OPERATIONAL
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${info.className}`}
    >
      {info.label}
    </span>
  )
}

export function assetNoteKindLabel(kind: AssetNoteKind | string) {
  const map: Record<string, { label: string; className: string }> = {
    POLICY: {
      label: 'Política',
      className: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
    },
    ALERT: {
      label: 'Alerta',
      className: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    },
    BLOCKED_SUMMARY: {
      label: 'Bloqueos',
      className: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
    },
    INFO: {
      label: 'Nota',
      className: 'bg-muted text-muted-foreground border-border',
    },
  }
  const info = map[kind] ?? map.INFO
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${info.className}`}
    >
      {info.label}
    </span>
  )
}

export function expiryBadge(expiresAt: string | null) {
  if (!expiresAt) return null
  const daysLeft = Math.ceil(
    (new Date(expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  )
  if (daysLeft < 0) {
    return (
      <span className="inline-flex items-center rounded-full border border-rose-500/20 bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
        Vencido hace {Math.abs(daysLeft)} d
      </span>
    )
  }
  if (daysLeft <= 30) {
    return (
      <span className="inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
        Vence en {daysLeft} d
      </span>
    )
  }
  return null
}
