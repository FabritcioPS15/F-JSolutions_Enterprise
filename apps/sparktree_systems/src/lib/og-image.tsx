import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { SITE_NAME, SITE_URL } from './site'
import { OG_SIZE } from './social-image'

export { OG_SIZE } from './social-image'

const DOMAIN = SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, '')

let logoDataUrl: string | null = null

function getLogoDataUrl(): string | null {
  if (logoDataUrl !== null) return logoDataUrl || null
  try {
    const logoPath = path.join('public', 'brand', 'sparktree-systems-on-dark.png')
    const file = [
      path.join(process.cwd(), logoPath),
      path.join(process.cwd(), 'apps', 'sparktree_systems', logoPath),
    ].find(existsSync)
    if (!file) return null
    logoDataUrl = `data:image/png;base64,${readFileSync(file).toString('base64')}`
  } catch {
    logoDataUrl = ''
  }
  return logoDataUrl || null
}

type OgCardProps = {
  eyebrow?: string
  title: string
  subtitle?: string
}

export function ogImage({ eyebrow, title, subtitle }: OgCardProps) {
  const logo = getLogoDataUrl()

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #1e293b 100%)',
          padding: '64px 72px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -180,
            right: -140,
            width: 560,
            height: 560,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(100,116,139,0.28) 0%, rgba(100,116,139,0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -220,
            left: -120,
            width: 480,
            height: 480,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(51,65,85,0.35) 0%, rgba(51,65,85,0) 70%)',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} width={228} height={52} alt={SITE_NAME} />
          ) : (
            <div
              style={{
                display: 'flex',
                fontSize: 30,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
              }}
            >
              {SITE_NAME}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 980 }}>
          {eyebrow ? (
            <div
              style={{
                display: 'flex',
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#cbd5e1',
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 60 ? 52 : 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                display: 'flex',
                fontSize: 26,
                lineHeight: 1.35,
                color: '#cbd5e1',
                maxWidth: 900,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 24,
              fontWeight: 600,
              color: '#94a3b8',
            }}
          >
            {DOMAIN}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              border: '1px solid rgba(203,213,225,0.4)',
              borderRadius: 999,
              padding: '10px 22px',
              fontSize: 20,
              fontWeight: 700,
              color: '#cbd5e1',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: '#64748b',
              }}
            />
            Infraestructura · Soporte · Software
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  )
}
