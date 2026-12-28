import type {
  AssetCategory,
  AssetNoteKind,
  PortalAdminClient,
  PortalAdminClientDetail,
  PortalAdminOverview,
  PortalAdminUser,
  PortalAsset,
  PortalAssetDetail,
  PortalAssetNote,
  PortalAssetPayload,
  PortalAssetPort,
  PortalMe,
  PortalNotification,
  PortalPortPayload,
  PortalProject,
  PortalQuote,
  PortalRequest,
  PortalSummary,
  PortalWifiNetwork,
  PortalWifiPayload,
} from './types'

// Cliente del portal: consume las rutas BFF /api/portal/* que a su vez
// reenvían a la API con el token de sesión en cookies httpOnly.

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api/portal${path}`, {
    ...init,
    headers: {
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers,
    },
    cache: 'no-store',
  })

  const body = (await response.json().catch(() => null)) as
    | { success?: boolean; data?: T; message?: string }
    | null

  if (response.status === 401) {
    // Navegación completa: redirect() de Next no funciona dentro de promesas.
    if (typeof window !== 'undefined') window.location.href = '/portal/login'
    throw new Error('Tu sesión expiró. Inicia sesión nuevamente.')
  }

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message ?? 'No se pudo completar la operación.')
  }

  return body?.data as T
}

export function getPortalMe() {
  return request<PortalMe>('/me')
}

export function getPortalSummary() {
  return request<PortalSummary>('/summary')
}

export function getPortalRequests() {
  return request<PortalRequest[]>('/requests')
}

export function getPortalRequest(id: string) {
  return request<PortalRequest>(`/requests/${encodeURIComponent(id)}`)
}

export function createPortalRequest(input: {
  asunto: string
  mensaje: string
  categoria?: string
}) {
  return request<PortalRequest>('/requests', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function getPortalProjects() {
  return request<PortalProject[]>('/projects')
}

export function getPortalQuotes() {
  return request<PortalQuote[]>('/quotes')
}

export function getPortalQuote(id: string) {
  return request<PortalQuote>(`/quotes/${encodeURIComponent(id)}`)
}

export function getPortalNotifications() {
  return request<PortalNotification[]>('/notifications')
}

// ─── Administración (roles admin/superadmin) ──────────────────────────────────

export function getPortalAdminClients() {
  return request<PortalAdminClient[]>('/admin/clients')
}

export function getPortalAdminClient(clientId: string) {
  return request<PortalAdminClientDetail>(
    `/admin/clients/${encodeURIComponent(clientId)}`
  )
}

export function getPortalAdminOverview() {
  return request<PortalAdminOverview>('/admin/overview')
}

export function getPortalAdminUsers() {
  return request<PortalAdminUser[]>('/admin/users')
}

export function createPortalAdminUser(input: {
  name: string
  email: string
  password: string
  roleKey: 'cliente' | 'admin' | 'superadmin'
  clientId?: string | null
  phone?: string | null
  company?: string | null
}) {
  return request<PortalAdminUser>('/admin/users', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function getPortalAdminRequests() {
  return request<PortalRequest[]>('/admin/requests')
}

export function getPortalAdminQuotes() {
  return request<PortalQuote[]>('/admin/quotes')
}

export function getPortalAdminProjects() {
  return request<PortalProject[]>('/admin/projects')
}

// ─── Activos e infraestructura (Fase 1) ───────────────────────────────────────

export function getPortalAssets(category?: AssetCategory) {
  const qs = category ? `?category=${encodeURIComponent(category)}` : ''
  return request<PortalAsset[]>(`/assets${qs}`)
}

export function getPortalAsset(id: string) {
  return request<PortalAssetDetail>(`/assets/${encodeURIComponent(id)}`)
}

export function revealPortalWifiPassword(wifiNetworkId: string) {
  return request<{ id: string; ssid: string; password: string }>(
    `/wifi-networks/${encodeURIComponent(wifiNetworkId)}/reveal`,
    { method: 'POST' }
  )
}

export function getPortalAdminClientAssets(clientId: string) {
  return request<PortalAsset[]>(`/admin/clients/${encodeURIComponent(clientId)}/assets`)
}

export function getPortalAdminAsset(id: string) {
  return request<PortalAssetDetail>(`/admin/assets/${encodeURIComponent(id)}`)
}

export function createPortalAdminAsset(clientId: string, payload: PortalAssetPayload) {
  return request<PortalAssetDetail>(`/admin/clients/${encodeURIComponent(clientId)}/assets`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updatePortalAdminAsset(id: string, payload: Partial<PortalAssetPayload>) {
  return request<PortalAssetDetail>(`/admin/assets/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function deletePortalAdminAsset(id: string) {
  return request<{ deleted: boolean }>(`/admin/assets/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

export function replacePortalAdminAssetPorts(assetId: string, ports: PortalPortPayload[]) {
  return request<PortalAssetPort[]>(`/admin/assets/${encodeURIComponent(assetId)}/ports`, {
    method: 'PUT',
    body: JSON.stringify({ ports }),
  })
}

export function createPortalAdminWifiNetwork(assetId: string, payload: PortalWifiPayload) {
  return request<PortalWifiNetwork>(
    `/admin/assets/${encodeURIComponent(assetId)}/wifi-networks`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  )
}

export function updatePortalAdminWifiNetwork(id: string, payload: Partial<PortalWifiPayload>) {
  return request<PortalWifiNetwork>(`/admin/wifi-networks/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function deletePortalAdminWifiNetwork(id: string) {
  return request<{ deleted: boolean }>(`/admin/wifi-networks/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

export function createPortalAdminAssetNote(
  assetId: string,
  payload: { kind: AssetNoteKind; title: string; content: string }
) {
  return request<PortalAssetNote>(`/admin/assets/${encodeURIComponent(assetId)}/notes`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function deletePortalAdminAssetNote(id: string) {
  return request<{ deleted: boolean }>(`/admin/asset-notes/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

// ─── Utilidades de presentación ───────────────────────────────────────────────

export function formatPortalDate(value?: string) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

export function formatPortalMoney(value: number, currency = 'PEN') {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value)
}

export const requestStatusLabels: Record<string, string> = {
  NEW: 'Nueva',
  REVIEW: 'En revisión',
  ATTENDED: 'Atendida',
  DISCARDED: 'Descartada',
}

export const requestStatusTones: Record<string, string> = {
  NEW: 'bg-slate-100 text-slate-800',
  REVIEW: 'bg-amber-100 text-amber-800',
  ATTENDED: 'bg-emerald-100 text-emerald-800',
  DISCARDED: 'bg-slate-200 text-slate-600',
}

export const projectStatusLabels: Record<string, string> = {
  PLANNING: 'Planificación',
  DEVELOPMENT: 'En desarrollo',
  STAGING: 'Staging',
  LIVE: 'En producción',
  PAUSED: 'Pausado',
  ARCHIVED: 'Archivado',
}

export const projectStatusTones: Record<string, string> = {
  PLANNING: 'bg-slate-200 text-slate-700',
  DEVELOPMENT: 'bg-slate-100 text-slate-800',
  STAGING: 'bg-violet-100 text-violet-800',
  LIVE: 'bg-emerald-100 text-emerald-800',
  PAUSED: 'bg-amber-100 text-amber-800',
  ARCHIVED: 'bg-slate-200 text-slate-600',
}

export const projectTypeLabels: Record<string, string> = {
  LANDING: 'Landing page',
  WEBSITE: 'Sitio web',
  WEBAPP: 'Aplicación web',
  ECOMMERCE: 'Tienda virtual',
  MAINTENANCE: 'Mantenimiento',
  SOFTWARE: 'Software',
}

export const quoteStatusLabels: Record<string, string> = {
  DRAFT: 'Borrador',
  NEW: 'Nueva',
  REVIEW: 'En revisión',
  SENT: 'Enviada',
  APPROVED: 'Aprobada',
  REJECTED: 'Rechazada',
  EXPIRED: 'Expirada',
}

export const quoteStatusTones: Record<string, string> = {
  DRAFT: 'bg-slate-200 text-slate-600',
  NEW: 'bg-slate-100 text-slate-800',
  REVIEW: 'bg-amber-100 text-amber-800',
  SENT: 'bg-slate-100 text-slate-800',
  APPROVED: 'bg-emerald-100 text-emerald-800',
  REJECTED: 'bg-red-100 text-red-700',
  EXPIRED: 'bg-slate-200 text-slate-600',
}

export const requestChannelLabels: Record<string, string> = {
  WEB: 'Portal web',
  EMAIL: 'Correo',
  WHATSAPP: 'WhatsApp',
  PHONE: 'Teléfono',
}
