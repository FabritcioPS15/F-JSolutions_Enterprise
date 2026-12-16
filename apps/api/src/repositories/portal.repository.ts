import {
  Prisma,
  ProjectStatus as PrismaProjectStatus,
  QuoteStatus as PrismaQuoteStatus,
  RequestStatus as PrismaRequestStatus,
} from '@prisma/client'
import { prisma } from '../config/database'
import { prismaHelpdeskRepository } from './prisma-helpdesk.repository'

// ─── Tipos del portal ─────────────────────────────────────────────────────────

export type PortalScope = {
  userId: string
  name: string
  email: string
  phone: string | null
  company: string | null
  clientId: string | null
  clientName: string | null
  clientCompany: string | null
}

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

// ─── Repositorio ──────────────────────────────────────────────────────────────

export interface PortalRepository {
  resolveScope(userId: string): Promise<PortalScope | null>
  me(scope: PortalScope): Promise<PortalMe>
  summary(scope: PortalScope): Promise<PortalSummary>
  listRequests(scope: PortalScope): Promise<PortalRequest[]>
  findRequest(scope: PortalScope, id: string): Promise<PortalRequest | null>
  createRequest(
    scope: PortalScope,
    input: { asunto: string; mensaje: string; categoria?: string }
  ): Promise<PortalRequest>
  listProjects(scope: PortalScope): Promise<PortalProject[]>
  listQuotes(scope: PortalScope): Promise<PortalQuote[]>
  findQuote(scope: PortalScope, id: string): Promise<PortalQuote | null>
  listNotifications(scope: PortalScope): Promise<PortalNotification[]>
}

// ─── Helpers de mapeo ─────────────────────────────────────────────────────────

const requestInclude = {
  quote: { select: { code: true, clientId: true } },
  activities: {
    where: { type: 'REPLY' },
    orderBy: { createdAt: 'asc' as const },
  },
} satisfies Prisma.ServiceRequestInclude

type PrismaRequestRecord = Prisma.ServiceRequestGetPayload<{ include: typeof requestInclude }>

function parseReplyNote(note: string, at: Date): PortalReply | null {
  try {
    const parsed = JSON.parse(note) as Record<string, unknown>
    return {
      subject: String(parsed.subject ?? ''),
      message: String(parsed.message ?? ''),
      delivered: Boolean(parsed.delivered),
      at: at.toISOString(),
    }
  } catch {
    return null
  }
}

function toPortalRequest(ticket: PrismaRequestRecord): PortalRequest {
  const replies = ticket.activities
    .map((activity) => parseReplyNote(activity.note, activity.createdAt))
    .filter((reply): reply is PortalReply => reply !== null)

  return {
    id: ticket.id,
    code: ticket.code,
    asunto: ticket.topic,
    mensaje: ticket.message,
    status: ticket.status,
    channel: ticket.channel,
    categoria: ticket.category ?? '',
    quoteCode: ticket.quote?.code,
    replies,
    repliedAt: ticket.repliedAt?.toISOString(),
    createdAt: ticket.createdAt.toISOString(),
    updatedAt: ticket.updatedAt.toISOString(),
  }
}

