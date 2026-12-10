'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ArrowRight, Check, Headset, Server, Wifi } from 'lucide-react'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8'

const TRUST_ITEMS = [
  'Diagnóstico técnico sin costo',
  'Soporte remoto y en sitio',
  'Atención en Lima y todo el Perú',
  'Implementación por fases validadas',
  'Documentación técnica completa',
  'Garantía y soporte continuo',
]

const operationRows = [
  { icon: Server, label: 'Servidores', detail: 'Nodos y respaldos', state: 'Operativo' },
  { icon: Wifi, label: 'Redes', detail: 'Wi-Fi y switches', state: 'Monitoreado' },
  { icon: Headset, label: 'Soporte', detail: 'Mesa de ayuda', state: 'En línea' },
]

function TypingText({ texts }: { texts: string[] }) {
  const [textIndex, setTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const currentText = texts[textIndex]
    const typingSpeed = 50
    const deletingSpeed = 30
    const pauseDuration = 2000

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, pauseDuration)
      return () => clearTimeout(pauseTimer)
    }

    if (isDeleting) {
      if (displayText.length > 0) {
        const deleteTimer = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, deletingSpeed)
        return () => clearTimeout(deleteTimer)
      } else {
        setIsDeleting(false)
        setTextIndex((prev) => (prev + 1) % texts.length)
      }
    } else {
      if (displayText.length < currentText.length) {
        const typeTimer = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1))
        }, typingSpeed)
        return () => clearTimeout(typeTimer)
      } else {
        setIsPaused(true)
      }
    }
  }, [displayText, isDeleting, isPaused, textIndex, texts])

  return (
    <span className="inline-flex min-h-5 items-center gap-2">
      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[#00B8D9]/20 text-[#75D7E8]">
        <Check aria-hidden="true" className="size-2.5" strokeWidth={3} />
      </span>
      <span className="leading-snug">{displayText}</span>
      <span className="inline-block h-4 w-0.5 shrink-0 animate-pulse bg-[#75D7E8]" />
    </span>
  )
}

export function ExecutiveHero() {
  return (
    <section id="inicio" className="hero-viewport relative isolate overflow-hidden bg-[#0A1C2E] text-white">
      {/* Fondo: imagen de inicio con overlay responsivo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/heros/InicioHeromejor.jpg"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center lg:object-right"
        />
        {/* Overlay móvil / tablet: protege lectura de ancho completo */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1C2E]/70 via-[#0A1C2E]/82 to-[#0A1C2E] lg:hidden" />
        {/* Overlay desktop: fuerte a la izquierda, deja ver la foto a la derecha */}
        <div className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#0A1C2E] lg:from-28% lg:via-[#0A1C2E]/80 lg:via-55% lg:to-[#0A1C2E]/15 lg:to-95%" />
        <div className="hero-grid absolute inset-x-0 top-0 h-[520px] opacity-25" />
        <div className="hero-float-soft absolute -right-40 -top-40 size-[620px] rounded-full bg-[#1769AA]/20 blur-[130px]" />
        <div className="hero-float absolute -left-32 top-1/3 size-[360px] rounded-full bg-[#00B8D9]/10 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0A1C2E]/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A1C2E] to-transparent" />
      </div>

      <div className={`${CONTAINER} flex flex-1 flex-col justify-between py-5 sm:py-7 lg:py-8`}>
        <div className="my-auto max-w-[660px]">
          <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9EE7F5] backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#00B8D9] shadow-[0_0_0_3px_rgba(0,184,217,0.22)]" />
            Infraestructura, soporte y software
          </div>

          <h1 className="hero-reveal hero-delay-1 mt-3 max-w-[18ch] text-balance font-heading text-[clamp(1.85rem,1.2rem+3.1vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.04em] text-white sm:mt-4">
            Impulsamos tu empresa con{' '}
            <span className="bg-gradient-to-r from-[#75D7E8] via-[#38CBE4] to-[#00B8D9] bg-clip-text text-transparent">
              tecnología inteligente.
            </span>
          </h1>

          <p className="hero-reveal hero-delay-2 mt-3 max-w-[54ch] text-[0.95rem] leading-[1.65] text-[#C8D8E6] sm:mt-4 sm:text-base lg:text-[1.08rem]">
            Diseñamos, implementamos y gestionamos soluciones tecnológicas que conectan, protegen y potencian
            las operaciones de tu negocio.
          </p>

          <div className="hero-reveal hero-delay-3 mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/contacto"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1769AA] to-[#0F86B8] px-6 text-sm font-bold text-white shadow-[0_18px_38px_-18px_rgba(0,184,217,0.65)] transition duration-300 hover:-translate-y-0.5 hover:from-[#12568C] hover:to-[#00A9C7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75D7E8]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1C2E] motion-reduce:transition-none sm:w-auto"
            >
              Solicitar asesoría
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/#soluciones"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-6 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1C2E] motion-reduce:transition-none sm:w-auto"
            >
              Explorar soluciones
              <ArrowRight aria-hidden="true" className="size-4 text-[#75D7E8] transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="hero-reveal hero-delay-4 mt-4 flex items-center text-[12px] font-medium text-[#B2C7DA] sm:mt-5">
            <TypingText texts={TRUST_ITEMS} />
          </div>
        </div>

        {/* Barra de estado operativo inferior (compacta en móvil, 3 columnas desde sm) */}
        <div className="hero-reveal hero-delay-4 mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-3 sm:gap-3 lg:mt-8 lg:max-w-[780px]">
          {operationRows.map((row) => {
            const Icon = row.icon
            return (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#0A1C2E]/65 px-3.5 py-2.5 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#00B8D9]/35 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#1769AA]/30 text-[#75D7E8]">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">{row.label}</p>
                    <p className="truncate text-[11px] text-[#9FB3C8]">{row.detail}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                  </span>
                  {row.state}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
