import { Router } from 'express'
import {
  createRequest,
  findQuote,
  findRequest,
  getMe,
  getSummary,
  listNotifications,
  listProjects,
  listQuotes,
  listRequests,
} from '../controllers/portal.controller'
import { authenticate, requireRole } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { portalTicketSchema } from '../models/portal.model'

const router = Router()

// Portal de clientes: solo cuentas con rol "cliente". Cada endpoint resuelve
// la ficha de cliente vinculada a la cuenta y devuelve únicamente su información.
router.use(authenticate, requireRole('cliente'))

router.get('/me', getMe)
router.get('/summary', getSummary)
router.get('/requests', listRequests)
router.post('/requests', validate(portalTicketSchema), createRequest)
router.get('/requests/:id', findRequest)
router.get('/projects', listProjects)
router.get('/quotes', listQuotes)
router.get('/quotes/:id', findQuote)
router.get('/notifications', listNotifications)

export default router
