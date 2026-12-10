'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, ExternalLink, Globe2, GraduationCap, Server, Store, X } from 'lucide-react'
import { ECOSYSTEM_UNITS } from '@/lib/ecosystem'

const ecosystemIcons = {
  server: Server,
  globe: Globe2,
  academic: GraduationCap,
  store: Store,
} as const

export function EcosystemModalTrigger() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-ink transition hover:text-[#0F86B8]"
      >
        Conocer el ecosistema
        <ExternalLink className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ecosystem-modal-title"
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar modal del ecosistema"
              className="absolute right-4 top-4 grid size-8 place-items-center rounded-full border border-border bg-muted text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
            >
              <X className="size-4" />
            </button>
            <div className="p-6 sm:p-8">
              <h2 id="ecosystem-modal-title" className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                Ecosistema SparkTree
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Systems se conecta con las demás unidades del ecosistema para cubrir tecnología, software, formación y equipamiento.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {ECOSYSTEM_UNITS.map((unit) => {
                  const Icon = ecosystemIcons[unit.icon]
                  const isExternal = unit.href.startsWith('http')
                  return (
                    <a
                      key={unit.slug}
                      href={unit.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-3 rounded-xl border border-border bg-muted p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#1769AA]/35 hover:bg-card hover:shadow-md"
                    >
                      <span
                        className="grid size-10 shrink-0 place-items-center rounded-xl text-white transition-transform duration-200 group-hover:scale-105"
                        style={{ backgroundColor: unit.accent }}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold text-foreground">{unit.name}</h3>
                        <p className="text-[10.5px] font-semibold text-blue-ink">{unit.tagline}</p>
                      </div>
                      {isExternal ? (
                        <ExternalLink className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" />
                      ) : (
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" />
                      )}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
