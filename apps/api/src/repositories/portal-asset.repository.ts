import {
  AssetCategory,
  AssetStatus,
  Prisma,
} from '@prisma/client'
import { prisma } from '../config/database'
import { decryptPortalSecret, encryptPortalSecret } from '../utils/secret-vault'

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
  kind: string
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

export type PortalAssetInput = {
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
  expiresAt?: Date | null
  summary?: string | null
  metadata?: Record<string, unknown> | null
  visibleToClient?: boolean
}

export type PortalPortInput = {
  portLabel: string
  connectedTo: string
  vlan?: string | null
  speed?: string | null
  poe?: boolean
  status?: string
  notes?: string | null
}

export type PortalWifiInput = {
  ssid: string
  band?: string | null
  vlan?: string | null
  securityType?: string | null
  password?: string | null
  isGuest?: boolean
  notes?: string | null
}

export type PortalAssetNoteInput = {
  kind?: string
  title: string
  content: string
}

const assetCountInclude = {
  _count: {
    select: {
      ports: true,
      wifiNetworks: true,
      notes: true,
    },
  },
} satisfies Prisma.ClientAssetInclude

function mapAsset(row: Prisma.ClientAssetGetPayload<{ include: typeof assetCountInclude }>): PortalAsset {
  return {
    id: row.id,
    clientId: row.clientId,
    category: row.category,
    kind: row.kind,
    name: row.name,
    vendor: row.vendor,
    model: row.model,
    serialNumber: row.serialNumber,
    location: row.location,
    ipAddress: row.ipAddress,
    status: row.status,
    licenseCount: row.licenseCount,
    expiresAt: row.expiresAt ? row.expiresAt.toISOString() : null,
    summary: row.summary,
    metadata:
      row.metadata && typeof row.metadata === 'object' && !Array.isArray(row.metadata)
        ? (row.metadata as Record<string, unknown>)
        : null,
    visibleToClient: row.visibleToClient,
    counts: {
      ports: row._count.ports,
      wifiNetworks: row._count.wifiNetworks,
      notes: row._count.notes,
    },
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }
}

function mapWifi(row: {
  id: string
  assetId: string
  ssid: string
  band: string | null
  vlan: string | null
  securityType: string | null
  passwordEncrypted: string | null
  passwordUpdatedAt: Date | null
  isGuest: boolean
  notes: string | null
  createdAt: Date
  updatedAt: Date
}): PortalWifiNetwork {
  return {
    id: row.id,
    assetId: row.assetId,
    ssid: row.ssid,
    band: row.band,
    vlan: row.vlan,
    securityType: row.securityType,
    hasPassword: Boolean(row.passwordEncrypted),
    passwordUpdatedAt: row.passwordUpdatedAt ? row.passwordUpdatedAt.toISOString() : null,
    isGuest: row.isGuest,
    notes: row.notes,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }
}

export class PrismaPortalAssetRepository {
  async listByClient(
    clientId: string,
    options: { category?: AssetCategory; visibleOnly?: boolean } = {}
  ): Promise<PortalAsset[]> {
    const rows = await prisma.clientAsset.findMany({
      where: {
        clientId,
        ...(options.category ? { category: options.category } : {}),
        ...(options.visibleOnly ? { visibleToClient: true } : {}),
      },
      include: assetCountInclude,
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    })
    return rows.map(mapAsset)
  }

  async findDetail(
    id: string,
    options: { clientId?: string; visibleOnly?: boolean } = {}
  ): Promise<PortalAssetDetail | null> {
    const row = await prisma.clientAsset.findFirst({
      where: {
        id,
        ...(options.clientId ? { clientId: options.clientId } : {}),
        ...(options.visibleOnly ? { visibleToClient: true } : {}),
      },
      include: {
        ...assetCountInclude,
        ports: { orderBy: { portLabel: 'asc' } },
        wifiNetworks: { orderBy: [{ isGuest: 'asc' }, { ssid: 'asc' }] },
        notes: { orderBy: { createdAt: 'desc' } },
      },
    })

    if (!row) return null

    return {
      ...mapAsset(row),
      ports: row.ports.map((p) => ({
        id: p.id,
        portLabel: p.portLabel,
        connectedTo: p.connectedTo,
        vlan: p.vlan,
        speed: p.speed,
        poe: p.poe,
        status: p.status,
        notes: p.notes,
      })),
      wifiNetworks: row.wifiNetworks.map(mapWifi),
      notes: row.notes.map((n) => ({
        id: n.id,
        assetId: n.assetId,
        kind: n.kind,
        title: n.title,
        content: n.content,
        createdAt: n.createdAt.toISOString(),
      })),
    }
  }

