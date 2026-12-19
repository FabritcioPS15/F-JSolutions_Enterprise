import { z } from 'zod'

export const portalTicketSchema = z.object({
  body: z.object({
    asunto: z.string().trim().min(2).max(120),
    mensaje: z.string().trim().min(10).max(4000),
    categoria: z.string().trim().max(60).optional(),
  }),
})

export const portalAdminUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(160),
    password: z.string().min(8).max(128),
    roleKey: z.enum(['cliente', 'admin', 'superadmin']),
    clientId: z.string().trim().max(64).optional().nullable(),
    phone: z.string().trim().max(30).optional().nullable(),
    company: z.string().trim().max(160).optional().nullable(),
  }),
})

export const assetCategoryEnum = z.enum(['SERVER', 'NETWORK', 'SECURITY', 'CLOUD', 'CABLING'])
export const assetStatusEnum = z.enum([
  'OPERATIONAL',
  'WARNING',
  'CRITICAL',
  'MAINTENANCE',
  'RETIRED',
])
export const assetNoteKindEnum = z.enum(['INFO', 'POLICY', 'ALERT', 'BLOCKED_SUMMARY'])

export const portalAssetCreateSchema = z.object({
  body: z.object({
    category: assetCategoryEnum,
    kind: z.string().trim().min(2).max(60),
    name: z.string().trim().min(2).max(160),
    vendor: z.string().trim().max(120).optional().nullable(),
    model: z.string().trim().max(120).optional().nullable(),
    serialNumber: z.string().trim().max(120).optional().nullable(),
    location: z.string().trim().max(200).optional().nullable(),
    ipAddress: z.string().trim().max(64).optional().nullable(),
    status: assetStatusEnum.optional(),
    licenseCount: z.coerce.number().int().min(0).max(100000).optional().nullable(),
    expiresAt: z.string().trim().optional().nullable(),
    summary: z.string().trim().max(4000).optional().nullable(),
    metadata: z.record(z.unknown()).optional().nullable(),
    visibleToClient: z.boolean().optional(),
  }),
})

export const portalAssetUpdateSchema = z.object({
  body: portalAssetCreateSchema.shape.body.partial(),
})

export const portalAssetPortsSchema = z.object({
  body: z.object({
    ports: z
      .array(
        z.object({
          portLabel: z.string().trim().min(1).max(40),
          connectedTo: z.string().trim().min(1).max(160),
          vlan: z.string().trim().max(60).optional().nullable(),
          speed: z.string().trim().max(40).optional().nullable(),
          poe: z.boolean().optional(),
          status: z.enum(['UP', 'DOWN', 'RESERVED']).optional(),
          notes: z.string().trim().max(300).optional().nullable(),
        })
      )
      .max(200),
  }),
})

export const portalWifiCreateSchema = z.object({
  body: z.object({
    ssid: z.string().trim().min(1).max(100),
    band: z.string().trim().max(60).optional().nullable(),
    vlan: z.string().trim().max(60).optional().nullable(),
    securityType: z.string().trim().max(60).optional().nullable(),
    password: z.string().min(1).max(128).optional().nullable(),
    isGuest: z.boolean().optional(),
    notes: z.string().trim().max(400).optional().nullable(),
  }),
})

export const portalWifiUpdateSchema = z.object({
  body: portalWifiCreateSchema.shape.body.partial(),
})

export const portalAssetNoteCreateSchema = z.object({
  body: z.object({
    kind: assetNoteKindEnum.optional(),
    title: z.string().trim().min(2).max(160),
    content: z.string().trim().min(2).max(4000),
  }),
})
