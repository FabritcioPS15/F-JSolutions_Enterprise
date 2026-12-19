// Tipos del portal de clientes: reflejan las respuestas de /api/v1/portal.

export type PortalMe = {
  user: {
    id: string
    name: string
    email: string
    company: string | null
    role: string
  }
  client: {
    id: string
    name: string
    company: string | null
  } | null
}

export type PortalReply = {
  subject: string
  message: string
  delivered: boolean
  at: string
}

export type PortalRequest = {
  id: string
  code: string
  asunto: string
  mensaje: string
  status: string
  channel: string
  categoria: string
  quoteCode?: string
  clientName?: string
  replies: PortalReply[]
  repliedAt?: string
  createdAt: string
  updatedAt: string
}

export type PortalProject = {
  id: string
  name: string
  type: string
  status: string
  description: string
  scope: string
  clientName: string
  startDate?: string
  endDate?: string
  productionUrl?: string
  stagingUrl?: string
  domain?: string
  launchedAt?: string
  createdAt: string
  updatedAt: string
}

export type PortalQuoteItem = {
  id: string
  name: string
  sku: string
  description: string
  quantity: number
  unitPrice: number
  discountPercent: number
  subtotal: number
}

export type PortalQuote = {
  id: string
  code: string
  status: string
  currency: string
  clientName: string
  clientCompany: string
  notes: string
  subtotal: number
  discountTotal: number
  taxAmount: number
  total: number
  validUntil?: string
  issuedAt?: string
  sentAt?: string
  decidedAt?: string
  items: PortalQuoteItem[]
  createdAt: string
  updatedAt: string
}

export type PortalNotification = {
  id: string
  type: 'reply' | 'quote' | 'service_expiry'
  title: string
  message: string
  at: string
  href: string
}

export type PortalSummary = {
  client: PortalMe['client']
  requests: {
    open: number
    attended: number
    discarded: number
    total: number
  }
  projects: {
    active: number
    total: number
  }
  quotes: {
    pending: number
    approved: number
    total: number
  }
  recentRequests: PortalRequest[]
  recentQuotes: PortalQuote[]
}

// ─── Vista administrativa ─────────────────────────────────────────────────────

export type PortalAdminClient = {
  id: string
  name: string
  company: string | null
  email: string | null
  phone: string | null
  city: string | null
  status: string
  portalUsers: number
  counts: {
    requests: number
    quotes: number
    projects: number
  }
  createdAt: string
}

export type PortalAdminClientDetail = {
  client: PortalAdminClient
  requests: PortalRequest[]
  quotes: PortalQuote[]
  projects: PortalProject[]
}

export type PortalAdminUser = {
  id: string
  name: string
  email: string
  role: string
  roleName: string
  status: string
  company: string | null
  phone: string | null
  clientId: string | null
  clientName: string | null
  lastLoginAt: string | null
  createdAt: string
}

export type PortalAdminOverview = {
  clients: number
  users: number
  requests: { total: number; open: number; attended: number; discarded: number }
  quotes: { total: number; pending: number; approved: number }
  projects: { total: number; active: number }
}

// ─── Activos e infraestructura (Fase 1) ───────────────────────────────────────

export type AssetCategory = 'SERVER' | 'NETWORK' | 'SECURITY' | 'CLOUD' | 'CABLING'
export type AssetStatus = 'OPERATIONAL' | 'WARNING' | 'CRITICAL' | 'MAINTENANCE' | 'RETIRED'
export type AssetNoteKind = 'INFO' | 'POLICY' | 'ALERT' | 'BLOCKED_SUMMARY'

export type PortalAssetPort = {
  id: string
  portLabel: string
  connectedTo: string
  vlan: string | null
  speed: string | null
  poe: boolean
  status: string
  notes: string | null
}

export type PortalWifiNetwork = {
  id: string
  assetId: string
  ssid: string
  band: string | null
  vlan: string | null
  securityType: string | null
  hasPassword: boolean
  passwordUpdatedAt: string | null
  isGuest: boolean
  notes: string | null
  createdAt: string
  updatedAt: string
}

export type PortalAssetNote = {
  id: string
  assetId: string
  kind: AssetNoteKind | string
  title: string
  content: string
  createdAt: string
}

export type PortalAsset = {
  id: string
  clientId: string
  category: AssetCategory
  kind: string
  name: string
  vendor: string | null
  model: string | null
  serialNumber: string | null
  location: string | null
  ipAddress: string | null
  status: AssetStatus
  licenseCount: number | null
  expiresAt: string | null
  summary: string | null
  metadata: Record<string, unknown> | null
  visibleToClient: boolean
  counts: {
    ports: number
    wifiNetworks: number
    notes: number
  }
  createdAt: string
  updatedAt: string
}

export type PortalAssetDetail = PortalAsset & {
  ports: PortalAssetPort[]
  wifiNetworks: PortalWifiNetwork[]
  notes: PortalAssetNote[]
}

export type PortalAssetPayload = {
  category: AssetCategory
  kind: string
  name: string
  vendor?: string | null
  model?: string | null
  serialNumber?: string | null
  location?: string | null
  ipAddress?: string | null
  status?: AssetStatus
  licenseCount?: number | null
  expiresAt?: string | null
  summary?: string | null
  visibleToClient?: boolean
}

export type PortalPortPayload = {
  portLabel: string
  connectedTo: string
  vlan?: string | null
  speed?: string | null
  poe?: boolean
  status?: 'UP' | 'DOWN' | 'RESERVED'
  notes?: string | null
}

export type PortalWifiPayload = {
  ssid: string
  band?: string | null
  vlan?: string | null
  securityType?: string | null
  password?: string | null
  isGuest?: boolean
  notes?: string | null
}
