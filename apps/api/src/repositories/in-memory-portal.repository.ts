import { inMemoryAuthRepository } from './in-memory-auth.repository'
import { hashPassword } from '../utils/password'
import type { AuthUserRecord } from './auth.repository'
import type {
  PortalAdminClient,
  PortalAdminClientDetail,
  PortalAdminOverview,
  PortalAdminUser,
  PortalAdminUserInput,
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

const CLIENT_2 = {
  id: 'demo-client-2',
  name: 'Andina Retail S.A.C.',
  company: 'Andina Retail S.A.C.',
}

const CLIENT_3 = {
  id: 'demo-client-3',
  name: 'Consultora Nexus E.I.R.L.',
  company: 'Consultora Nexus E.I.R.L.',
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
    clientName: CLIENT.name,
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
    clientName: CLIENT.name,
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
    clientName: CLIENT.name,
    replies: [],
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
  },
  {
    id: 'req-demo-4',
    code: 'SOL-00004',
    asunto: 'Error en el catálogo de productos',
    mensaje:
      'Algunos productos del catálogo muestran el precio en cero. ¿Podrían revisarlo?',
    status: 'NEW',
    channel: 'WEB',
    categoria: 'Soporte técnico',
    clientName: CLIENT_2.name,
    replies: [],
    createdAt: daysAgo(2),
    updatedAt: daysAgo(2),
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
  {
    id: 'proj-demo-3',
    name: 'Tienda virtual Andina',
    type: 'ECOMMERCE',
    status: 'STAGING',
    description: 'Tienda en línea con pasarela de pagos y gestión de envíos.',
    scope: 'Desarrollo e integración con pasarela de pagos.',
    clientName: CLIENT_2.name,
    startDate: daysAgo(15),
    createdAt: daysAgo(15),
    updatedAt: daysAgo(1),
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
  {
    id: 'quote-demo-3',
    code: 'COT-00003',
    status: 'REVIEW',
    currency: 'PEN',
    clientName: 'Andina Retail',
    clientCompany: CLIENT_2.company,
    notes: 'Incluye capacitación al equipo de tienda.',
    subtotal: 6200,
    discountTotal: 0,
    taxAmount: 1116,
    total: 7316,
    validUntil: new Date(now + 15 * 86_400_000).toISOString(),
    issuedAt: daysAgo(3),
    items: [
      {
        id: 'qi-3',
        name: 'Implementación de tienda virtual',
        sku: 'SRV-TIENDA-01',
        description: 'Desarrollo, pasarela de pagos y puesta en producción',
        quantity: 1,
        unitPrice: 6200,
        discountPercent: 0,
        subtotal: 6200,
      },
    ],
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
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
  role: 'cliente',
}

// Fichas de clientes que ve la cuenta administrativa del portal demo.
const adminClientsFixture: Array<{
  id: string
  name: string
  company: string | null
  email: string | null
  phone: string | null
  city: string | null
  status: string
  portalUsers: number
  createdAt: string
}> = [
  {
    id: CLIENT.id,
    name: CLIENT.name,
    company: CLIENT.company,
    email: 'cliente.demo@fjsolutions.pe',
    phone: '+51 999 000 111',
    city: 'Lima',
    status: 'ACTIVE',
    portalUsers: 1,
    createdAt: daysAgo(120),
  },
  {
    id: CLIENT_2.id,
    name: CLIENT_2.name,
    company: CLIENT_2.company,
    email: 'contacto@andinaretail.pe',
    phone: '+51 987 654 321',
    city: 'Arequipa',
    status: 'ACTIVE',
    portalUsers: 0,
    createdAt: daysAgo(20),
  },
  {
    id: CLIENT_3.id,
    name: CLIENT_3.name,
    company: CLIENT_3.company,
    email: 'hola@nexusconsultores.pe',
    phone: null,
    city: 'Lima',
    status: 'ACTIVE',
    portalUsers: 0,
    createdAt: daysAgo(5),
  },
]

function sameClientName(a: string | null | undefined, b: string | null | undefined) {
  const left = a?.trim().toLowerCase()
  const right = b?.trim().toLowerCase()
  if (!left || !right) return false
  return left === right || left.includes(right) || right.includes(left)
}

function clientNames(client: { name: string | null; company: string | null }) {
  return [client.name, client.company]
}

export class InMemoryPortalRepository implements PortalRepository {
  private requests = [...seedRequests]
  private quoteList = [...seedQuotes]
  private projectList = [...seedProjects]
  private sequence = 4

  // Los items del fixture se asocian a un cliente por nombre/company; los
  // alcances sin ficha (cuentas admin) no ven datos de cliente en los
  // endpoints personales.
  private itemMatchesClient(
    names: (string | null | undefined)[],
    client: { name: string | null; company: string | null }
  ) {
    if (!client.name && !client.company) return false
    return names.some((name) =>
      clientNames(client).some((target) => sameClientName(name, target))
    )
  }

  private requestsFor(scope: PortalScope) {
    return this.requests.filter((request) =>
      this.itemMatchesClient(
        [request.clientName ?? CLIENT.name],
        { name: scope.clientName, company: scope.clientCompany }
      )
    )
  }

  private projectsFor(scope: PortalScope) {
    return this.projectList.filter((project) =>
      this.itemMatchesClient(
        [project.clientName],
        { name: scope.clientName, company: scope.clientCompany }
      )
    )
  }

  private quotesFor(scope: PortalScope) {
    return this.quoteList.filter((quote) =>
      this.itemMatchesClient(
        [quote.clientName, quote.clientCompany],
        { name: scope.clientName, company: scope.clientCompany }
      )
    )
  }

  async resolveScope(userId: string): Promise<PortalScope | null> {
    const user = await inMemoryAuthRepository.findById(userId)
    const role = user?.role.key ?? 'cliente'

    if (role === 'admin' || role === 'superadmin') {
      return {
        userId,
        name: user?.name ?? 'Administrador',
        email: user?.email ?? '',
        phone: user?.phone ?? null,
        company: user?.company ?? null,
        clientId: null,
        clientName: null,
        clientCompany: null,
        role,
      }
    }

    // Si la cuenta está vinculada a una ficha de cliente del fixture, el
    // portal le muestra los datos de ese cliente.
    const linked = user?.clientId
      ? adminClientsFixture.find((client) => client.id === user.clientId)
      : undefined
    if (linked) {
      return {
        userId,
        name: user?.name ?? linked.name,
        email: user?.email ?? '',
        phone: user?.phone ?? null,
        company: user?.company ?? linked.company,
        clientId: linked.id,
        clientName: linked.name,
        clientCompany: linked.company,
        role: 'cliente',
      }
    }

    return {
      ...fixtureScope,
      userId,
      name: user?.name ?? fixtureScope.name,
      email: user?.email ?? fixtureScope.email,
      role: 'cliente',
    }
  }

  async me(scope: PortalScope): Promise<PortalMe> {
    return {
      user: {
        id: scope.userId,
        name: scope.name,
        email: scope.email,
        company: scope.company,
        role: scope.role,
      },
      client: scope.clientId
        ? {
            id: scope.clientId,
            name: scope.clientName ?? scope.name,
            company: scope.clientCompany,
          }
        : null,
    }
  }

  async summary(scope: PortalScope): Promise<PortalSummary> {
    const me = await this.me(scope)
    const requests = this.requestsFor(scope)
    const projects = this.projectsFor(scope)
    const quotes = this.quotesFor(scope)
    const open = requests.filter((r) => r.status === 'NEW' || r.status === 'REVIEW').length
    const attended = requests.filter((r) => r.status === 'ATTENDED').length
    const discarded = requests.filter((r) => r.status === 'DISCARDED').length
    const activeProjects = projects.filter((p) => p.status !== 'ARCHIVED').length
    const pendingQuotes = quotes.filter((q) =>
      ['NEW', 'REVIEW', 'SENT'].includes(q.status)
    ).length
    const approvedQuotes = quotes.filter((q) => q.status === 'APPROVED').length

    return {
      client: me.client,
      requests: {
        open,
        attended,
        discarded,
        total: requests.length,
      },
      projects: { active: activeProjects, total: projects.length },
      quotes: { pending: pendingQuotes, approved: approvedQuotes, total: quotes.length },
      recentRequests: [...requests]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
      recentQuotes: [...quotes]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
    }
  }

  async listRequests(scope: PortalScope) {
    return this.requestsFor(scope).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async findRequest(scope: PortalScope, id: string) {
    return (
      this.requestsFor(scope).find((request) => request.id === id) ?? null
    )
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
      clientName: scope.clientName ?? undefined,
      replies: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    this.sequence += 1
    this.requests.push(request)
    return request
  }

  async listProjects(scope: PortalScope) {
    return this.projectsFor(scope).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async listQuotes(scope: PortalScope) {
    return this.quotesFor(scope).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async findQuote(scope: PortalScope, id: string) {
    return this.quotesFor(scope).find((quote) => quote.id === id) ?? null
  }

  async listNotifications(scope: PortalScope): Promise<PortalNotification[]> {
    const notifications: PortalNotification[] = []

    for (const ticket of this.requestsFor(scope)) {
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

    for (const quote of this.quotesFor(scope)) {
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
    for (const project of this.projectsFor(scope)) {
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

  // ─── Vista administrativa ──────────────────────────────────────────────────

  private toAdminClient(
    fixture: (typeof adminClientsFixture)[number]
  ): PortalAdminClient {
    const target = { name: fixture.name, company: fixture.company }
    return {
      id: fixture.id,
      name: fixture.name,
      company: fixture.company,
      email: fixture.email,
      phone: fixture.phone,
      city: fixture.city,
      status: fixture.status,
      portalUsers: fixture.portalUsers,
      counts: {
        requests: this.requests.filter((request) =>
          this.itemMatchesClient([request.clientName ?? CLIENT.name], target)
        ).length,
        quotes: this.quoteList.filter((quote) =>
          this.itemMatchesClient([quote.clientName, quote.clientCompany], target)
        ).length,
        projects: this.projectList.filter((project) =>
          this.itemMatchesClient([project.clientName], target)
        ).length,
      },
      createdAt: fixture.createdAt,
    }
  }

  async listAdminClients(): Promise<PortalAdminClient[]> {
    return adminClientsFixture.map((client) => this.toAdminClient(client))
  }

  async getAdminClient(clientId: string): Promise<PortalAdminClientDetail | null> {
    const fixture = adminClientsFixture.find((client) => client.id === clientId)
    if (!fixture) return null

    const scope: PortalScope = {
      userId: '',
      name: fixture.name,
      email: fixture.email ?? '',
      phone: fixture.phone,
      company: fixture.company,
      clientId: fixture.id,
      clientName: fixture.name,
      clientCompany: fixture.company,
      role: 'cliente',
    }

    const [requests, quotes, projects] = await Promise.all([
      this.listRequests(scope),
      this.listQuotes(scope),
      this.listProjects(scope),
    ])

    return {
      client: this.toAdminClient(fixture),
      requests,
      quotes,
      projects,
    }
  }

  async adminOverview(): Promise<PortalAdminOverview> {
    const users = await inMemoryAuthRepository.listUsers()
    const countBy = <T extends { status: string }>(items: T[], statuses: string[]) =>
      items.filter((item) => statuses.includes(item.status)).length

    return {
      clients: adminClientsFixture.length,
      users: users.length,
      requests: {
        total: this.requests.length,
        open: countBy(this.requests, ['NEW', 'REVIEW']),
        attended: countBy(this.requests, ['ATTENDED']),
        discarded: countBy(this.requests, ['DISCARDED']),
      },
      quotes: {
        total: this.quoteList.length,
        pending: countBy(this.quoteList, ['NEW', 'REVIEW', 'SENT']),
        approved: countBy(this.quoteList, ['APPROVED']),
      },
      projects: {
        total: this.projectList.length,
        active: this.projectList.filter((p) => p.status !== 'ARCHIVED').length,
      },
    }
  }

  private toAdminUser(user: AuthUserRecord): PortalAdminUser {
    const client = user.clientId
      ? adminClientsFixture.find((item) => item.id === user.clientId)
      : undefined
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role.key,
      roleName: user.role.name,
      status: user.status,
      company: user.company,
      phone: user.phone,
      clientId: user.clientId ?? null,
      clientName: client?.name ?? null,
      lastLoginAt: user.lastLoginAt?.toISOString() ?? null,
      createdAt: user.createdAt.toISOString(),
    }
  }

  async listAdminUsers(): Promise<PortalAdminUser[]> {
    const users = await inMemoryAuthRepository.listUsers()
    return users
      .map((user) => this.toAdminUser(user))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async createAdminUser(input: PortalAdminUserInput): Promise<PortalAdminUser> {
    const role = await inMemoryAuthRepository.findRoleByKey(input.roleKey)
    if (!role) throw new Error(`Rol no válido: ${input.roleKey}`)

    const client = input.clientId
      ? adminClientsFixture.find((item) => item.id === input.clientId)
      : undefined
    if (input.clientId && !client) {
      throw new Error('El cliente seleccionado no existe.')
    }

    const user = await inMemoryAuthRepository.createUser({
      name: input.name.trim(),
      email: input.email.trim(),
      passwordHash: await hashPassword(input.password),
      roleId: role.id,
      phone: input.phone?.trim() || null,
      company: input.company?.trim() || client?.company || null,
      clientId: input.clientId ?? null,
    })

    return this.toAdminUser(user)
  }

  async adminRequests(): Promise<PortalRequest[]> {
    return [...this.requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async adminQuotes(): Promise<PortalQuote[]> {
    return [...this.quoteList].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async adminProjects(): Promise<PortalProject[]> {
    return [...this.projectList].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }
}

export const inMemoryPortalRepository = new InMemoryPortalRepository()
