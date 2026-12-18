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
