'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'

const STORAGE_KEY = 'sparktree:engagement-popup'
const SCROLL_THRESHOLD = 0.75

function alreadyShown(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

/** Robotcito del popup: hace un guiño, parpadea y mueve la antena. */
function PopupRobot() {
  return (
    <svg
      viewBox="0 0 96 96"
      className="size-full text-white"
      fill="none"
      aria-hidden="true"
    >
      {/* Antena con luz parpadeante */}
      <g className="popup-robot-antenna" style={{ transformOrigin: '48px 24px' }}>
        <path d="M48 24V13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="48" cy="10" r="4" fill="currentColor" className="popup-robot-bulb" style={{ transformOrigin: '48px 10px' }} />
      </g>

      {/* Orejas laterales */}
      <rect x="6" y="38" width="10" height="20" rx="5" fill="currentColor" opacity="0.85" className="popup-robot-ear-left" style={{ transformOrigin: '11px 48px' }} />
      <rect x="80" y="38" width="10" height="20" rx="5" fill="currentColor" opacity="0.85" className="popup-robot-ear-right" style={{ transformOrigin: '85px 48px' }} />

      {/* Cabeza */}
      <rect x="18" y="22" width="60" height="54" rx="18" fill="currentColor" opacity="0.18" />
      <rect x="18" y="22" width="60" height="54" rx="18" stroke="currentColor" strokeWidth="3" />

      {/* Visor */}
      <rect x="28" y="34" width="40" height="26" rx="12" fill="currentColor" opacity="0.16" />
      <rect x="28" y="34" width="40" height="26" rx="12" stroke="currentColor" strokeWidth="2.5" />

      {/* Ojos: el derecho guiña, el izquierdo parpadea */}
      <ellipse cx="39" cy="47" rx="3.6" ry="4.6" fill="currentColor" className="popup-robot-eye-left" style={{ transformOrigin: '39px 47px' }} />
      <g className="popup-robot-wink" style={{ transformOrigin: '57px 49px' }}>
        <ellipse cx="57" cy="47" rx="3.6" ry="4.6" fill="currentColor" />
      </g>
      <path d="M53 49L57 51L61 49" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="popup-robot-smile" />

      {/* Mejillas */}
      <circle cx="30" cy="56" r="3" fill="currentColor" opacity="0.65" />
      <circle cx="66" cy="56" r="3" fill="currentColor" opacity="0.65" />
    </svg>
  )
}

export function EngagementPopup() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isExcluded =
    pathname.startsWith('/portal') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/registro')

  useEffect(() => {
    if (isExcluded || alreadyShown()) return

    let triggered = false
    const trigger = () => {
      if (triggered) return
      triggered = true
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // Sin sessionStorage: se muestra solo en esta vista.
      }
      setOpen(true)
    }

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable > 0 && window.scrollY / scrollable >= SCROLL_THRESHOLD) {
        trigger()
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isExcluded])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="engagement-popup-title"
      className="fixed inset-0 z-[85] grid place-items-center bg-[#0A1C2E]/60 p-4 backdrop-blur-[2px] animate-in fade-in duration-300"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-card p-6 text-center shadow-[0_40px_100px_-30px_rgba(10,28,46,0.7)] animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar"
          className="absolute right-3 top-3 grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>

        <span className="popup-robot-shell mx-auto grid size-20 place-items-center rounded-3xl bg-gradient-to-br from-[#1769AA] to-[#00B8D9] p-2 text-white shadow-[0_16px_36px_-16px_rgba(0,184,217,0.9)]">
          <PopupRobot />
        </span>

        <h2
          id="engagement-popup-title"
          className="mt-4 font-heading text-xl font-extrabold tracking-tight text-foreground"
        >
          ¿Te convencimos?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Si te gustó lo que viste, conversemos. Te ayudamos a elegir la
          solución correcta para tu empresa, sin compromiso.
        </p>

        <div className="mt-5 flex flex-col gap-2">
          <Link
            href="/contacto"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1769AA] to-[#0F86B8] px-5 text-sm font-extrabold text-white shadow-[0_16px_34px_-16px_rgba(23,105,170,0.9)] transition hover:-translate-y-0.5 hover:from-[#12568C] hover:to-[#00A9C7] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Quiero que me contacten
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex h-10 items-center justify-center rounded-xl text-xs font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Ahora no, gracias
          </button>
        </div>
      </div>
    </div>
  )
}