  async listExpiringByClient(clientId: string, withinDays = 30): Promise<PortalAsset[]> {
    const limit = new Date(Date.now() + withinDays * 24 * 60 * 60 * 1000)
    const rows = await prisma.clientAsset.findMany({
      where: {
        clientId,
        visibleToClient: true,
        status: { not: 'RETIRED' },
        expiresAt: { lte: limit },
      },
      include: assetCountInclude,
      orderBy: { expiresAt: 'asc' },
    })
    return rows.map(mapAsset)
  }

  async create(clientId: string, input: PortalAssetInput): Promise<PortalAssetDetail> {
    const created = await prisma.clientAsset.create({
      data: {
        clientId,
        category: input.category,
        kind: input.kind,
        name: input.name,
        vendor: input.vendor ?? null,
        model: input.model ?? null,
        serialNumber: input.serialNumber ?? null,
        location: input.location ?? null,
        ipAddress: input.ipAddress ?? null,
        status: input.status ?? 'OPERATIONAL',
        licenseCount: input.licenseCount ?? null,
        expiresAt: input.expiresAt ?? null,
        summary: input.summary ?? null,
        metadata: input.metadata ? (input.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
        visibleToClient: input.visibleToClient ?? true,
      },
      include: {
        ...assetCountInclude,
        ports: true,
        wifiNetworks: true,
        notes: true,
      },
    })
    return {
      ...mapAsset(created),
      ports: [],
      wifiNetworks: [],
      notes: [],
    }
  }

  async update(id: string, input: Partial<PortalAssetInput>): Promise<PortalAssetDetail | null> {
    const existing = await prisma.clientAsset.findUnique({ where: { id }, select: { id: true } })
    if (!existing) return null

    await prisma.clientAsset.update({
      where: { id },
      data: {
        ...(input.category !== undefined ? { category: input.category } : {}),
        ...(input.kind !== undefined ? { kind: input.kind } : {}),
        ...(input.name !== undefined ? { name: input.name } : {}),
        ...(input.vendor !== undefined ? { vendor: input.vendor } : {}),
        ...(input.model !== undefined ? { model: input.model } : {}),
        ...(input.serialNumber !== undefined ? { serialNumber: input.serialNumber } : {}),
        ...(input.location !== undefined ? { location: input.location } : {}),
        ...(input.ipAddress !== undefined ? { ipAddress: input.ipAddress } : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
        ...(input.licenseCount !== undefined ? { licenseCount: input.licenseCount } : {}),
        ...(input.expiresAt !== undefined ? { expiresAt: input.expiresAt } : {}),
        ...(input.summary !== undefined ? { summary: input.summary } : {}),
        ...(input.metadata !== undefined
          ? {
              metadata: input.metadata
                ? (input.metadata as Prisma.InputJsonValue)
                : Prisma.JsonNull,
            }
          : {}),
        ...(input.visibleToClient !== undefined ? { visibleToClient: input.visibleToClient } : {}),
      },
    })
    return this.findDetail(id)
  }

  async remove(id: string): Promise<boolean> {
    const existing = await prisma.clientAsset.findUnique({ where: { id }, select: { id: true } })
    if (!existing) return false
    await prisma.clientAsset.delete({ where: { id } })
    return true
  }

  async replacePorts(assetId: string, ports: PortalPortInput[]): Promise<PortalAssetPort[] | null> {
    const existing = await prisma.clientAsset.findUnique({ where: { id: assetId }, select: { id: true } })
    if (!existing) return null

    const saved = await prisma.$transaction(async (tx) => {
      await tx.assetPortConnection.deleteMany({ where: { assetId } })
      if (ports.length === 0) return []
      await tx.assetPortConnection.createMany({
        data: ports.map((p) => ({
          assetId,
          portLabel: p.portLabel,
          connectedTo: p.connectedTo,
          vlan: p.vlan ?? null,
          speed: p.speed ?? null,
          poe: p.poe ?? false,
          status: p.status ?? 'UP',
          notes: p.notes ?? null,
        })),
      })
      return tx.assetPortConnection.findMany({
        where: { assetId },
        orderBy: { portLabel: 'asc' },
      })
    })

    return saved.map((p) => ({
      id: p.id,
      portLabel: p.portLabel,
      connectedTo: p.connectedTo,
      vlan: p.vlan,
      speed: p.speed,
      poe: p.poe,
      status: p.status,
      notes: p.notes,
    }))
  }

  async createWifiNetwork(
    assetId: string,
    input: PortalWifiInput
  ): Promise<PortalWifiNetwork | null> {
    const existing = await prisma.clientAsset.findUnique({ where: { id: assetId }, select: { id: true } })
    if (!existing) return null

    const hasPass = Boolean(input.password)
    const row = await prisma.assetWifiNetwork.create({
      data: {
        assetId,
        ssid: input.ssid,
        band: input.band ?? null,
        vlan: input.vlan ?? null,
        securityType: input.securityType ?? null,
        passwordEncrypted: hasPass ? encryptPortalSecret(input.password as string) : null,
        passwordUpdatedAt: hasPass ? new Date() : null,
        isGuest: input.isGuest ?? false,
        notes: input.notes ?? null,
      },
    })
    return mapWifi(row)
  }

  async updateWifiNetwork(
    id: string,
    input: Partial<PortalWifiInput>
  ): Promise<PortalWifiNetwork | null> {
    const existing = await prisma.assetWifiNetwork.findUnique({ where: { id }, select: { id: true } })
    if (!existing) return null

    const passwordPatch: Prisma.AssetWifiNetworkUpdateInput =
      input.password === undefined
        ? {}
        : input.password
          ? {
              passwordEncrypted: encryptPortalSecret(input.password),
              passwordUpdatedAt: new Date(),
            }
          : {
              passwordEncrypted: null,
              passwordUpdatedAt: null,
            }

    const row = await prisma.assetWifiNetwork.update({
      where: { id },
      data: {
        ...(input.ssid !== undefined ? { ssid: input.ssid } : {}),
        ...(input.band !== undefined ? { band: input.band } : {}),
        ...(input.vlan !== undefined ? { vlan: input.vlan } : {}),
        ...(input.securityType !== undefined ? { securityType: input.securityType } : {}),
        ...(input.isGuest !== undefined ? { isGuest: input.isGuest } : {}),
        ...(input.notes !== undefined ? { notes: input.notes } : {}),
        ...passwordPatch,
      },
    })
    return mapWifi(row)
  }

  async removeWifiNetwork(id: string): Promise<boolean> {
    const existing = await prisma.assetWifiNetwork.findUnique({ where: { id }, select: { id: true } })
    if (!existing) return false
    await prisma.assetWifiNetwork.delete({ where: { id } })
    return true
  }

  async revealWifiPassword(
    wifiNetworkId: string,
    userId: string,
    options: { clientId?: string } = {}
  ): Promise<{ id: string; ssid: string; password: string } | null> {
    const row = await prisma.assetWifiNetwork.findFirst({
      where: {
        id: wifiNetworkId,
        asset: options.clientId
          ? { clientId: options.clientId, visibleToClient: true }
          : undefined,
      },
      select: {
        id: true,
        ssid: true,
        passwordEncrypted: true,
      },
    })
    if (!row || !row.passwordEncrypted) return null

    const password = decryptPortalSecret(row.passwordEncrypted)

    await prisma.assetSecretAccessLog.create({
      data: {
        wifiNetworkId: row.id,
        userId,
        action: 'REVEAL_WIFI_PASSWORD',
      },
    })

    return { id: row.id, ssid: row.ssid, password }
  }

  async createNote(assetId: string, input: PortalAssetNoteInput): Promise<PortalAssetNote | null> {
    const existing = await prisma.clientAsset.findUnique({ where: { id: assetId }, select: { id: true } })
    if (!existing) return null

    const row = await prisma.assetNote.create({
      data: {
        assetId,
        kind: input.kind ?? 'INFO',
        title: input.title,
        content: input.content,
      },
    })
    return {
      id: row.id,
      assetId: row.assetId,
      kind: row.kind,
      title: row.title,
      content: row.content,
      createdAt: row.createdAt.toISOString(),
    }
  }

  async removeNote(id: string): Promise<boolean> {
    const existing = await prisma.assetNote.findUnique({ where: { id }, select: { id: true } })
    if (!existing) return false
    await prisma.assetNote.delete({ where: { id } })
    return true
  }
}

export const prismaPortalAssetRepository = new PrismaPortalAssetRepository()
