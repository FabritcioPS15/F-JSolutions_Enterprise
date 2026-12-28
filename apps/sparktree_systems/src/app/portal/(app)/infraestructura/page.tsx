'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, Info, Search, ShieldAlert, Wifi } from 'lucide-react'
import {
  ASSET_CATEGORIES,
  assetCategoryMeta,
  assetStatusBadge,
  expiryBadge,
} from '@/components/portal/asset-meta'
import { PortalCard, PortalEmptyState, PortalPageHeader } from '@/components/portal/ui'
import { formatPortalDate, getPortalAssets } from '@/lib/portal/client'
import { DEMO_ASSETS } from '@/lib/portal/demo-assets'
import type { AssetCategory, AssetStatus, PortalAsset } from '@/lib/portal/types'

export default function PortalInfrastructurePage() {
  const [assets, setAssets] = useState<PortalAsset[]>([])
  const [category, setCategory] = useState<AssetCategory | 'ALL'>('ALL')
  const [statusFilter, setStatusFilter] = useState<AssetStatus | 'ALL' | 'EXPIRING'>('ALL')
  const [search, setSearch] = useState('')
  const [usingDemo, setUsingDemo] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPortalAssets()
      .then((data) => {
        if (data && data.length > 0) {
          setAssets(data)
        } else {
          setAssets(DEMO_ASSETS)
          setUsingDemo(true)
        }
      })
      .catch(() => {
        setAssets(DEMO_ASSETS)
        setUsingDemo(true)
      })
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const limit = Date.now() + 30 * 24 * 60 * 60 * 1000
    return assets.filter((item) => {
      if (category !== 'ALL' && item.category !== category) return false
      if (statusFilter === 'EXPIRING') {
        if (!item.expiresAt || item.status === 'RETIRED') return false
        if (new Date(item.expiresAt).getTime() > limit) return false
      } else if (statusFilter !== 'ALL' && item.status !== statusFilter) {
        return false
      }
      if (!q) return true
      return [item.name, item.vendor, item.model, item.location, item.ipAddress, item.kind]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(q))
    })
  }, [assets, category, statusFilter, search])

  const stats = useMemo(() => {
    const now = Date.now()
    const limit = now + 30 * 24 * 60 * 60 * 1000
    const operational = assets.filter((a) => a.status === 'OPERATIONAL').length
    const expiring = assets.filter(
      (a) => a.expiresAt && new Date(a.expiresAt).getTime() <= limit && a.status !== 'RETIRED'
    ).length
    const wifiTotal = assets.reduce((sum, a) => sum + a.counts.wifiNetworks, 0)
    return { total: assets.length, operational, expiring, wifiTotal }
  }, [assets])

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Infraestructura"
        description="Consulta tus equipos, redes Wi-Fi, conexiones de switches, vigencias de antivirus y políticas de firewall."
      />

      {usingDemo && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-slate-500/20 bg-slate-500/5 px-4 py-3 text-xs text-slate-800 dark:text-slate-200">
          <Info className="mt-0.5 size-4 shrink-0" />
          <p>
            <strong>Vista previa de interfaz:</strong> estás viendo datos de ejemplo para probar
            redes Wi-Fi, conexiones de switches, antivirus y políticas de firewall mientras se
            activa el módulo en backend.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <PortalCard className="p-3 sm:p-4">
          <p className="text-[11px] font-medium text-muted-foreground sm:text-xs">
            Activos registrados
          </p>
          <p className="mt-1 text-xl font-bold text-foreground sm:text-2xl">{stats.total}</p>
        </PortalCard>
        <PortalCard className="p-3 sm:p-4">
          <p className="text-[11px] font-medium text-muted-foreground sm:text-xs">Operativos</p>
          <p className="mt-1 text-xl font-bold text-emerald-600 dark:text-emerald-400 sm:text-2xl">
            {stats.operational}
          </p>
        </PortalCard>
        <PortalCard className="p-3 sm:p-4">
          <p className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
            <ShieldAlert className="size-3.5 shrink-0 text-amber-500" />
            <span className="truncate">Por vencer / vencidos</span>
          </p>
          <p className="mt-1 text-xl font-bold text-amber-600 dark:text-amber-400 sm:text-2xl">
            {stats.expiring}
          </p>
        </PortalCard>
        <PortalCard className="p-3 sm:p-4">
          <p className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
            <Wifi className="size-3.5 shrink-0 text-primary" />
            Redes Wi-Fi
          </p>
          <p className="mt-1 text-xl font-bold text-foreground sm:text-2xl">{stats.wifiTotal}</p>
        </PortalCard>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory('ALL')}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            category === 'ALL'
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-card text-muted-foreground hover:text-foreground'
          }`}
        >
          Todos ({assets.length})
        </button>
        {ASSET_CATEGORIES.map((item) => {
          const count = assets.filter((a) => a.category === item.value).length
          const Icon = item.icon
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => setCategory(item.value)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                category === item.value
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="size-3.5" />
              {item.short} ({count})
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, marca, ubicación o IP..."
            className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground outline-none transition focus:border-primary"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as AssetStatus | 'ALL' | 'EXPIRING')
          }
          className="rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground outline-none transition focus:border-primary"
        >
          <option value="ALL">Todos los estados</option>
          <option value="OPERATIONAL">Operativo</option>
          <option value="WARNING">Atención</option>
          <option value="EXPIRING">Por vencer / vencidos</option>
          <option value="MAINTENANCE">Mantenimiento</option>
          <option value="CRITICAL">Crítico</option>
        </select>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl border border-border bg-card/60" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <PortalEmptyState
          title="Aún no hay activos en esta categoría"
          description="Tu equipo de soporte publicará aquí tus equipos, redes Wi-Fi, conexiones y licencias."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((asset) => {
            const meta = assetCategoryMeta(asset.category)
            const Icon = meta.icon
            const expiry = expiryBadge(asset.expiresAt)
            return (
              <Link
                key={asset.id}
                href={`/portal/infraestructura/${asset.id}`}
                className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-foreground group-hover:text-primary">
                        {asset.name}
                      </h3>
                      <p className="truncate text-xs text-muted-foreground">
                        {meta.short}
                        {asset.vendor ? ` · ${asset.vendor}` : ''}
                        {asset.model ? ` ${asset.model}` : ''}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {assetStatusBadge(asset.status)}
                  {expiry}
                  {asset.licenseCount != null ? (
                    <span className="rounded-full border border-border bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {asset.licenseCount} licencias
                    </span>
                  ) : null}
                </div>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {asset.location ? <span>Ubicación: {asset.location}</span> : null}
                  {asset.ipAddress ? <span>IP: {asset.ipAddress}</span> : null}
                  {asset.expiresAt ? (
                    <span>Vigencia: {formatPortalDate(asset.expiresAt)}</span>
                  ) : null}
                </div>

                {(asset.counts.wifiNetworks > 0 ||
                  asset.counts.ports > 0 ||
                  asset.counts.notes > 0) && (
                  <div className="mt-3 flex flex-wrap gap-3 border-t border-border/60 pt-3 text-[11px] font-medium text-muted-foreground">
                    {asset.counts.wifiNetworks > 0 ? (
                      <span>{asset.counts.wifiNetworks} red(es) Wi-Fi</span>
                    ) : null}
                    {asset.counts.ports > 0 ? (
                      <span>{asset.counts.ports} puerto(s)</span>
                    ) : null}
                    {asset.counts.notes > 0 ? (
                      <span>{asset.counts.notes} nota(s)/política(s)</span>
                    ) : null}
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
