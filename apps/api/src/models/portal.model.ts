import { z } from 'zod'

export const portalTicketSchema = z.object({
  body: z.object({
    asunto: z.string().trim().min(2).max(120),
    mensaje: z.string().trim().min(10).max(4000),
    categoria: z.string().trim().max(60).optional(),
  }),
})
