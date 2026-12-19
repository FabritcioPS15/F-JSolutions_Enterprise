import { AssetCategory } from '@prisma/client'
import { AppError } from '../middleware/error-handler'
import { prismaPortalRepository, type PortalRepository, type PortalScope } from '../repositories/portal.repository'
import {
  prismaPortalAssetRepository,
  type PortalAssetInput,
  type PortalAssetNoteInput,
  type PortalPortInput,
  type PortalWifiInput,
} from '../repositories/portal-asset.repository'
import { inMemoryPortalRepository } from '../repositories/in-memory-portal.repository'
import { usingInMemoryAuth } from './auth.factory'

const defaultScopeRepo: PortalRepository = usingInMemoryAuth
  ? inMemoryPortalRepository
  : prismaPortalRepository

const VALID_CATEGORIES: AssetCategory[] = ['SERVER', 'NETWORK', 'SECURITY', 'CLOUD', 'CABLING']

function parseDate(value?: string | null): Date | null | undefined {
  if (value === undefined) return undefined
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    throw new AppError('La fecha de vigencia no es válida.', 400)
  }
  return date
}

export class PortalAssetService {
  constructor(
    private readonly assets = prismaPortalAssetRepository,
    private readonly scopes = defaultScopeRepo
  ) {}

  private async scope(userId: string): Promise<PortalScope> {
    const scope = await this.scopes.resolveScope(userId)
    if (!scope) {
      throw new AppError('Tu cuenta no tiene acceso al portal de clientes.', 403)
    }
    return scope
  }

  private async staffScope(userId: string): Promise<PortalScope> {
    const scope = await this.scope(userId)
    if (scope.role !== 'admin' && scope.role !== 'superadmin') {
      throw new AppError('Esta sección es solo para cuentas administrativas.', 403)
    }
    return scope
  }

  private requireClientId(scope: PortalScope): string {
    if (!scope.clientId) {
      throw new AppError('Tu cuenta aún no está vinculada a un cliente.', 403)
    }
    return scope.clientId
  }

  // ─── Cliente ───────────────────────────────────────────────────────────────

  async listMine(userId: string, category?: string) {
    const scope = await this.scope(userId)
    const clientId = this.requireClientId(scope)
    const parsedCategory =
      category && VALID_CATEGORIES.includes(category as AssetCategory)
        ? (category as AssetCategory)
        : undefined
    return this.assets.listByClient(clientId, {
      category: parsedCategory,
      visibleOnly: true,
    })
  }

  async findMine(userId: string, assetId: string) {
    const scope = await this.scope(userId)
    const clientId = this.requireClientId(scope)
    const asset = await this.assets.findDetail(assetId, {
      clientId,
      visibleOnly: true,
    })
    if (!asset) {
      throw new AppError('El activo no existe o no pertenece a tu cuenta.', 404)
    }
    return asset
  }

  async revealWifiPassword(userId: string, wifiNetworkId: string) {
    const scope = await this.scope(userId)
    const isStaff = scope.role === 'admin' || scope.role === 'superadmin'
    const result = await this.assets.revealWifiPassword(
      wifiNetworkId,
      scope.userId,
      isStaff ? {} : { clientId: this.requireClientId(scope) }
    )
    if (!result) {
      throw new AppError('No se encontró la clave Wi-Fi solicitada.', 404)
    }
    return result
  }

  // ─── Notificaciones de vigencia ────────────────────────────────────────────