const projectSelect = {
  id: true,
  name: true,
  type: true,
  status: true,
  description: true,
  scope: true,
  clientName: true,
  startDate: true,
  endDate: true,
  productionUrl: true,
  stagingUrl: true,
  domain: true,
  launchedAt: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.ProjectSelect

type PrismaProjectRecord = Prisma.ProjectGetPayload<{ select: typeof projectSelect }>

function toPortalProject(project: PrismaProjectRecord): PortalProject {
  return {
    id: project.id,
    name: project.name,
    type: project.type,
    status: project.status,
    description: project.description ?? '',
    scope: project.scope ?? '',
    clientName: project.clientName ?? '',
    startDate: project.startDate?.toISOString(),
    endDate: project.endDate?.toISOString(),
    productionUrl: project.productionUrl ?? undefined,
    stagingUrl: project.stagingUrl ?? undefined,
    domain: project.domain ?? undefined,
    launchedAt: project.launchedAt?.toISOString(),
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  }
}

const quoteInclude = {
  items: {
    orderBy: { position: 'asc' as const },
    select: {
      id: true,
      name: true,
      sku: true,
      description: true,
      quantity: true,
      unitPrice: true,
      discountPercent: true,
      subtotal: true,
    },
  },
} satisfies Prisma.QuoteInclude

type PrismaQuoteRecord = Prisma.QuoteGetPayload<{ include: typeof quoteInclude }>

function toNumber(value: Prisma.Decimal | number | string) {
  return typeof value === 'number' ? value : Number(value)
}

function toPortalQuote(quote: PrismaQuoteRecord): PortalQuote {
  return {
    id: quote.id,
    code: quote.code,
    status: quote.status,
    currency: quote.currency,
    clientName: quote.clientName,
    clientCompany: quote.clientCompany ?? '',
    notes: quote.notes ?? '',
    subtotal: toNumber(quote.subtotal),
    discountTotal: toNumber(quote.discountTotal),
    taxAmount: toNumber(quote.taxAmount),
    total: toNumber(quote.total),
    validUntil: quote.validUntil?.toISOString(),
    issuedAt: quote.issuedAt?.toISOString(),
    sentAt: quote.sentAt?.toISOString(),
    decidedAt: quote.decidedAt?.toISOString(),
    items: quote.items.map((item) => ({
      id: item.id,
      name: item.name,
      sku: item.sku ?? '',
      description: item.description ?? '',
      quantity: item.quantity,
      unitPrice: toNumber(item.unitPrice),
      discountPercent: toNumber(item.discountPercent),
      subtotal: toNumber(item.subtotal),
    })),
    createdAt: quote.createdAt.toISOString(),
    updatedAt: quote.updatedAt.toISOString(),
  }
}

// ─── Implementación Prisma ────────────────────────────────────────────────────

class PrismaPortalRepository implements PortalRepository {
  async resolveScope(userId: string): Promise<PortalScope | null> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        company: true,
        role: { select: { key: true } },
        clientId: true,
        client: { select: { id: true, name: true, company: true } },
      },
    })

    if (!user || user.role.key !== 'cliente') return null

    let clientId = user.clientId
    let clientName = user.client?.name ?? null
    let clientCompany = user.client?.company ?? null

    // Respaldo: si la cuenta aún no está vinculada, se intenta ubicar la ficha
    // de cliente por correo para que el portal muestre su información.
    if (!clientId) {
      const client = await prisma.client.findFirst({
        where: { email: { equals: user.email, mode: 'insensitive' } },
        select: { id: true, name: true, company: true },
      })
      if (client) {
        clientId = client.id
        clientName = client.name
        clientCompany = client.company
      }
    }

    return {
      userId: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      company: user.company,
      clientId,
      clientName,
      clientCompany,
    }
  }

  private requestWhere(scope: PortalScope): Prisma.ServiceRequestWhereInput {
    const or: Prisma.ServiceRequestWhereInput[] = [
      { email: { equals: scope.email, mode: 'insensitive' } },
    ]

    if (scope.clientId) {
      or.push({ clientId: scope.clientId }, { quote: { clientId: scope.clientId } })
    }

    return { OR: or }
  }

  private clientNames(scope: PortalScope): string[] {
    return [scope.clientName, scope.clientCompany]
      .map((name) => name?.trim())
      .filter((name): name is string => Boolean(name && name.length >= 2))
  }

  private projectWhere(scope: PortalScope): Prisma.ProjectWhereInput {
    const or: Prisma.ProjectWhereInput[] = []
    const names = this.clientNames(scope)

    if (scope.clientId) or.push({ clientId: scope.clientId })
    for (const name of names) {
      or.push({ clientName: { equals: name, mode: 'insensitive' } })
    }

    return or.length > 0 ? { OR: or } : { id: '__none__' }
  }

  private quoteWhere(scope: PortalScope): Prisma.QuoteWhereInput {
    const or: Prisma.QuoteWhereInput[] = [
      { clientEmail: { equals: scope.email, mode: 'insensitive' } },
    ]
    const names = this.clientNames(scope)

    if (scope.clientId) or.push({ clientId: scope.clientId })
    for (const name of names) {
      or.push({ clientName: { equals: name, mode: 'insensitive' } })
    }

    return { OR: or }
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
    const [requestGroups, projectGroups, quoteGroups, recentRequests, recentQuotes] =
      await Promise.all([
        prisma.serviceRequest.groupBy({
          by: ['status'],
          where: this.requestWhere(scope),
          _count: { _all: true },
        }),
        prisma.project.groupBy({
          by: ['status'],
          where: this.projectWhere(scope),
          _count: { _all: true },
        }),
        prisma.quote.groupBy({
          by: ['status'],
          where: this.quoteWhere(scope),
          _count: { _all: true },
        }),
        prisma.serviceRequest.findMany({
          where: this.requestWhere(scope),
          include: requestInclude,
          orderBy: { createdAt: 'desc' },
          take: 5,
        }),
        prisma.quote.findMany({
          where: this.quoteWhere(scope),
          include: quoteInclude,
          orderBy: { createdAt: 'desc' },
          take: 5,
        }),
      ])

    const countOf = (
      groups: { status: string; _count: { _all: number } }[],
      statuses: string[]
    ) => groups.filter((g) => statuses.includes(g.status)).reduce((acc, g) => acc + g._count._all, 0)

    const requestsTotal = requestGroups.reduce((acc, g) => acc + g._count._all, 0)
    const projectsTotal = projectGroups.reduce((acc, g) => acc + g._count._all, 0)
    const quotesTotal = quoteGroups.reduce((acc, g) => acc + g._count._all, 0)

    return {
      client: await this.me(scope).then((me) => me.client),
      requests: {
        open: countOf(requestGroups, [PrismaRequestStatus.NEW, PrismaRequestStatus.REVIEW]),
        attended: countOf(requestGroups, [PrismaRequestStatus.ATTENDED]),
        discarded: countOf(requestGroups, [PrismaRequestStatus.DISCARDED]),
        total: requestsTotal,
      },
      projects: {
        active: countOf(projectGroups, [
          PrismaProjectStatus.PLANNING,
          PrismaProjectStatus.DEVELOPMENT,
          PrismaProjectStatus.STAGING,
          PrismaProjectStatus.LIVE,
          PrismaProjectStatus.PAUSED,
        ]),
        total: projectsTotal,
      },
      quotes: {
        pending: countOf(quoteGroups, [
          PrismaQuoteStatus.NEW,
          PrismaQuoteStatus.REVIEW,
          PrismaQuoteStatus.SENT,
        ]),
        approved: countOf(quoteGroups, [PrismaQuoteStatus.APPROVED]),
        total: quotesTotal,
      },
      recentRequests: recentRequests.map(toPortalRequest),
      recentQuotes: recentQuotes.map(toPortalQuote),
    }
  }

  async listRequests(scope: PortalScope): Promise<PortalRequest[]> {
    const tickets = await prisma.serviceRequest.findMany({
      where: this.requestWhere(scope),
      include: requestInclude,
      orderBy: { createdAt: 'desc' },
    })
    return tickets.map(toPortalRequest)
  }

  async findRequest(scope: PortalScope, id: string): Promise<PortalRequest | null> {
    const ticket = await prisma.serviceRequest.findFirst({
      where: { id, ...this.requestWhere(scope) },
      include: requestInclude,
    })
    return ticket ? toPortalRequest(ticket) : null
  }

  async createRequest(
    scope: PortalScope,
    input: { asunto: string; mensaje: string; categoria?: string }
  ): Promise<PortalRequest> {
    const sequence = await prismaHelpdeskRepository.nextTicketSequence()

    const ticket = await prisma.serviceRequest.create({
      data: {
        code: sequence.code,
        name: scope.name,
        email: scope.email,
        phone: scope.phone,
        company: scope.clientCompany ?? scope.company,
        topic: input.asunto.trim(),
        message: input.mensaje.trim(),
        category: input.categoria?.trim() || null,
        channel: 'WEB',
        status: PrismaRequestStatus.NEW,
        clientId: scope.clientId,
        activities: {
          create: {
            type: 'CREATED',
            note: 'Solicitud creada desde el portal de clientes.',
          },
        },
      },
      include: requestInclude,
    })

    return toPortalRequest(ticket)
  }

  async listProjects(scope: PortalScope): Promise<PortalProject[]> {
    const projects = await prisma.project.findMany({
      where: this.projectWhere(scope),
      select: projectSelect,
      orderBy: { createdAt: 'desc' },
    })
    return projects.map(toPortalProject)
  }

  async listQuotes(scope: PortalScope): Promise<PortalQuote[]> {
    const quotes = await prisma.quote.findMany({
      where: this.quoteWhere(scope),
      include: quoteInclude,
      orderBy: { createdAt: 'desc' },
    })
    return quotes.map(toPortalQuote)
  }

  async findQuote(scope: PortalScope, id: string): Promise<PortalQuote | null> {
    const quote = await prisma.quote.findFirst({
      where: { id, ...this.quoteWhere(scope) },
      include: quoteInclude,
    })
    return quote ? toPortalQuote(quote) : null
  }

  async listNotifications(scope: PortalScope): Promise<PortalNotification[]> {
    const expiryLimit = new Date(Date.now() + 30 * 86_400_000)
    const [requests, quotes, projects] = await Promise.all([
      prisma.serviceRequest.findMany({
        where: this.requestWhere(scope),
        include: {
          activities: {
            where: { type: 'REPLY' },
            orderBy: { createdAt: 'desc' },
            take: 5,
          },
        },
        orderBy: { updatedAt: 'desc' },
        take: 15,
      }),
      prisma.quote.findMany({
        where: {
          ...this.quoteWhere(scope),
          status: { in: [PrismaQuoteStatus.APPROVED, PrismaQuoteStatus.REJECTED] },
          decidedAt: { not: null },
        },
        orderBy: { decidedAt: 'desc' },
        take: 10,
      }),
      prisma.project.findMany({
        where: {
          ...this.projectWhere(scope),
          status: { not: PrismaProjectStatus.ARCHIVED },
          endDate: { not: null, lte: expiryLimit },
        },
        select: { id: true, name: true, endDate: true, status: true },
        take: 10,
      }),
    ])

    const notifications: PortalNotification[] = []

    for (const ticket of requests) {
      for (const activity of ticket.activities) {
        const reply = parseReplyNote(activity.note, activity.createdAt)
        if (!reply) continue
        notifications.push({
          id: `reply-${activity.id}`,
          type: 'reply',
          title: `Respuesta en ${ticket.code}`,
          message: reply.subject || reply.message.slice(0, 120),
          at: activity.createdAt.toISOString(),
          href: `/portal/solicitudes/${ticket.id}`,
        })
      }
    }

    for (const quote of quotes) {
      const approved = quote.status === PrismaQuoteStatus.APPROVED
      notifications.push({
        id: `quote-${quote.id}`,
        type: 'quote',
        title: approved
          ? `Cotización ${quote.code} aprobada`
          : `Cotización ${quote.code} rechazada`,
        message: approved
          ? 'Tu cotización fue aprobada. Coordinaremos los siguientes pasos contigo.'
          : 'Tu cotización fue rechazada. Puedes solicitar una nueva propuesta.',
        at: (quote.decidedAt ?? quote.updatedAt).toISOString(),
        href: `/portal/cotizaciones/${quote.id}`,
      })
    }

    for (const project of projects) {
      if (!project.endDate) continue
      const daysLeft = Math.ceil((project.endDate.getTime() - Date.now()) / 86_400_000)
      notifications.push({
        id: `expiry-${project.id}`,
        type: 'service_expiry',
        title: daysLeft < 0 ? `Servicio por vencer: ${project.name}` : `Servicio próximo a vencer: ${project.name}`,
        message:
          daysLeft < 0
            ? 'La fecha estimada de fin de este servicio ya pasó. Contacta a soporte para renovarlo o coordinar la continuidad.'
            : `Este servicio vence en ${daysLeft} día${daysLeft === 1 ? '' : 's'}. Renueva o coordina la continuidad con nuestro equipo.`,
        at: project.endDate.toISOString(),
        href: '/portal/servicios',
      })
    }

    return notifications
      .sort((a, b) => b.at.localeCompare(a.at))
      .slice(0, 30)
  }
}

export const prismaPortalRepository = new PrismaPortalRepository()
