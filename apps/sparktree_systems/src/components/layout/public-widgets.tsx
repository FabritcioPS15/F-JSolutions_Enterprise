'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

const CookieConsent = dynamic(() => import('./cookie-consent').then(m => m.CookieConsent), { ssr: false })
const EngagementPopup = dynamic(() => import('./engagement-popup').then(m => m.EngagementPopup), { ssr: false })
const RobotAssistant = dynamic(
  () => import('../robot-assistant/robot-assistant').then(m => m.RobotAssistant),
  { ssr: false }
)

export function PublicWidgets({ services }: ComponentProps<typeof RobotAssistant>) {
  const pathname = usePathname()
  if (/^\/(portal|login|registro)(\/|$)/.test(pathname)) return null

  return (
    <>
      <CookieConsent />
      <EngagementPopup />
      <RobotAssistant services={services} />
    </>
  )
}
