'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileText,
  Globe,
  HardDrive,
  Headset,
  Server,
  ShieldCheck,
  Store,
  Ticket,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8'

const TRUST_ITEMS = [
  'Diagnóstico técnico sin costo',
  'Soporte remoto y en sitio',
  'Atención en Lima y todo el Perú',
  'Implementación por fases validadas',
  'Documentación técnica completa',
  'Garantía y soporte continuo',
]

type HeroSlide = {
  category: string
  icon: typeof Server
  phrase: string
  description: string
  href: string
  cta: string
  systemTitle: string
  systemSubtitle: string
  glow: string
}

const slides: HeroSlide[] = [
  {
    category: 'Infraestructura TI',
    icon: HardDrive,
    phrase: 'infraestructura que no falla.',
    description:
      'Servidores, redes, cableado estructurado y entornos cloud dimensionados para que tu operación nunca se detenga.',
    href: '/infraestructura-ti',
    cta: 'Conocer infraestructura',
    systemTitle: 'Sistema de gestión',
    systemSubtitle: 'Datos centralizados · Reportes en tiempo real',
    glow: 'rgba(51,65,85,0.35)',
  },
  {
    category: 'Servicios y soporte TI',
    icon: Headset,
    phrase: 'soporte que responde siempre.',
    description:
      'Mesa de ayuda, mantenimiento preventivo y administración de equipos con responsables definidos y tiempos de atención claros.',
    href: '/servicios',
    cta: 'Ver servicios de soporte',
    systemTitle: 'Mesa de ayuda',
    systemSubtitle: 'Tickets respondidos · Satisfacción medida',
    glow: 'rgba(71,85,105,0.35)',
  },
  {
    category: 'Seguridad tecnológica',
    icon: ShieldCheck,
    phrase: 'información protegida.',
    description:
      'Firewalls, control de accesos y respaldos verificables para que la información de tu empresa esté siempre a salvo.',
    href: '/servicios/soporte-empresarial',
    cta: 'Conocer seguridad',
    systemTitle: 'Copias de seguridad',
    systemSubtitle: 'Respaldos automáticos · Recuperación probada',
    glow: 'rgba(100,116,139,0.3)',
  },
  {
    category: 'Equipamiento empresarial',
    icon: Store,
    phrase: 'equipos listos para rendir.',
    description:
      'Computadoras, laptops, periféricos y equipos de red con asesoría técnica y cotización corporativa para tu equipo.',
    href: '/servicios/equipamiento-tecnologico-empresarial',
    cta: 'Ver equipamiento',
    systemTitle: 'Tienda corporativa',
    systemSubtitle: 'Cotizaciones centralizadas · Entrega e instalación',
    glow: 'rgba(71,85,105,0.35)',
  },
  {
    category: 'Soluciones digitales',
    icon: Globe,
    phrase: 'presencia digital que vende.',
    description:
      'Páginas web, tiendas virtuales y sistemas a medida que convierten visitantes en clientes y ordenan tu operación.',
    href: '/servicios',
    cta: 'Explorar soluciones',
    systemTitle: 'Sistema web a medida',
    systemSubtitle: 'Desarrollo por fases · Portal de clientes',
    glow: 'rgba(100,116,139,0.35)',
  },
]

function BrowserMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#1e293b]/95 shadow-[0_40px_90px_-40px_rgba(2,6,23,0.95)] backdrop-blur">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#FF5F57]/80" />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]/80" />
          <span className="size-2.5 rounded-full bg-[#28C840]/80" />
        </div>
        <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 text-center text-[10px] font-medium text-[#94a3b8]">
          www.tuempresa.pe
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="h-2.5 w-28 rounded-full bg-gradient-to-r from-[#cbd5e1] to-[#64748b]" />
            <div className="h-2 w-20 rounded-full bg-white/15" />
          </div>
          <div className="h-7 w-20 rounded-lg bg-gradient-to-r from-[#334155] to-[#64748b]" />
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]"
            >
              <div
                className={`h-10 ${['bg-gradient-to-br from-[#334155]/60 to-[#64748b]/40', 'bg-gradient-to-br from-[#475569]/60 to-[#cbd5e1]/40', 'bg-gradient-to-br from-[#64748b]/50 to-[#475569]/50', 'bg-gradient-to-br from-[#334155]/60 to-[#94a3b8]/40'][i]
                  }`}
              />
              <div className="space-y-1.5 p-2">
                <div className="h-1.5 w-4/5 rounded-full bg-white/20" />
                <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
                <div className="mt-1.5 h-3 w-8 rounded-md bg-[#64748b]/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PortalMockup() {
  const rows = [
    { icon: Ticket, label: 'SOL-00042 · Soporte web', state: 'Respondida', tone: 'bg-slate-400/15 text-slate-300' },
    { icon: FileText, label: 'COT-00118 · Tienda virtual', state: 'Aprobada', tone: 'bg-emerald-400/15 text-emerald-300' },
    { icon: Server, label: 'ERP · Gestión interna', state: 'Activo', tone: 'bg-[#64748b]/15 text-[#cbd5e1]' },
  ]
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#1e293b]/95 shadow-[0_40px_90px_-40px_rgba(2,6,23,0.95)] backdrop-blur">
      <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
        <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-[#334155] to-[#475569]">
          <AppWindow className="size-3.5 text-white" />
        </span>
        <div>
          <p className="text-[11px] font-bold text-white">Portal de clientes</p>
          <p className="text-[9px] text-[#94a3b8]">portal.tuempresa.pe</p>
        </div>
        <span className="ml-auto rounded-full bg-emerald-400/15 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
          En línea
        </span>
      </div>
      <div className="space-y-2 p-3">
        {rows.map((row) => {
          const Icon = row.icon
          return (
            <div
              key={row.label}
              className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#64748b]/12 text-[#cbd5e1]">
                <Icon className="size-3.5" />
              </span>
              <span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-white">
                {row.label}
              </span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold ${row.tone}`}>
                {row.state}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function SystemMockup({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-[#1e293b]/95 px-4 py-3 shadow-[0_30px_70px_-35px_rgba(2,6,23,0.95)] backdrop-blur">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#64748b] to-[#475569]">
        <Code2 className="size-4 text-white" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-bold text-white">{title}</p>
        <p className="text-[10px] text-[#94a3b8]">{subtitle}</p>
      </div>
      <div className="flex -space-x-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="grid size-6 place-items-center rounded-full border-2 border-[#1e293b] bg-gradient-to-br from-[#334155] to-[#64748b] text-[8px] font-bold text-white"
          >
            {['JP', 'MR', 'SL'][i]}
          </span>
        ))}
      </div>
    </div>
  )
}

function CompactHeroVisual({ slide }: { slide: HeroSlide }) {
  const Icon = slide.icon
  return (
    <div aria-hidden="true" className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-1.5 shadow-[0_28px_70px_-42px_rgba(0,0,0,0.8)] lg:hidden">
      <div className="relative overflow-hidden rounded-[1.35rem] border border-white/[0.06] bg-[#1e293b]/90 px-4 py-4 sm:px-5">
        <div className="absolute -right-12 -top-16 size-44 rounded-full opacity-30 blur-[55px]" style={{ backgroundColor: slide.glow }} />
        <div className="relative flex items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
          <div className="flex min-w-0 items-center gap-2.5"><span className="grid size-8 shrink-0 place-items-center rounded-xl border border-[#cbd5e1]/15 bg-[#64748b]/10 text-[#cbd5e1]"><Icon className="size-4" strokeWidth={1.7} /></span><div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#94a3b8]">Panel de soluciones</p><p className="truncate text-xs font-bold text-white">{slide.systemTitle}</p></div></div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/15 bg-emerald-300/[0.07] px-2.5 py-1 text-[9px] font-semibold text-emerald-200"><span className="size-1.5 rounded-full bg-emerald-300" />Activo</span>
        </div>
        <div className="relative grid grid-cols-[1fr_auto] items-end gap-4 pt-4">
          <div><p className="text-[10px] text-[#94a3b8]">{slide.systemSubtitle}</p><div className="mt-3 flex h-11 items-end gap-1.5" aria-hidden="true">{[36, 55, 42, 72, 49, 86, 61, 95, 70, 100, 77, 91, 57, 78, 48, 69, 88, 62].map((height, index) => <span key={index} className="min-w-1 flex-1 rounded-t-sm bg-gradient-to-t from-[#334155]/40 to-[#cbd5e1]/90" style={{ height: `${height}%`, opacity: 0.45 + (index % 4) * 0.12 }} />)}</div></div>
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.035] px-3 py-2"><span className="grid size-6 place-items-center rounded-lg bg-[#64748b]/10 text-[#cbd5e1]"><Check className="size-3" strokeWidth={2.5} /></span><div><p className="text-[9px] text-[#94a3b8]">Operación</p><p className="text-[10px] font-bold text-white">Protegida</p></div></div>
        </div>
      </div>
    </div>
  )
}

export function ExecutiveHero() {
  const [slideIndex, setSlideIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const activeIndex = slideIndex % slides.length
  const slide = slides[activeIndex]

  const goTo = useCallback((index: number) => {
    setSlideIndex((index + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setSlideIndex((current) => (current + 1) % slides.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [isPaused])

  return (
    <section id="inicio" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocus={() => setIsPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false) }} className="hero-viewport relative isolate overflow-hidden bg-[#0f172a] text-white">
      {/* Fondo: gradientes y retícula */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(70%_90%_at_80%_45%,#334155_0%,#0f172a_55%,#0f172a_100%)]" />
        <div className="hero-grid absolute inset-x-0 top-0 h-[520px] opacity-25" />
        <div className="hero-float-soft absolute -right-40 -top-40 size-[620px] rounded-full bg-[#334155]/20 blur-[130px]" />
        <div className="hero-float absolute -left-32 top-1/3 size-[360px] rounded-full bg-[#64748b]/10 blur-[110px]" />
        <div
          className="absolute right-[8%] top-[30%] size-[420px] rounded-full blur-[140px] transition-colors duration-1000"
          style={{ backgroundColor: slide.glow, opacity: 0.5 }}
        />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0f172a]/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0f172a] to-transparent" />
      </div>

      <div className={`${CONTAINER} flex flex-1 flex-col justify-center py-8 sm:py-12 lg:py-16`}>
        <div className="grid items-center gap-2 sm:gap-4 lg:grid-cols-[1fr_0.96fr] lg:gap-14">
          <div className="max-w-[660px]">
            <div key={activeIndex} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
              <h1 className="max-w-[18ch] text-balance font-heading text-[clamp(2.25rem,1.4rem+4vw,4.65rem)] font-bold leading-[0.99] tracking-[-0.055em] text-white">
                Impulsamos tu empresa con{' '}
                <span className="bg-gradient-to-r from-[#cbd5e1] via-[#94a3b8] to-[#64748b] bg-clip-text text-transparent">
                  {slide.phrase}
                </span>
              </h1>

              <p className="mt-5 max-w-[48ch] text-[0.94rem] leading-[1.7] text-[#cbd5e1] sm:mt-6 sm:text-base lg:text-[1.08rem]">
                {slide.description}
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3 min-[440px]:flex-row min-[440px]:flex-wrap min-[440px]:items-center sm:mt-8">
                <Link
                  href="/contacto"
                  className="group inline-flex h-12 items-center justify-between gap-5 rounded-full border border-white/10 bg-gradient-to-r from-[#334155] to-[#475569] py-1 pl-5 pr-1 text-sm font-bold text-white shadow-[0_18px_42px_-25px_rgba(100,116,139,0.8),inset_0_1px_0_rgba(255,255,255,0.24)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:from-[#1e293b] hover:to-[#64748b] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cbd5e1]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] min-[440px]:justify-center min-[440px]:gap-2 min-[440px]:px-5 motion-reduce:transition-none"
                >
                  Solicitar asesoría
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15"><ArrowRight aria-hidden="true" className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5" /></span>
                </Link>
                <Link
                  href={slide.href}
                  className="group inline-flex h-12 items-center justify-between gap-5 rounded-full border border-white/15 bg-white/[0.045] py-1 pl-5 pr-1 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] min-[440px]:justify-center min-[440px]:gap-2 min-[440px]:px-5 motion-reduce:transition-none"
                >
                  {slide.cta}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.07]"><ArrowUpRight aria-hidden="true" className="size-4 text-[#cbd5e1] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px" /></span>
                </Link>
              </div>

            </div>

            <CompactHeroVisual slide={slide} />

            <div className="mt-6 grid max-w-xl grid-cols-1 gap-x-4 gap-y-2.5 text-[11px] font-medium text-[#cbd5e1] min-[420px]:grid-cols-2 sm:mt-8 sm:grid-cols-3">
              {TRUST_ITEMS.slice(0, 3).map((item) => <span key={item} className="flex items-center gap-2"><span className="grid size-4 shrink-0 place-items-center rounded-full bg-[#64748b]/15 text-[#cbd5e1]"><Check className="size-2.5" strokeWidth={3} /></span>{item}</span>)}
            </div>

            {/* Controles del carrusel */}
            <div className="mt-6 flex items-center gap-3 sm:mt-7">
              <div className="flex items-center gap-2.5" role="tablist" aria-label="Categorías de servicio">
                {slides.map((item, index) => (
                  <button
                    key={item.category}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Ver ${item.category}`}
                    onClick={() => goTo(index)}
                    className={cn(
                      'relative flex h-11 items-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] after:absolute after:left-1/2 after:top-1/2 after:h-1.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:transition-all after:duration-500 after:content-[""]',
                      index === activeIndex ? 'w-10 after:w-8 after:bg-[#cbd5e1]' : 'w-6 after:w-3 after:bg-white/25 hover:after:bg-white/45'
                    )}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Anterior"
                  className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.035] text-white/70 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-white/25 hover:bg-white/[0.08] hover:text-white active:scale-95"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Siguiente"
                  className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.035] text-white/70 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-white/25 hover:bg-white/[0.08] hover:text-white active:scale-95"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
              <span className="text-[11px] font-semibold tabular-nums text-[#94a3b8]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Composición de productos digitales (desktop) */}
          <div className="relative hidden min-h-[520px] lg:block" aria-hidden="true">
            <div className="absolute inset-4 rounded-[2.5rem] border border-white/[0.07] bg-gradient-to-br from-white/[0.08] to-white/[0.015] shadow-[0_40px_100px_-45px_rgba(0,0,0,0.9)]" />
            <div className="absolute right-[8%] top-[8%] size-[360px] rounded-full blur-[100px] transition-colors duration-700" style={{ backgroundColor: slide.glow, opacity: 0.45 }} />
            <div key={activeIndex} className="relative z-10 flex min-h-[520px] flex-col justify-center px-8 py-12 animate-in fade-in slide-in-from-right-3 duration-500">
              <div className="mb-4 flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Soluciones para empresas</span><span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[9px] font-bold text-emerald-200">DISPONIBLE</span></div>
              <div className="relative mx-auto w-full max-w-[500px]">
                <div className="absolute -left-5 top-10 z-20 w-[52%] -rotate-3 drop-shadow-2xl"><BrowserMockup /></div>
                <div className="ml-auto w-[78%] rotate-2 drop-shadow-2xl"><PortalMockup /></div>
                <div className="relative z-30 mt-[-4px] ml-auto w-[70%] -rotate-1"><SystemMockup title={slide.systemTitle} subtitle={slide.systemSubtitle} /></div>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5"><p className="text-xs text-[#94a3b8]">Tecnología que impulsa tu operación</p><span className="text-xs font-bold tracking-widest text-[#cbd5e1]">{String(activeIndex + 1).padStart(2, '0')} <span className="text-white/30">/</span> 0{slides.length}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