  async expiryNotificationsForClient(clientId: string) {
    const expiring = await this.assets.listExpiringByClient(clientId, 30)
    const now = Date.now()
    return expiring.map((asset) => {
      const expiresAt = asset.expiresAt ? new Date(asset.expiresAt) : new Date()
      const daysLeft = Math.ceil((expiresAt.getTime() - now) / (1000 * 60 * 60 * 24))
      const expired = daysLeft < 0
      return {
        id: `asset-expiry-${asset.id}`,
        type: 'service_expiry' as const,
        title: expired
          ? `Vigencia vencida: ${asset.name}`
          : `Próximo vencimiento: ${asset.name}`,
        message: expired
          ? `Venció hace ${Math.abs(daysLeft)} día(s). Revisa su renovación.`
          : daysLeft === 0
            ? 'Vence hoy. Revisa su renovación.'
            : `Vence en ${daysLeft} día(s) (${expiresAt.toLocaleDateString('es-PE')}).`,
        at: asset.expiresAt ?? asset.updatedAt,
        href: `/portal/infraestructura/${asset.id}`,
      }
    })
  }

  // ─── Admin ─────────────────────────────────────────────────────────────────

  async listForAdminClient(userId: string, clientId: string) {
    await this.staffScope(userId)
    return this.assets.listByClient(clientId, { visibleOnly: false })
  }

  async findForAdmin(userId: string, assetId: string) {
    await this.staffScope(userId)
    const asset = await this.assets.findDetail(assetId)
    if (!asset) throw new AppError('El activo no existe.', 404)
    return asset
  }

  async createForClient(
    userId: string,
    clientId: string,
    input: Omit<PortalAssetInput, 'expiresAt'> & { expiresAt?: string | null }
  ) {
    await this.staffScope(userId)
    const client = await this.scopes.getAdminClient(clientId)
    if (!client) throw new AppError('El cliente no existe.', 404)
    return this.assets.create(clientId, {
      ...input,
      expiresAt: parseDate(input.expiresAt) ?? null,
    })
  }

  async update(
    userId: string,
    assetId: string,
    input: Partial<Omit<PortalAssetInput, 'expiresAt'> & { expiresAt?: string | null }>
  ) {
    await this.staffScope(userId)
    const updated = await this.assets.update(assetId, {
      ...input,
      ...(input.expiresAt !== undefined ? { expiresAt: parseDate(input.expiresAt) } : {}),
    })
    if (!updated) throw new AppError('El activo no existe.', 404)
    return updated
  }

  async remove(userId: string, assetId: string) {
    await this.staffScope(userId)
    const ok = await this.assets.remove(assetId)
    if (!ok) throw new AppError('El activo no existe.', 404)
    return { deleted: true }
  }

  async replacePorts(userId: string, assetId: string, ports: PortalPortInput[]) {
    await this.staffScope(userId)
    const saved = await this.assets.replacePorts(assetId, ports)
    if (!saved) throw new AppError('El activo no existe.', 404)
    return saved
  }

  async createWifiNetwork(userId: string, assetId: string, input: PortalWifiInput) {
    await this.staffScope(userId)
    const created = await this.assets.createWifiNetwork(assetId, input)
    if (!created) throw new AppError('El activo no existe.', 404)
    return created
  }

  async updateWifiNetwork(userId: string, wifiId: string, input: Partial<PortalWifiInput>) {
    await this.staffScope(userId)
    const updated = await this.assets.updateWifiNetwork(wifiId, input)
    if (!updated) throw new AppError('La red Wi-Fi no existe.', 404)
    return updated
  }

  async removeWifiNetwork(userId: string, wifiId: string) {
    await this.staffScope(userId)
    const ok = await this.assets.removeWifiNetwork(wifiId)
    if (!ok) throw new AppError('La red Wi-Fi no existe.', 404)
    return { deleted: true }
  }

  async createNote(userId: string, assetId: string, input: PortalAssetNoteInput) {
    await this.staffScope(userId)
    const created = await this.assets.createNote(assetId, input)
    if (!created) throw new AppError('El activo no existe.', 404)
    return created
  }

  async removeNote(userId: string, noteId: string) {
    await this.staffScope(userId)
    const ok = await this.assets.removeNote(noteId)
    if (!ok) throw new AppError('La nota no existe.', 404)
    return { deleted: true }
  }
}

export const portalAssetService = new PortalAssetService()
