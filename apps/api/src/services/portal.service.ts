import { AppError } from '../middleware/error-handler'
import { usingInMemoryAuth } from './auth.factory'
import { inMemoryPortalRepository } from '../repositories/in-memory-portal.repository'
import {
  prismaPortalRepository,
  type PortalRepository,
  type PortalScope,
} from '../repositories/portal.repository'

export type {
  PortalMe,
  PortalProject,
  PortalQuote,
  PortalQuoteItem,
  PortalReply,
  PortalRequest,
  PortalSummary,
} from '../repositories/portal.repository'

const defaultRepository = usingInMemoryAuth
  ? inMemoryPortalRepository
  : prismaPortalRepository

export class PortalService {
  constructor(private readonly repository: PortalRepository = defaultRepository) {}

  private async scope(userId: string): Promise<PortalScope> {
    const scope = await this.repository.resolveScope(userId)
    if (!scope) {
      throw new AppError('Tu cuenta no tiene acceso al portal de clientes.', 403)
    }
    return scope
  }

  async me(userId: string) {
    return this.repository.me(await this.scope(userId))
  }

  async summary(userId: string) {
    return this.repository.summary(await this.scope(userId))
  }

  async listRequests(userId: string) {
    return this.repository.listRequests(await this.scope(userId))
  }

  async findRequest(userId: string, id: string) {
    const scope = await this.scope(userId)
    const request = await this.repository.findRequest(scope, id)
    if (!request) throw new AppError('La solicitud no existe o no pertenece a tu cuenta.', 404)
    return request
  }

  async createRequest(
    userId: string,
    input: { asunto: string; mensaje: string; categoria?: string }
  ) {
    const asunto = input.asunto?.trim() ?? ''
    const mensaje = input.mensaje?.trim() ?? ''

    if (asunto.length < 2) throw new AppError('El asunto es obligatorio.', 400)
    if (mensaje.length < 10) throw new AppError('El mensaje es demasiado corto.', 400)

    return this.repository.createRequest(await this.scope(userId), {
      asunto,
      mensaje,
      categoria: input.categoria,
    })
  }

  async listProjects(userId: string) {
    return this.repository.listProjects(await this.scope(userId))
  }

  async listQuotes(userId: string) {
    return this.repository.listQuotes(await this.scope(userId))
  }

  async findQuote(userId: string, id: string) {
    const scope = await this.scope(userId)
    const quote = await this.repository.findQuote(scope, id)
    if (!quote) throw new AppError('La cotización no existe o no pertenece a tu cuenta.', 404)
    return quote
  }

  async listNotifications(userId: string) {
    return this.repository.listNotifications(await this.scope(userId))
  }
}

export const portalService = new PortalService()
