'use client'

import { useEffect, useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Wifi,
  Network,
  FileWarning,
  Save,
} from 'lucide-react'
import {
  ASSET_CATEGORIES,
  assetCategoryMeta,
  assetNoteKindLabel,
  assetStatusBadge,
  expiryBadge,
} from '@/components/portal/asset-meta'
import { PortalCard, PortalEmptyState } from '@/components/portal/ui'
import {
  createPortalAdminAsset,
  createPortalAdminAssetNote,
  createPortalAdminWifiNetwork,
  deletePortalAdminAsset,
  deletePortalAdminAssetNote,
  deletePortalAdminWifiNetwork,
  formatPortalDate,
  getPortalAdminAsset,
  getPortalAdminClientAssets,
  replacePortalAdminAssetPorts,
} from '@/lib/portal/client'
import { DEMO_ASSETS, DEMO_ASSET_DETAILS } from '@/lib/portal/demo-assets'
import type {
  AssetCategory,
  AssetNoteKind,
  AssetStatus,
  PortalAsset,
  PortalAssetDetail,
  PortalPortPayload,
} from '@/lib/portal/types'

const inputCls =
  'w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition focus:border-primary'

const EMPTY_FORM = {
  category: 'NETWORK' as AssetCategory,
  kind: 'switch',
  name: '',
  vendor: '',
  model: '',
  serialNumber: '',
  location: '',
  ipAddress: '',
  status: 'OPERATIONAL' as AssetStatus,
  licenseCount: '',
  expiresAt: '',
  summary: '',
  visibleToClient: true,
}

