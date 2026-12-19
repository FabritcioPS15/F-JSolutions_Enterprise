import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'crypto'
import { env } from '../config/env'

const ENCRYPTION_ALGORITHM = 'aes-256-gcm'

function vaultKey(): Buffer {
  return createHash('sha256').update(env.PORTAL_SECRETS_KEY).digest()
}

export function encryptPortalSecret(plainText: string): string {
  const iv = randomBytes(12)
  const cipher = createCipheriv(ENCRYPTION_ALGORITHM, vaultKey(), iv)
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  return [iv, tag, encrypted].map((part) => part.toString('base64url')).join('.')
}

export function decryptPortalSecret(payload: string): string {
  const [ivPart, tagPart, dataPart] = payload.split('.')
  if (!ivPart || !tagPart || !dataPart) {
    throw new Error('Secreto del portal con formato inválido')
  }

  const decipher = createDecipheriv(
    ENCRYPTION_ALGORITHM,
    vaultKey(),
    Buffer.from(ivPart, 'base64url')
  )
  decipher.setAuthTag(Buffer.from(tagPart, 'base64url'))
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(dataPart, 'base64url')),
    decipher.final(),
  ])
  return decrypted.toString('utf8')
}
