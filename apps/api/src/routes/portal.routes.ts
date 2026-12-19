import { Router } from 'express'
import {
  createAdminUser,
  createRequest,
  findQuote,
  findRequest,
  getAdminClient,
  getAdminOverview,
  getMe,
  getSummary,
  listAdminClients,
  listAdminProjects,
  listAdminQuotes,
  listAdminRequests,
  listAdminUsers,
  listNotifications,
  listProjects,
  listQuotes,
  listRequests,
} from '../controllers/portal.controller'
import {
  createAdminAsset,
  createAdminAssetNote,
  createAdminWifiNetwork,
  deleteAdminAsset,
  deleteAdminAssetNote,
  deleteAdminWifiNetwork,
  findAdminAsset,
  findAsset,
  listAdminClientAssets,
  listAssets,
  replaceAdminAssetPorts,
  revealWifiPassword,
  updateAdminAsset,
  updateAdminWifiNetwork,
} from '../controllers/portal-asset.controller'
import { authenticate, requireRole } from '../middleware/auth'
import { validate } from '../middleware/validate'
import {
  portalAdminUserSchema,
  portalAssetCreateSchema,
  portalAssetNoteCreateSchema,
  portalAssetPortsSchema,
  portalAssetUpdateSchema,
  portalTicketSchema,
  portalWifiCreateSchema,
  portalWifiUpdateSchema,
} from '../models/portal.model'

const router = Router()

// Portal de clientes: las cuentas "cliente" ven únicamente su propia
// información; "admin" y "superadmin" además acceden a /admin/* para revisar
// y gestionar la información de todos los clientes.
router.use(authenticate)

const cliente = requireRole('cliente')
const portalUser = requireRole('cliente', 'admin', 'superadmin')
const staff = requireRole('admin', 'superadmin')

router.get('/me', portalUser, getMe)

// Vista administrativa: resumen global, clientes, usuarios del portal y
// listados transversales de solicitudes, cotizaciones y proyectos.
router.get('/admin/overview', staff, getAdminOverview)
router.get('/admin/clients', staff, listAdminClients)
router.get('/admin/clients/:clientId', staff, getAdminClient)
router.get('/admin/users', staff, listAdminUsers)
router.post('/admin/users', staff, validate(portalAdminUserSchema), createAdminUser)
router.get('/admin/requests', staff, listAdminRequests)
router.get('/admin/quotes', staff, listAdminQuotes)
router.get('/admin/projects', staff, listAdminProjects)

// Activos e infraestructura (admin)
router.get('/admin/clients/:clientId/assets', staff, listAdminClientAssets)
router.post(
  '/admin/clients/:clientId/assets',
  staff,
  validate(portalAssetCreateSchema),
  createAdminAsset
)
router.get('/admin/assets/:id', staff, findAdminAsset)
router.patch('/admin/assets/:id', staff, validate(portalAssetUpdateSchema), updateAdminAsset)
router.delete('/admin/assets/:id', staff, deleteAdminAsset)
router.put(
  '/admin/assets/:id/ports',
  staff,
  validate(portalAssetPortsSchema),
  replaceAdminAssetPorts
)
router.post(
  '/admin/assets/:id/wifi-networks',
  staff,
  validate(portalWifiCreateSchema),
  createAdminWifiNetwork
)
router.patch(
  '/admin/wifi-networks/:id',
  staff,
  validate(portalWifiUpdateSchema),
  updateAdminWifiNetwork
)
router.delete('/admin/wifi-networks/:id', staff, deleteAdminWifiNetwork)
router.post(
  '/admin/assets/:id/notes',
  staff,
  validate(portalAssetNoteCreateSchema),
  createAdminAssetNote
)
router.delete('/admin/asset-notes/:id', staff, deleteAdminAssetNote)

router.get('/summary', cliente, getSummary)
router.get('/requests', cliente, listRequests)
router.post('/requests', cliente, validate(portalTicketSchema), createRequest)
router.get('/requests/:id', cliente, findRequest)
router.get('/projects', cliente, listProjects)
router.get('/quotes', cliente, listQuotes)
router.get('/quotes/:id', cliente, findQuote)
router.get('/notifications', cliente, listNotifications)

// Activos e infraestructura (cliente)
router.get('/assets', cliente, listAssets)
router.get('/assets/:id', cliente, findAsset)
router.post('/wifi-networks/:id/reveal', portalUser, revealWifiPassword)

export default router
