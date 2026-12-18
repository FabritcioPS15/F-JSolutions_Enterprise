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
