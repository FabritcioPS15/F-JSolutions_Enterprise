'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowRight, MessageCircleHeart, X } from 'lucide-react'

const STORAGE_KEY = 'sparktree:engagement-popup'
const SCROLL_THRESHOLD = 0.6
const TIME_THRESHOLD_MS = 30_000

function alreadyShown(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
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

    const timer = setTimeout(trigger, TIME_THRESHOLD_MS)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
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

        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#1769AA] to-[#00B8D9] text-white shadow-[0_16px_36px_-16px_rgba(0,184,217,0.9)]">
          <MessageCircleHeart className="size-7" />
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
