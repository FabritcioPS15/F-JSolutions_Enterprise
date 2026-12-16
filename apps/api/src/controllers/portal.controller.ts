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