export function ClientAssetsManager({ clientId }: { clientId: string }) {
  const [assets, setAssets] = useState<PortalAsset[]>([])
  const [usingDemo, setUsingDemo] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [detail, setDetail] = useState<PortalAssetDetail | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  // Sub-forms
  const [wifiForm, setWifiForm] = useState({
    ssid: '',
    band: '2.4 / 5 GHz',
    vlan: '',
    securityType: 'WPA2-Personal',
    password: '',
    isGuest: false,
    notes: '',
  })
  const [noteForm, setNoteForm] = useState({
    kind: 'POLICY' as AssetNoteKind,
    title: '',
    content: '',
  })
  const [portRows, setPortRows] = useState<PortalPortPayload[]>([])

  const loadList = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getPortalAdminClientAssets(clientId)
      setAssets(data)
      setUsingDemo(false)
    } catch {
      setAssets(DEMO_ASSETS)
      setUsingDemo(true)
    } finally {
      setLoading(false)
    }
  }

  const loadDetail = async (id: string) => {
    setDetailLoading(true)
    try {
      const data = await getPortalAdminAsset(id)
      setDetail(data)
      setPortRows(
        data.ports.map((p) => ({
          portLabel: p.portLabel,
          connectedTo: p.connectedTo,
          vlan: p.vlan ?? '',
          speed: p.speed ?? '',
          poe: p.poe,
          status: (p.status === 'DOWN' || p.status === 'RESERVED' ? p.status : 'UP') as
            | 'UP'
            | 'DOWN'
            | 'RESERVED',
          notes: p.notes ?? '',
        }))
      )
    } catch {
      const demo = DEMO_ASSET_DETAILS.find((item) => item.id === id) ?? null
      setDetail(demo)
      setPortRows(
        (demo?.ports ?? []).map((p) => ({
          portLabel: p.portLabel,
          connectedTo: p.connectedTo,
          vlan: p.vlan ?? '',
          speed: p.speed ?? '',
          poe: p.poe,
          status: (p.status === 'DOWN' || p.status === 'RESERVED' ? p.status : 'UP') as
            | 'UP'
            | 'DOWN'
            | 'RESERVED',
          notes: p.notes ?? '',
        }))
      )
    } finally {
      setDetailLoading(false)
    }
  }

  useEffect(() => {
    loadList()
  }, [clientId])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.kind.trim()) return
    setSaving(true)
    try {
      const created = await createPortalAdminAsset(clientId, {
        category: form.category,
        kind: form.kind.trim(),
        name: form.name.trim(),
        vendor: form.vendor.trim() || null,
        model: form.model.trim() || null,
        serialNumber: form.serialNumber.trim() || null,
        location: form.location.trim() || null,
        ipAddress: form.ipAddress.trim() || null,
        status: form.status,
        licenseCount: form.licenseCount ? Number(form.licenseCount) : null,
        expiresAt: form.expiresAt || null,
        summary: form.summary.trim() || null,
        visibleToClient: form.visibleToClient,
      })
      setForm(EMPTY_FORM)
      setShowCreate(false)
      await loadList()
      setExpandedId(created.id)
      await loadDetail(created.id)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'No se pudo crear el activo.')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteAsset = async (id: string) => {
    if (!confirm('¿Eliminar este activo y toda su documentación asociada?')) return
    try {
      await deletePortalAdminAsset(id)
      if (expandedId === id) {
        setExpandedId(null)
        setDetail(null)
      }
      await loadList()
    } catch (err) {
      alert(err instanceof Error ? err.message : 'No se pudo eliminar.')
    }
  }

  const toggleExpand = async (id: string) => {
    if (expandedId === id) {
      setExpandedId(null)
      setDetail(null)
      return
    }
    setExpandedId(id)
    await loadDetail(id)
  }

  const handleAddWifi = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!detail || !wifiForm.ssid.trim()) return
    try {
      await createPortalAdminWifiNetwork(detail.id, {
        ssid: wifiForm.ssid.trim(),
        band: wifiForm.band.trim() || null,
        vlan: wifiForm.vlan.trim() || null,
        securityType: wifiForm.securityType.trim() || null,
        password: wifiForm.password || null,
        isGuest: wifiForm.isGuest,
        notes: wifiForm.notes.trim() || null,
      })
      setWifiForm({
        ssid: '',
        band: '2.4 / 5 GHz',
        vlan: '',
        securityType: 'WPA2-Personal',
        password: '',
        isGuest: false,
        notes: '',
      })
      await loadDetail(detail.id)
      await loadList()
    } catch (err) {
      alert(err instanceof Error ? err.message : 'No se pudo agregar la red Wi-Fi.')
    }
  }

  const handleDeleteWifi = async (wifiId: string) => {
    if (!detail) return
    if (!confirm('¿Eliminar esta red Wi-Fi?')) return
    await deletePortalAdminWifiNetwork(wifiId)
    await loadDetail(detail.id)
    await loadList()
  }

  const handleSavePorts = async () => {
    if (!detail) return
    const valid = portRows
      .filter((r) => r.portLabel.trim() && r.connectedTo.trim())
      .map((r) => ({
        portLabel: r.portLabel.trim(),
        connectedTo: r.connectedTo.trim(),
        vlan: r.vlan?.trim() || null,
        speed: r.speed?.trim() || null,
        poe: Boolean(r.poe),
        status: r.status ?? 'UP',
        notes: r.notes?.trim() || null,
      }))
    try {
      await replacePortalAdminAssetPorts(detail.id, valid)
      await loadDetail(detail.id)
      await loadList()
      alert('Puertos guardados.')
    } catch (err) {
      alert(err instanceof Error ? err.message : 'No se pudieron guardar los puertos.')
    }
  }

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!detail || !noteForm.title.trim() || !noteForm.content.trim()) return
    try {
      await createPortalAdminAssetNote(detail.id, {
        kind: noteForm.kind,
        title: noteForm.title.trim(),
        content: noteForm.content.trim(),
      })
      setNoteForm({ kind: 'POLICY', title: '', content: '' })
      await loadDetail(detail.id)
      await loadList()
    } catch (err) {
      alert(err instanceof Error ? err.message : 'No se pudo agregar la nota.')
    }
  }

  const handleDeleteNote = async (noteId: string) => {
    if (!detail) return
    await deletePortalAdminAssetNote(noteId)
    await loadDetail(detail.id)
    await loadList()
  }

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-foreground">
            Infraestructura y activos ({assets.length})
          </h2>
          <p className="text-xs text-muted-foreground">
            Equipos, redes Wi-Fi (claves cifradas), conexiones de switches y vigencias visibles para el cliente.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
        >
          <Plus className="size-3.5" />
          Nuevo activo
        </button>
      </div>

      {usingDemo && (
        <div className="rounded-xl border border-slate-500/20 bg-slate-500/5 px-3 py-2 text-xs text-slate-800 dark:text-slate-200">
          <strong>Vista previa local:</strong> mostrando activos de ejemplo porque la API/BD de
          infraestructura aún no está migrada.
        </div>
      )}

      {showCreate && (
        <PortalCard>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Categoría</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as AssetCategory })}
                  className={inputCls}
                >
                  {ASSET_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Tipo (ej. switch, wifi_ap, firewall, antivirus)
                </label>
                <input
                  required
                  value={form.kind}
                  onChange={(e) => setForm({ ...form, kind: e.target.value })}
                  className={inputCls}
                  placeholder="switch"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Nombre</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputCls}
                  placeholder="Switch Core Piso 2"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Marca</label>
                <input
                  value={form.vendor}
                  onChange={(e) => setForm({ ...form, vendor: e.target.value })}
                  className={inputCls}
                  placeholder="Fortinet / Ubiquiti / ESET"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Modelo</label>
                <input
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Estado</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as AssetStatus })}
                  className={inputCls}
                >
                  <option value="OPERATIONAL">Operativo</option>
                  <option value="WARNING">Atención</option>
                  <option value="CRITICAL">Crítico</option>
                  <option value="MAINTENANCE">Mantenimiento</option>
                  <option value="RETIRED">Retirado</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Ubicación</label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">IP / Referencia</label>
                <input
                  value={form.ipAddress}
                  onChange={(e) => setForm({ ...form, ipAddress: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">N.º serie</label>
                <input
                  value={form.serialNumber}
                  onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Licencias (opcional)
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.licenseCount}
                  onChange={(e) => setForm({ ...form, licenseCount: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Vigencia / Vencimiento
                </label>
                <input
                  type="date"
                  value={form.expiresAt}
                  onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 text-xs font-medium text-foreground">
                  <input
                    type="checkbox"
                    checked={form.visibleToClient}
                    onChange={(e) => setForm({ ...form, visibleToClient: e.target.checked })}
                  />
                  Visible para el cliente
                </label>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-foreground">Resumen visible</label>
              <textarea
                rows={2}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className={inputCls}
                placeholder="Descripción clara para el cliente (no pongas contraseñas aquí)."
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
              >
                {saving ? 'Guardando...' : 'Guardar activo'}
              </button>
            </div>
          </form>
        </PortalCard>
      )}

      {loading ? (
        <div className="h-24 animate-pulse rounded-2xl border border-border bg-card/60" />
      ) : error ? (
        <PortalEmptyState title="Error cargando activos" description={error} />
      ) : assets.length === 0 ? (
        <PortalEmptyState
          title="Sin activos registrados"
          description="Agrega el primer servidor, switch, red Wi-Fi, antivirus o firewall de este cliente."
        />
      ) : (
        <ul className="space-y-3">
          {assets.map((asset) => {
            const meta = assetCategoryMeta(asset.category)
            const Icon = meta.icon
            const expanded = expandedId === asset.id
            return (
              <li key={asset.id} className="rounded-2xl border border-border bg-card shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(asset.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground">
                        {asset.name}
                        {!asset.visibleToClient ? (
                          <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                            Oculto
                          </span>
                        ) : null}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {meta.short} · {asset.kind}
                        {asset.expiresAt ? ` · Vence ${formatPortalDate(asset.expiresAt)}` : ''}
                      </p>
                    </div>
                  </button>
                  <div className="flex items-center gap-2">
                    {assetStatusBadge(asset.status)}
                    {expiryBadge(asset.expiresAt)}
                    <button
                      type="button"
                      onClick={() => toggleExpand(asset.id)}
                      className="rounded-lg border border-border p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                      title="Gestionar detalles"
                    >
                      {expanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAsset(asset.id)}
                      className="rounded-lg border border-border p-1.5 text-muted-foreground hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-600"
                      title="Eliminar activo"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="space-y-6 border-t border-border/70 bg-muted/20 p-4">
                    {detailLoading || !detail ? (
                      <p className="text-xs text-muted-foreground">Cargando detalles...</p>
                    ) : (
                      <>
                        {/* Redes Wi-Fi */}
                        <div className="space-y-3">
                          <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                            <Wifi className="size-4 text-primary" /> Redes Wi-Fi ({detail.wifiNetworks.length})
                          </h3>
                          {detail.wifiNetworks.map((wifi) => (
                            <div
                              key={wifi.id}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs"
                            >
                              <div>
                                <p className="font-semibold text-foreground">
                                  {wifi.ssid}{' '}
                                  {wifi.isGuest ? (
                                    <span className="text-slate-600 dark:text-slate-400">(Invitados)</span>
                                  ) : null}
                                </p>
                                <p className="text-muted-foreground">
                                  {[wifi.band, wifi.vlan, wifi.securityType].filter(Boolean).join(' · ')}
                                  {wifi.hasPassword ? ' · Clave cifrada guardada' : ' · Sin clave'}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteWifi(wifi.id)}
                                className="rounded-lg p-1 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            </div>
                          ))}
                          <form onSubmit={handleAddWifi} className="grid gap-2 sm:grid-cols-3">
                            <input
                              required
                              placeholder="SSID (ej. Empresa_Oficina)"
                              value={wifiForm.ssid}
                              onChange={(e) => setWifiForm({ ...wifiForm, ssid: e.target.value })}
                              className={inputCls}
                            />
                            <input
                              type="password"
                              placeholder="Clave Wi-Fi (se cifra con AES-256)"
                              value={wifiForm.password}
                              onChange={(e) => setWifiForm({ ...wifiForm, password: e.target.value })}
                              className={inputCls}
                            />
                            <input
                              placeholder="VLAN (ej. VLAN 10)"
                              value={wifiForm.vlan}
                              onChange={(e) => setWifiForm({ ...wifiForm, vlan: e.target.value })}
                              className={inputCls}
                            />
                            <input
                              placeholder="Banda (2.4 / 5 GHz)"
                              value={wifiForm.band}
                              onChange={(e) => setWifiForm({ ...wifiForm, band: e.target.value })}
                              className={inputCls}
                            />
                            <label className="flex items-center gap-2 px-2 text-xs text-foreground">
                              <input
                                type="checkbox"
                                checked={wifiForm.isGuest}
                                onChange={(e) => setWifiForm({ ...wifiForm, isGuest: e.target.checked })}
                              />
                              Red de invitados
                            </label>
                            <button
                              type="submit"
                              className="inline-flex items-center justify-center gap-1 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                            >
                              <Plus className="size-3.5" /> Agregar Wi-Fi
                            </button>
                          </form>
                        </div>

                        {/* Puertos */}
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                              <Network className="size-4 text-primary" /> Conexiones de puertos ({portRows.length})
                            </h3>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setPortRows((prev) => [
                                    ...prev,
                                    {
                                      portLabel: `Port ${String(prev.length + 1).padStart(2, '0')}`,
                                      connectedTo: '',
                                      vlan: '',
                                      speed: '1 Gbps',
                                      poe: false,
                                      status: 'UP',
                                    },
                                  ])
                                }
                                className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium hover:bg-muted"
                              >
                                <Plus className="size-3.5" /> Fila
                              </button>
                              <button
                                type="button"
                                onClick={handleSavePorts}
                                className="inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground hover:opacity-90"
                              >
                                <Save className="size-3.5" /> Guardar puertos
                              </button>
                            </div>
                          </div>
                          {portRows.map((row, idx) => (
                            <div key={idx} className="grid gap-2 sm:grid-cols-6">
                              <input
                                placeholder="Puerto"
                                value={row.portLabel}
                                onChange={(e) =>
                                  setPortRows((prev) =>
                                    prev.map((r, i) => (i === idx ? { ...r, portLabel: e.target.value } : r))
                                  )
                                }
                                className={inputCls}
                              />
                              <input
                                placeholder="Conectado a"
                                value={row.connectedTo}
                                onChange={(e) =>
                                  setPortRows((prev) =>
                                    prev.map((r, i) => (i === idx ? { ...r, connectedTo: e.target.value } : r))
                                  )
                                }
                                className={`${inputCls} sm:col-span-2`}
                              />
                              <input
                                placeholder="VLAN"
                                value={row.vlan ?? ''}
                                onChange={(e) =>
                                  setPortRows((prev) =>
                                    prev.map((r, i) => (i === idx ? { ...r, vlan: e.target.value } : r))
                                  )
                                }
                                className={inputCls}
                              />
                              <select
                                value={row.status ?? 'UP'}
                                onChange={(e) =>
                                  setPortRows((prev) =>
                                    prev.map((r, i) =>
                                      i === idx
                                        ? { ...r, status: e.target.value as 'UP' | 'DOWN' | 'RESERVED' }
                                        : r
                                    )
                                  )
                                }
                                className={inputCls}
                              >
                                <option value="UP">UP</option>
                                <option value="DOWN">DOWN</option>
                                <option value="RESERVED">RESERVED</option>
                              </select>
                              <div className="flex items-center justify-between gap-2 px-1">
                                <label className="flex items-center gap-1 text-xs">
                                  <input
                                    type="checkbox"
                                    checked={Boolean(row.poe)}
                                    onChange={(e) =>
                                      setPortRows((prev) =>
                                        prev.map((r, i) => (i === idx ? { ...r, poe: e.target.checked } : r))
                                      )
                                    }
                                  />
                                  PoE
                                </label>
                                <button
                                  type="button"
                                  onClick={() => setPortRows((prev) => prev.filter((_, i) => i !== idx))}
                                  className="rounded-lg p-1 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                                >
                                  <Trash2 className="size-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Políticas, alertas y notas */}
                        <div className="space-y-3">
                          <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                            <FileWarning className="size-4 text-primary" /> Políticas, alertas y resúmenes ({detail.notes.length})
                          </h3>
                          {detail.notes.map((note) => (
                            <div
                              key={note.id}
                              className="flex items-start justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  {assetNoteKindLabel(note.kind)}
                                  <span className="font-semibold text-foreground">{note.title}</span>
                                </div>
                                <p className="whitespace-pre-line text-muted-foreground">{note.content}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteNote(note.id)}
                                className="rounded-lg p-1 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            </div>
                          ))}
                          <form onSubmit={handleAddNote} className="space-y-2">
                            <div className="grid gap-2 sm:grid-cols-3">
                              <select
                                value={noteForm.kind}
                                onChange={(e) =>
                                  setNoteForm({ ...noteForm, kind: e.target.value as AssetNoteKind })
                                }
                                className={inputCls}
                              >
                                <option value="POLICY">Política (firewall/seguridad)</option>
                                <option value="BLOCKED_SUMMARY">Resumen de bloqueos</option>
                                <option value="ALERT">Alerta</option>
                                <option value="INFO">Nota informativa</option>
                              </select>
                              <input
                                required
                                placeholder="Título (ej. Bloqueos de la semana)"
                                value={noteForm.title}
                                onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                                className={`${inputCls} sm:col-span-2`}
                              />
                            </div>
                            <textarea
                              required
                              rows={2}
                              placeholder="Detalle visible para el cliente..."
                              value={noteForm.content}
                              onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })}
                              className={inputCls}
                            />
                            <div className="flex justify-end">
                              <button
                                type="submit"
                                className="inline-flex items-center gap-1 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                              >
                                <Plus className="size-3.5" /> Agregar nota
                              </button>
                            </div>
                          </form>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
