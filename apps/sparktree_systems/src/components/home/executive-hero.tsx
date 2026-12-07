'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import {
  Activity,
  ArrowRight,
  Check,
  Database,
  HardDrive,
  Headset,
  Network,
  Server,
  ShieldCheck,
  Wifi,
} from 'lucide-react'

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
    <span className="inline-flex items-center gap-1.5">
      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[#00B8D9]/15 text-[#75D7E8]">
        <Check aria-hidden="true" className="size-2.5" strokeWidth={3} />
      </span>
      <span>{displayText}</span>
      <span className="inline-block w-0.5 h-4 bg-[#75D7E8] animate-pulse" />
    </span>
  )
}

export function ExecutiveHero() {
  return (
    <section id="inicio" className="hero-viewport relative isolate overflow-hidden bg-[#0A1C2E] text-white">
      {/* Fondo: imagen de inicio con overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/heros/InicioHeromejor.jpg')] bg-cover bg-[right_10%_center] sm:bg-[length:100%_120%] sm:bg-center sm:bg-no-repeat sm:bg-[center_30%] lg:bg-cover lg:bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1C2E] from-32% via-[#0A1C2E]/75 via-55% to-[#0A1C2E]/15 to-95%" />
        <div className="hero-grid absolute inset-x-0 top-0 h-[520px] opacity-30" />
        <div className="absolute -right-40 -top-40 size-[620px] rounded-full bg-[#1769AA]/20 blur-[130px]" />
        <div className="absolute -left-32 top-1/3 size-[360px] rounded-full bg-[#00B8D9]/10 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0A1C2E]/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A1C2E] to-transparent" />
      </div>

      <div className={`${CONTAINER} flex flex-1 items-center py-10 sm:py-14 lg:py-16`}>
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10 xl:gap-16">
          {/* Columna izquierda */}
          <div className="min-w-0 max-w-[700px]">


            <h1 className="hero-reveal hero-delay-1 mt-5 max-w-[19ch] text-balance font-heading text-[clamp(2.4rem,1.3rem+3.2vw,4.2rem)] font-bold leading-[1.04] tracking-[-0.04em] text-white">
              Impulsamos tu empresa con{' '}
              <span className="bg-gradient-to-r from-[#75D7E8] via-[#38CBE4] to-[#00B8D9] bg-clip-text text-transparent">
                tecnología inteligente.
              </span>
            </h1>

            <p className="hero-reveal hero-delay-2 mt-5 max-w-[56ch] text-[clamp(0.98rem,0.94rem+0.3vw,1.14rem)] leading-[1.7] text-[#B9CBDA]">
              Diseñamos, implementamos y gestionamos soluciones tecnológicas que conectan, protegen y potencian
              las operaciones de tu negocio.
            </p>

            <div className="hero-reveal hero-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/contacto"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1769AA] to-[#0F86B8] px-6 text-sm font-bold text-white shadow-[0_18px_38px_-18px_rgba(0,184,217,0.65)] transition duration-300 hover:-translate-y-0.5 hover:from-[#12568C] hover:to-[#00A9C7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75D7E8]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1C2E] motion-reduce:transition-none sm:w-auto"
              >
                Solicitar asesoría
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/#soluciones"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/18 bg-white/[0.05] px-6 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1C2E] motion-reduce:transition-none sm:w-auto"
              >
                Explorar soluciones
                <ArrowRight aria-hidden="true" className="size-4 text-[#75D7E8] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="hero-reveal hero-delay-4 mt-8 flex items-center gap-1.5 text-[12px] font-medium text-[#9FB3C8]">
              <TypingText texts={TRUST_ITEMS} />
            </div>
          </div>

          {/* Columna derecha: composición de infraestructura */}
          <div className="hero-reveal hero-delay-2 relative min-w-0">
            <HeroInfrastructureVisual />
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroInfrastructureVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pt-6 sm:pt-10 lg:max-w-none">
      {/* Conexiones y nodos detrás del panel */}
      <svg
        viewBox="0 0 560 520"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full text-[#75D7E8]"
      >
        <defs>
          <radialGradient id="hero-node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00B8D9" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00B8D9" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M64 96 C 150 70, 250 60, 336 92" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.4" className="hero-dash" />
        <path d="M56 300 C 130 296, 190 250, 268 232" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.4" className="hero-dash" />
        <path d="M498 148 C 448 190, 430 228, 428 268" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.4" className="hero-dash" />
        <path d="M500 402 C 452 396, 420 380, 396 352" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.4" className="hero-dash" />
        <circle cx="64" cy="96" r="20" fill="url(#hero-node-glow)" className="hero-pulse" />
        <circle cx="64" cy="96" r="3.5" fill="#75D7E8" />
        <circle cx="56" cy="300" r="16" fill="url(#hero-node-glow)" className="hero-pulse" />
        <circle cx="56" cy="300" r="3" fill="#75D7E8" />
        <circle cx="500" cy="402" r="18" fill="url(#hero-node-glow)" className="hero-pulse" />
        <circle cx="500" cy="402" r="3" fill="#75D7E8" />
        <circle cx="498" cy="148" r="12" fill="url(#hero-node-glow)" className="hero-pulse" />
        <circle cx="498" cy="148" r="2.5" fill="#75D7E8" />
      </svg>

      <div className="relative [transform:perspective(1400px)_rotateY(-4deg)_rotateX(1.5deg)] motion-reduce:[transform:none]">
      </div>
    </div>
  )
}
