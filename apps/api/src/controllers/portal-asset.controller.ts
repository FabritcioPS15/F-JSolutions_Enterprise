import { NextFunction, Request, Response } from 'express'
import { portalAssetService } from '../services/portal-asset.service'
import { sendSuccess } from '../utils/response'

const userId = (req: Request) => req.auth?.user.id ?? ''

export const listAssets = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined
    const assets = await portalAssetService.listMine(userId(req), category)
    return sendSuccess(res, assets)
  } catch (err) {
    next(err)
  }
}

export const findAsset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const asset = await portalAssetService.findMine(userId(req), req.params.id)
    return sendSuccess(res, asset)
  } catch (err) {
    next(err)
  }
}

export const revealWifiPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await portalAssetService.revealWifiPassword(userId(req), req.params.id)
    res.setHeader('Cache-Control', 'no-store')
    return sendSuccess(res, result)
  } catch (err) {
    next(err)
  }
}

export const listAdminClientAssets = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const assets = await portalAssetService.listForAdminClient(userId(req), req.params.clientId)
    return sendSuccess(res, assets)
  } catch (err) {
    next(err)
  }
}

export const findAdminAsset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const asset = await portalAssetService.findForAdmin(userId(req), req.params.id)
    return sendSuccess(res, asset)
  } catch (err) {
    next(err)
  }
}

export const createAdminAsset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const asset = await portalAssetService.createForClient(
      userId(req),
      req.params.clientId,
      req.body
    )
    return sendSuccess(res, asset, 'Activo registrado.', 201)
  } catch (err) {
    next(err)
  }
}

export const updateAdminAsset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const asset = await portalAssetService.update(userId(req), req.params.id, req.body)
    return sendSuccess(res, asset, 'Activo actualizado.')
  } catch (err) {
    next(err)
  }
}

export const deleteAdminAsset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await portalAssetService.remove(userId(req), req.params.id)
    return sendSuccess(res, result, 'Activo eliminado.')
  } catch (err) {
    next(err)
  }
}

export const replaceAdminAssetPorts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ports = await portalAssetService.replacePorts(
      userId(req),
      req.params.id,
      req.body.ports
    )
    return sendSuccess(res, ports, 'Puertos guardados.')
  } catch (err) {
    next(err)
  }
}

export const createAdminWifiNetwork = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wifi = await portalAssetService.createWifiNetwork(userId(req), req.params.id, req.body)
    return sendSuccess(res, wifi, 'Red Wi-Fi registrada.', 201)
  } catch (err) {
    next(err)
  }
}

export const updateAdminWifiNetwork = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wifi = await portalAssetService.updateWifiNetwork(userId(req), req.params.id, req.body)
    return sendSuccess(res, wifi, 'Red Wi-Fi actualizada.')
  } catch (err) {
    next(err)
  }
}

export const deleteAdminWifiNetwork = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await portalAssetService.removeWifiNetwork(userId(req), req.params.id)
    return sendSuccess(res, result, 'Red Wi-Fi eliminada.')
  } catch (err) {
    next(err)
  }
}

export const createAdminAssetNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const note = await portalAssetService.createNote(userId(req), req.params.id, req.body)
    return sendSuccess(res, note, 'Nota agregada.', 201)
  } catch (err) {
    next(err)
  }
}

export const deleteAdminAssetNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await portalAssetService.removeNote(userId(req), req.params.id)
    return sendSuccess(res, result, 'Nota eliminada.')
  } catch (err) {
    next(err)
  }
}
