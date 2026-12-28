'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  Copy,
  Eye,
  EyeOff,
  FileWarning,
  MessageSquarePlus,
  Network,
  Wifi,
} from 'lucide-react'
import {
  assetCategoryMeta,
  assetNoteKindLabel,
  assetStatusBadge,
  expiryBadge,
} from '@/components/portal/asset-meta'
import { PortalDetailSkeleton } from '@/components/portal/portal-skeleton'
import { PortalCard, PortalEmptyState, PortalPageHeader } from '@/components/portal/ui'
import {
  formatPortalDate,
  getPortalAsset,
  revealPortalWifiPassword,
} from '@/lib/portal/client'
import { DEMO_WIFI_PASSWORDS, getDemoAssetDetail } from '@/lib/portal/demo-assets'
import type { PortalAssetDetail } from '@/lib/portal/types'

export default function PortalInfrastructureDetailPage() {
  const params = useParams<{ id: string }>()
  const [asset, setAsset] = useState<PortalAssetDetail | null>(null)
  const [usingDemo, setUsingDemo] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [revealed, setRevealed] = useState<Record<string, string>>({})
  const [revealingId, setRevealingId] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  useEffect(() => {
    const demo = getDemoAssetDetail(params.id)
    getPortalAsset(params.id)
      .then((data) => {
        setAsset(data)
        setUsingDemo(false)
      })
      .catch((err: Error) => {
        if (demo) {
          setAsset(demo)
          setUsingDemo(true)
        } else {
          setError(err.message)
        }
      })
      .finally(() => setLoading(false))

    return () => {
      Object.values(timers.current).forEach(clearTimeout)
    }
  }, [params.id])

  const toggleReveal = async (wifiId: string) => {
    if (revealed[wifiId]) {
      setRevealed((prev) => {
        const next = { ...prev }
        delete next[wifiId]
        return next
      })
      clearTimeout(timers.current[wifiId])
      return
    }
    setRevealingId(wifiId)
    try {
      const password = usingDemo
        ? (DEMO_WIFI_PASSWORDS[wifiId] ?? 'ClaveDemo#2026')
        : (await revealPortalWifiPassword(wifiId)).password
      setRevealed((prev) => ({ ...prev, [wifiId]: password }))
      // Se oculta automáticamente a los 30s
      timers.current[wifiId] = setTimeout(() => {
        setRevealed((prev) => {
          const next = { ...prev }
          delete next[wifiId]
          return next
        })
      }, 30000)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'No se pudo revelar la clave.')
    } finally {
      setRevealingId(null)
    }
  }

  const copyPassword = async (wifiId: string, value: string) => {
    await navigator.clipboard.writeText(value)
    setCopiedId(wifiId)
    setTimeout(() => setCopiedId((curr) => (curr === wifiId ? null : curr)), 2000)
  }

  if (loading) return <PortalDetailSkeleton />

  if (error || !asset) {
    return (
      <PortalEmptyState
        title="No se pudo cargar el activo"
        description={error || 'El equipo o servicio no está disponible.'}
        action={
          <Link
            href="/portal/infraestructura"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-muted"
          >
            <ArrowLeft className="size-4" />
            Volver a infraestructura
          </Link>
        }
      />
    )
  }

  const meta = assetCategoryMeta(asset.category)
  const Icon = meta.icon
  const expiry = expiryBadge(asset.expiresAt)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/portal/infraestructura"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Volver a infraestructura
        </Link>
        <Link
          href={`/portal/solicitudes/nueva`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
        >
          <MessageSquarePlus className="size-3.5" />
          Solicitar cambio o soporte
        </Link>
      </div>

      <PortalPageHeader
        title={asset.name}
        description={`${meta.label}${asset.vendor ? ` · ${asset.vendor}` : ''}${asset.model ? ` ${asset.model}` : ''}`}
      />

      <PortalCard>
        <div className="flex flex-wrap items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="size-6" />
          </span>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {assetStatusBadge(asset.status)}
              {expiry}
              <span className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {asset.kind}
              </span>
            </div>
            {asset.summary ? (
              <p className="text-sm text-foreground/90 whitespace-pre-line">{asset.summary}</p>
            ) : null}
            <div className="grid gap-2 pt-2 text-xs text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="font-semibold text-foreground">Ubicación</p>
                <p>{asset.location || '—'}</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">IP / Referencia</p>
                <p className="font-mono">{asset.ipAddress || '—'}</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Serie</p>
                <p className="font-mono">{asset.serialNumber || '—'}</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Vigencia / Renovación</p>
                <p>
                  {formatPortalDate(asset.expiresAt ?? undefined)}
                  {asset.licenseCount != null ? ` (${asset.licenseCount} lic.)` : ''}
                </p>
              </div>
            </div>
          </div>
        </div>
      </PortalCard>

      {asset.wifiNetworks.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
            <Wifi className="size-5 text-primary" />
            Redes Wi-Fi
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {asset.wifiNetworks.map((wifi) => {
              const pwd = revealed[wifi.id]
              return (
                <PortalCard key={wifi.id} className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-foreground">{wifi.ssid}</p>
                      <p className="text-xs text-muted-foreground">
                        {[wifi.band, wifi.vlan, wifi.securityType].filter(Boolean).join(' · ') ||
                          'Sin detalles adicionales'}
                      </p>
                    </div>
                    {wifi.isGuest ? (
                      <span className="rounded-full border border-slate-500/20 bg-slate-500/10 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                        Invitados
                      </span>
                    ) : null}
                  </div>

                  {wifi.hasPassword ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2">
                      <code className="text-sm font-semibold tracking-wide text-foreground">
                        {pwd ?? '••••••••••••'}
                      </code>
                      <div className="flex items-center gap-1.5">
                        {pwd ? (
                          <button
                            type="button"
                            onClick={() => copyPassword(wifi.id, pwd)}
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition hover:bg-muted"
                          >
                            {copiedId === wifi.id ? (
                              <>
                                <Check className="size-3.5 text-emerald-500" /> Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="size-3.5" /> Copiar
                              </>
                            )}
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => toggleReveal(wifi.id)}
                          disabled={revealingId === wifi.id}
                          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition hover:bg-muted disabled:opacity-60"
                        >
                          {pwd ? (
                            <>
                              <EyeOff className="size-3.5" /> Ocultar
                            </>
                          ) : (
                            <>
                              <Eye className="size-3.5" /> Ver clave
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">Sin clave registrada.</p>
                  )}

                  {wifi.passwordUpdatedAt || wifi.notes ? (
                    <div className="text-[11px] text-muted-foreground space-y-0.5">
                      {wifi.passwordUpdatedAt ? (
                        <p>Última actualización de clave: {formatPortalDate(wifi.passwordUpdatedAt)}</p>
                      ) : null}
                      {wifi.notes ? <p>{wifi.notes}</p> : null}
                    </div>
                  ) : null}
                </PortalCard>
              )
            })}
          </div>
        </section>
      )}

      {asset.ports.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
            <Network className="size-5 text-primary" />
            Conexiones de puertos
          </h2>
          <PortalCard className="overflow-x-auto p-0">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Puerto</th>
                  <th className="px-4 py-3 font-semibold">Conectado a</th>
                  <th className="px-4 py-3 font-semibold">VLAN</th>
                  <th className="px-4 py-3 font-semibold">Velocidad</th>
                  <th className="px-4 py-3 font-semibold">PoE</th>
                  <th className="px-4 py-3 font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {asset.ports.map((port) => (
                  <tr key={port.id} className="hover:bg-muted/20">
                    <td className="px-4 py-2.5 font-mono font-semibold text-foreground">
                      {port.portLabel}
                    </td>
                    <td className="px-4 py-2.5 text-foreground">
                      {port.connectedTo}
                      {port.notes ? (
                        <p className="text-[11px] text-muted-foreground">{port.notes}</p>
                      ) : null}
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground">{port.vlan || '—'}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{port.speed || '—'}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{port.poe ? 'Sí' : 'No'}</td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          port.status === 'UP'
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : port.status === 'DOWN'
                              ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
                              : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {port.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </PortalCard>
        </section>
      )}

      {asset.notes.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
            <FileWarning className="size-5 text-primary" />
            Políticas, alertas y resúmenes
          </h2>
          <div className="space-y-3">
            {asset.notes.map((note) => (
              <PortalCard key={note.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {assetNoteKindLabel(note.kind)}
                    <p className="font-semibold text-foreground">{note.title}</p>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {formatPortalDate(note.createdAt)}
                  </span>
                </div>
                <p className="whitespace-pre-line text-sm text-muted-foreground">{note.content}</p>
              </PortalCard>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
