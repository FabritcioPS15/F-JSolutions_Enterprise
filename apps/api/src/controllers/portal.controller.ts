import { Request, Response, NextFunction } from 'express'
import { portalService } from '../services/portal.service'
import { sendSuccess } from '../utils/response'

const userId = (req: Request) => req.auth?.user.id ?? ''

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const me = await portalService.me(userId(req))
    return sendSuccess(res, me)
  } catch (err) { next(err) }
}

export const getSummary = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const summary = await portalService.summary(userId(req))
    return sendSuccess(res, summary)
  } catch (err) { next(err) }
}

export const listRequests = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const requests = await portalService.listRequests(userId(req))
    return sendSuccess(res, requests)
  } catch (err) { next(err) }
}

export const findRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const request = await portalService.findRequest(userId(req), req.params.id)
    return sendSuccess(res, request)
  } catch (err) { next(err) }
}

export const createRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const request = await portalService.createRequest(userId(req), req.body)
    return sendSuccess(res, request, 'Solicitud registrada.', 201)
  } catch (err) { next(err) }
}

export const listProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projects = await portalService.listProjects(userId(req))
    return sendSuccess(res, projects)
  } catch (err) { next(err) }
}

export const listQuotes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const quotes = await portalService.listQuotes(userId(req))
    return sendSuccess(res, quotes)
  } catch (err) { next(err) }
}

export const findQuote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const quote = await portalService.findQuote(userId(req), req.params.id)
    return sendSuccess(res, quote)
  } catch (err) { next(err) }
}

export const listNotifications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const notifications = await portalService.listNotifications(userId(req))
    return sendSuccess(res, notifications)
  } catch (err) { next(err) }
}

export const listAdminClients = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const clients = await portalService.listAdminClients(userId(req))
    return sendSuccess(res, clients)
  } catch (err) { next(err) }
}

export const getAdminClient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const client = await portalService.getAdminClient(userId(req), req.params.clientId)
    return sendSuccess(res, client)
  } catch (err) { next(err) }
}

export const getAdminOverview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const overview = await portalService.adminOverview(userId(req))
    return sendSuccess(res, overview)
  } catch (err) { next(err) }
}

export const listAdminUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await portalService.listAdminUsers(userId(req))
    return sendSuccess(res, users)
  } catch (err) { next(err) }
}

export const createAdminUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await portalService.createAdminUser(userId(req), req.body)
    return sendSuccess(res, user, 'Usuario creado.', 201)
  } catch (err) { next(err) }
}

export const listAdminRequests = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const requests = await portalService.adminRequests(userId(req))
    return sendSuccess(res, requests)
  } catch (err) { next(err) }
}

export const listAdminQuotes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const quotes = await portalService.adminQuotes(userId(req))
    return sendSuccess(res, quotes)
  } catch (err) { next(err) }
}

export const listAdminProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projects = await portalService.adminProjects(userId(req))
    return sendSuccess(res, projects)
  } catch (err) { next(err) }
}
