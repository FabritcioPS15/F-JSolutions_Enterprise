'use client'

import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const AUTO_MS = 6000

export function SolutionsCarousel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  const scrollByCard = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const amount = card ? card.offsetWidth + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  // Auto-avance cada 6s; regresa al inicio al llegar al final. Solo en móvil/tablet.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const id = window.setInterval(() => {
      if (el.scrollWidth <= el.clientWidth + 8) return // grid de desktop
      const max = el.scrollWidth - el.clientWidth
      if (el.scrollLeft >= max - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' })
        return
      }
      const card = el.firstElementChild as HTMLElement | null
      const step = (card?.offsetWidth ?? el.clientWidth * 0.8) + 20 // tarjeta + gap
      el.scrollBy({ left: step, behavior: 'smooth' })
    }, AUTO_MS)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="relative mt-10">
      <div
        ref={ref}
        className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0"
      >
        {children}
      </div>

      {/* Flechas: solo en vista móvil/tablet */}
      <button
        type="button"
        onClick={() => scrollByCard(-1)}
        aria-label="Soluciones anteriores"
        className="absolute -left-1 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-card text-foreground shadow-md transition hover:border-[#1769AA]/50 hover:text-blue-ink md:hidden"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => scrollByCard(1)}
        aria-label="Soluciones siguientes"
        className="absolute -right-1 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-card text-foreground shadow-md transition hover:border-[#1769AA]/50 hover:text-blue-ink md:hidden"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  )
}
