import type {
  PortalMe,
  PortalProject,
  PortalQuote,
  PortalRepository,
  PortalRequest,
  PortalScope,
  PortalSummary,
} from '../src/repositories/portal.repository'
import { PortalService } from '../src/services/portal.service'

const scope: PortalScope = {
  userId: 'user-1',
  name: 'María Quispe',
  email: 'maria@empresa.pe',
  phone: null,
  company: null,
  clientId: 'cliente-1',
  clientName: 'Empresa SAC',
  clientCompany: null,
  role: 'cliente',
}

class FakePortalRepository implements PortalRepository {
  resolved: PortalScope | null = scope
  requests: PortalRequest[] = []
  quotes: PortalQuote[] = []
  projects: PortalProject[] = []
  created: Array<{ scope: PortalScope; input: { asunto: string; mensaje: string; categoria?: string } }> = []

  async resolveScope() {
    return this.resolved
  }

  async me(current: PortalScope): Promise<PortalMe> {
    return {
      user: {
        id: current.userId,
        name: current.name,
        email: current.email,
        company: current.company,
        role: 'cliente',
      },
      client: current.clientId
        ? { id: current.clientId, name: current.clientName ?? '', company: current.clientCompany }
        : null,
    }
  }

  async summary(): Promise<PortalSummary> {
    return {
      client: null,
      requests: { open: 0, attended: 0, discarded: 0, total: 0 },
      projects: { active: 0, total: 0 },
      quotes: { pending: 0, approved: 0, total: 0 },
      recentRequests: [],
      recentQuotes: [],
    }
  }

  async listRequests() {
    return [...this.requests]
  }

  async findRequest(_scope: PortalScope, id: string) {
    return this.requests.find((request) => request.id === id) ?? null
  }

  async createRequest(
    current: PortalScope,
    input: { asunto: string; mensaje: string; categoria?: string }
  ): Promise<PortalRequest> {
    this.created.push({ scope: current, input })
    const now = '2026-12-15T10:00:00.000Z'
    const request: PortalRequest = {
      id: `req-${this.requests.length + 1}`,
      code: 'SOL-00001',
      asunto: input.asunto,
      mensaje: input.mensaje,
      status: 'NEW',
      channel: 'WEB',
      categoria: input.categoria ?? '',
      replies: [],
      createdAt: now,
      updatedAt: now,
    }
    this.requests.push(request)
    return request
  }

  async listProjects() {
    return [...this.projects]
  }

  async listQuotes() {
    return [...this.quotes]
  }

  async findQuote(_scope: PortalScope, id: string) {
    return this.quotes.find((quote) => quote.id === id) ?? null
  }

  async listNotifications() {
    return []
  }

  async listAdminClients() {
    return []
  }

  async getAdminClient() {
    return null
  }

  async adminOverview() {
    return {
      clients: 0,
      users: 0,
      requests: { total: 0, open: 0, attended: 0, discarded: 0 },
      quotes: { total: 0, pending: 0, approved: 0 },
      projects: { total: 0, active: 0 },
    }
  }

  async listAdminUsers() {
    return []
  }

  async createAdminUser() {
    throw new Error('not implemented')
  }

  async adminRequests() {
    return []
  }

  async adminQuotes() {
    return []
  }

  async adminProjects() {
    return []
  }
}

describe('PortalService', () => {
  it('rechaza usuarios sin ficha de cliente resuelta', async () => {
    const repository = new FakePortalRepository()
    repository.resolved = null
    const service = new PortalService(repository)

    await expect(service.me('user-1')).rejects.toMatchObject({ statusCode: 403 })
    await expect(service.listRequests('user-1')).rejects.toMatchObject({ statusCode: 403 })
  })

  it('valida el contenido de una nueva solicitud', async () => {
    const repository = new FakePortalRepository()
    const service = new PortalService(repository)

    await expect(
      service.createRequest('user-1', { asunto: 'x', mensaje: 'mensaje válido' })
    ).rejects.toMatchObject({ statusCode: 400 })

    await expect(
      service.createRequest('user-1', { asunto: 'Soporte', mensaje: 'corto' })
    ).rejects.toMatchObject({ statusCode: 400 })

    expect(repository.created).toHaveLength(0)
  })

  it('crea la solicitud con la identidad del usuario del portal', async () => {
    const repository = new FakePortalRepository()
    const service = new PortalService(repository)

    const request = await service.createRequest('user-1', {
      asunto: 'Impresora no responde',
      mensaje: 'La impresora de red deja de responder desde ayer.',
      categoria: 'Soporte técnico',
    })

    expect(request.code).toBe('SOL-00001')
    expect(repository.created).toHaveLength(1)
    expect(repository.created[0].scope.userId).toBe('user-1')
    expect(repository.created[0].scope.clientId).toBe('cliente-1')
  })

  it('responde 404 cuando la solicitud no pertenece al cliente', async () => {
    const repository = new FakePortalRepository()
    const service = new PortalService(repository)

    await expect(service.findRequest('user-1', 'req-inexistente')).rejects.toMatchObject({
      statusCode: 404,
    })
  })
})
