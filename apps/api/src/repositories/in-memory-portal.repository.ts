import type {
  PortalMe,
  PortalNotification,
  PortalProject,
  PortalQuote,
  PortalRepository,
  PortalRequest,
  PortalScope,
  PortalSummary,
} from './portal.repository'

// Repositorio de demostración para el modo sin base de datos (solo desarrollo
// y DATABASE_URL vacío). Devuelve datos fijos para que el portal se pueda
// probar sin PostgreSQL; nada persiste entre reinicios.

const CLIENT = {
  id: 'demo-client-1',
  name: 'Cliente Demo S.A.C.',
  company: 'Cliente Demo S.A.C.',
}

const now = Date.now()
const daysAgo = (days: number) => new Date(now - days * 86_400_000).toISOString()

const seedRequests: PortalRequest[] = [
  {
    id: 'req-demo-1',
    code: 'SOL-00001',
    asunto: 'Impresora de red no responde',
    mensaje:
      'La impresora HP del segundo piso dejó de responder desde ayer. Ya reiniciamos el equipo y el problema continúa.',
    status: 'ATTENDED',
    channel: 'WEB',
    categoria: 'Soporte técnico',
    replies: [
      {
        subject: 'Re: Impresora de red no responde',
        message:
          'Hola, ya revisamos el equipo. Era un problema de la cola de impresión; quedó restablecida. Avísanos si vuelve a fallar.',
        delivered: true,
        at: daysAgo(4),
      },
    ],
    repliedAt: daysAgo(4),
    createdAt: daysAgo(6),
    updatedAt: daysAgo(4),
  },
  {
    id: 'req-demo-2',
    code: 'SOL-00002',
    asunto: 'Cotización de laptops para el equipo nuevo',
    mensaje:
      'Necesitamos cotizar 4 laptops para el área de ventas. Idealmente con garantía y entrega en Lima.',
    status: 'REVIEW',
    channel: 'WEB',
    categoria: 'Otro',
    replies: [],
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  {
    id: 'req-demo-3',
    code: 'SOL-00003',
    asunto: 'Mantenimiento preventivo de servidores',
    mensaje: 'Solicitamos programar el mantenimiento mensual de nuestros servidores.',
    status: 'NEW',
    channel: 'WEB',
    categoria: 'Mantenimiento',
    replies: [],
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
  },
]

const seedProjects: PortalProject[] = [
  {
    id: 'proj-demo-1',
    name: 'Portal de autogestión',
    type: 'WEBAPP',
    status: 'DEVELOPMENT',
    description:
      'Portal web para que los clientes gestionen sus solicitudes y servicios en línea.',
    scope: 'Desarrollo, despliegue y capacitación.',
    clientName: CLIENT.name,
    startDate: daysAgo(30),
    productionUrl: 'https://portal.cliente-demo.pe',
    createdAt: daysAgo(30),
    updatedAt: daysAgo(2),
  },
  {
    id: 'proj-demo-2',
    name: 'Sitio corporativo',
    type: 'WEBSITE',
    status: 'LIVE',
    description: 'Sitio web institucional con secciones de servicios y contacto.',
    scope: 'Diseño y desarrollo frontend.',
    clientName: CLIENT.name,
    startDate: daysAgo(90),
    endDate: daysAgo(60),
    productionUrl: 'https://cliente-demo.pe',
    launchedAt: daysAgo(60),
    createdAt: daysAgo(90),
    updatedAt: daysAgo(60),
  },
]

const seedQuotes = [
  {
    id: 'quote-demo-1',
    code: 'COT-00001',
    status: 'SENT',
    currency: 'PEN',
    clientName: 'Cliente Demo',
    clientCompany: CLIENT.company,
    notes: 'Incluye instalación y configuración inicial.',
    subtotal: 12400,
    discountTotal: 0,
    taxAmount: 2232,
    total: 14632,
    validUntil: new Date(now + 10 * 86_400_000).toISOString(),
    issuedAt: daysAgo(5),
    sentAt: daysAgo(5),
    items: [
      {
        id: 'qi-1',
        name: 'Laptop empresarial 14"',
        sku: 'LT-14-BIZ',
        description: 'Intel Core i5, 16 GB RAM, SSD 512 GB',
        quantity: 4,
        unitPrice: 3100,
        discountPercent: 0,
        subtotal: 12400,
      },
    ],
    createdAt: daysAgo(5),
    updatedAt: daysAgo(5),
  },
  {
    id: 'quote-demo-2',
    code: 'COT-00002',
    status: 'APPROVED',
    currency: 'PEN',
    clientName: 'Cliente Demo',
    clientCompany: CLIENT.company,
    notes: '',
    subtotal: 8500,
    discountTotal: 0,
    taxAmount: 1530,
    total: 10030,
    validUntil: daysAgo(20),
    issuedAt: daysAgo(35),
    sentAt: daysAgo(35),
    decidedAt: daysAgo(28),
    items: [
      {
        id: 'qi-2',
        name: 'Servicio de soporte mensual',
        sku: 'SRV-SOP-01',
        description: 'Plan de soporte gestionado, 20 horas/mes',
        quantity: 3,
        unitPrice: 2833.33,
        discountPercent: 0,
        subtotal: 8500,
      },
    ],
    createdAt: daysAgo(35),
    updatedAt: daysAgo(28),
  },
] as PortalQuote[]

const fixtureScope: PortalScope = {
  userId: 'demo-cliente',
  name: 'Cliente Demo',
  email: 'cliente.demo@fjsolutions.pe',
  phone: '+51 999 000 111',
  company: CLIENT.company,
  clientId: CLIENT.id,
  clientName: CLIENT.name,
  clientCompany: CLIENT.company,
}

export class InMemoryPortalRepository implements PortalRepository {
  private requests = [...seedRequests]
  private quoteList = [...seedQuotes]
  private projectList = [...seedProjects]
  private sequence = 4

  async resolveScope(): Promise<PortalScope | null> {
    return { ...fixtureScope }
  }

  async me(scope: PortalScope): Promise<PortalMe> {
    return {
      user: {
        id: scope.userId,
        name: scope.name,
        email: scope.email,
        company: scope.company,
        role: 'cliente',
      },
      client: {
        id: CLIENT.id,
        name: CLIENT.name,
        company: CLIENT.company,
      },
    }
  }

  async summary(scope: PortalScope): Promise<PortalSummary> {
    const me = await this.me(scope)
    const open = this.requests.filter((r) => r.status === 'NEW' || r.status === 'REVIEW').length
    const attended = this.requests.filter((r) => r.status === 'ATTENDED').length
    const discarded = this.requests.filter((r) => r.status === 'DISCARDED').length
    const activeProjects = this.projectList.filter((p) => p.status !== 'ARCHIVED').length
    const pendingQuotes = this.quoteList.filter((q) =>
      ['NEW', 'REVIEW', 'SENT'].includes(q.status)
    ).length
    const approvedQuotes = this.quoteList.filter((q) => q.status === 'APPROVED').length

    return {
      client: me.client,
      requests: {
        open,
        attended,
        discarded,
        total: this.requests.length,
      },
      projects: { active: activeProjects, total: this.projectList.length },
      quotes: { pending: pendingQuotes, approved: approvedQuotes, total: this.quoteList.length },
      recentRequests: [...this.requests]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
      recentQuotes: [...this.quoteList]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
    }
  }

  async listRequests() {
    return [...this.requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async findRequest(_scope: PortalScope, id: string) {
    return this.requests.find((request) => request.id === id) ?? null
  }

  async createRequest(
    scope: PortalScope,
    input: { asunto: string; mensaje: string; categoria?: string }
  ): Promise<PortalRequest> {
    const request: PortalRequest = {
      id: `req-demo-${this.sequence}`,
      code: `SOL-${String(this.sequence).padStart(5, '0')}`,
      asunto: input.asunto.trim(),
      mensaje: input.mensaje.trim(),
      status: 'NEW',
      channel: 'WEB',
      categoria: input.categoria ?? '',
      replies: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    this.sequence += 1
    this.requests.push(request)
    return request
  }

  async listProjects() {
    return [...this.projectList].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async listQuotes() {
    return [...this.quoteList].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async findQuote(_scope: PortalScope, id: string) {
    return this.quoteList.find((quote) => quote.id === id) ?? null
  }

  async listNotifications(): Promise<PortalNotification[]> {
    const notifications: PortalNotification[] = []

    for (const ticket of this.requests) {
      for (const reply of ticket.replies ?? []) {
        notifications.push({
          id: `reply-${ticket.id}-${reply.at}`,
          type: 'reply',
          title: `Respuesta en ${ticket.code}`,
          message: reply.subject || reply.message.slice(0, 120),
          at: reply.at,
          href: `/portal/solicitudes/${ticket.id}`,
        })
      }
    }

    for (const quote of this.quoteList) {
      if (quote.status !== 'APPROVED' && quote.status !== 'REJECTED') continue
      const at = quote.decidedAt ?? quote.updatedAt
      const approved = quote.status === 'APPROVED'
      notifications.push({
        id: `quote-${quote.id}`,
        type: 'quote',
        title: approved
          ? `Cotización ${quote.code} aprobada`
          : `Cotización ${quote.code} rechazada`,
        message: approved
          ? 'Tu cotización fue aprobada. Coordinaremos los siguientes pasos contigo.'
          : 'Tu cotización fue rechazada. Puedes solicitar una nueva propuesta.',
        at,
        href: `/portal/cotizaciones/${quote.id}`,
      })
    }

    const expiryLimit = Date.now() + 30 * 86_400_000
    for (const project of this.projectList) {
      if (!project.endDate || project.status === 'ARCHIVED') continue
      const end = new Date(project.endDate).getTime()
      if (end > expiryLimit) continue
      const daysLeft = Math.ceil((end - Date.now()) / 86_400_000)
      notifications.push({
        id: `expiry-${project.id}`,
        type: 'service_expiry',
        title: daysLeft < 0 ? `Servicio por vencer: ${project.name}` : `Servicio próximo a vencer: ${project.name}`,
        message:
          daysLeft < 0
            ? 'La fecha estimada de fin de este servicio ya pasó. Contacta a soporte para renovarlo o coordinar la continuidad.'
            : `Este servicio vence en ${daysLeft} día${daysLeft === 1 ? '' : 's'}. Renueva o coordina la continuidad con nuestro equipo.`,
        at: project.endDate,
        href: '/portal/servicios',
      })
    }

    return notifications.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 30)
  }
}

export const inMemoryPortalRepository = new InMemoryPortalRepository()
