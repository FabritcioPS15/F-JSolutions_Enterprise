import { AppError } from '../middleware/error-handler'
import { usingInMemoryAuth } from './auth.factory'
import { portalAssetService } from './portal-asset.service'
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

  private isStaff(scope: PortalScope) {
    return scope.role === 'admin' || scope.role === 'superadmin'
  }

  private async staffScope(userId: string): Promise<PortalScope> {
    const scope = await this.scope(userId)
    if (!this.isStaff(scope)) {
      throw new AppError('Esta sección es solo para cuentas administrativas.', 403)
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

    const scope = await this.scope(userId)
    if (scope.role !== 'cliente') {
      throw new AppError(
        'Las cuentas administrativas no pueden crear solicitudes desde el portal.',
        403
      )
    }

    return this.repository.createRequest(scope, {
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
    const scope = await this.scope(userId)
    const base = await this.repository.listNotifications(scope)
    if (!scope.clientId || usingInMemoryAuth) return base
    try {
      const expiries = await portalAssetService.expiryNotificationsForClient(scope.clientId)
      return [...expiries, ...base].sort(
        (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()
      )
    } catch {
      return base
    }
  }

  // ─── Vista administrativa ──────────────────────────────────────────────────

  async listAdminClients(userId: string) {
    await this.staffScope(userId)
    return this.repository.listAdminClients()
  }

  async getAdminClient(userId: string, clientId: string) {
    await this.staffScope(userId)
    const detail = await this.repository.getAdminClient(clientId)
    if (!detail) throw new AppError('El cliente no existe.', 404)
    return detail
  }

  async adminOverview(userId: string) {
    await this.staffScope(userId)
    return this.repository.adminOverview()
  }

  async listAdminUsers(userId: string) {
    await this.staffScope(userId)
    return this.repository.listAdminUsers()
  }

  async createAdminUser(
    userId: string,
    input: {
      name: string
      email: string
      password: string
      roleKey: string
      clientId?: string | null
      phone?: string | null
      company?: string | null
    }
  ) {
    await this.staffScope(userId)

    const name = input.name?.trim() ?? ''
    const email = input.email?.trim().toLowerCase() ?? ''
    const password = input.password ?? ''

    if (name.length < 2) throw new AppError('El nombre es obligatorio.', 400)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new AppError('El correo no es válido.', 400)
    }
    if (password.length < 8) {
      throw new AppError('La contraseña debe tener al menos 8 caracteres.', 400)
    }
    if (!['cliente', 'admin', 'superadmin'].includes(input.roleKey)) {
      throw new AppError('El rol indicado no es válido.', 400)
    }

    if (input.clientId) {
      const client = await this.repository.getAdminClient(input.clientId)
      if (!client) throw new AppError('El cliente seleccionado no existe.', 400)
    }

    try {
      return await this.repository.createAdminUser({
        name,
        email,
        password,
        roleKey: input.roleKey,
        clientId: input.clientId ?? null,
        phone: input.phone ?? null,
        company: input.company ?? null,
      })
    } catch (error) {
      if (error instanceof Error && error.message.includes('Unique constraint')) {
        throw new AppError('Ya existe una cuenta con ese correo.', 409)
      }
      throw error
    }
  }

  async adminRequests(userId: string) {
    await this.staffScope(userId)
    return this.repository.adminRequests()
  }

  async adminQuotes(userId: string) {
    await this.staffScope(userId)
    return this.repository.adminQuotes()
  }

  async adminProjects(userId: string) {
    await this.staffScope(userId)
    return this.repository.adminProjects()
  }
}

export const portalService = new PortalService()
