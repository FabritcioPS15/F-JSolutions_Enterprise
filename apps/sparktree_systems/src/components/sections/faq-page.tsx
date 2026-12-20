'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  FileQuestion,
  HelpCircle,
  Mail,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { EnhancedHeader } from '@/components/layout/enhanced-header'
import { EditorialHero } from '@/components/heroes'
import { HeroAction } from '@/components/heroes/hero-primitives'
import { MediaBand } from '@/components/sections/media-band'
import { FaqAccordion } from '@/components/ui/faq-accordion'
import { EMPRESA } from '@/lib/constants'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8'

import { faqPageItems, type FaqCategory } from '@/lib/faqs'

const categories = [
  { id: 'todas', label: 'Todas las preguntas' },
  { id: 'general', label: 'General y Empresa' },
  { id: 'soporte', label: 'Soporte TI y Redes' },
  { id: 'software', label: 'Desarrollo de Software' },
  { id: 'hardware', label: 'Suministro y Hardware' },
  { id: 'facturacion', label: 'Facturación y Pagos' },
]

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('todas')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredFaqs = useMemo(() => {
    return faqPageItems.filter((item) => {
      const matchesCategory = selectedCategory === 'todas' || item.category === selectedCategory
      const query = searchQuery.trim().toLowerCase()
      const matchesQuery =
        query === '' ||
        item.q.toLowerCase().includes(query) ||
        item.a.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query)
      return matchesCategory && matchesQuery
    })
  }, [selectedCategory, searchQuery])

  return (
    <div className="min-h-screen bg-card text-foreground selection:bg-[#1769AA]/15 selection:text-blue-ink">
      <EnhancedHeader />

      <main>
        {/* Hero Editorial */}
        <EditorialHero
          id="hero-faq"
          backgroundImage="/images/heros/Preguntasfrecuentes.jpg"
          title={
            <>
              Preguntas frecuentes y <span className="text-blue-ink">respuestas claras</span>
            </>
          }
          description="Resolvemos las dudas más comunes sobre nuestros servicios TI, metodología, condiciones comerciales, soporte técnico y garantías de suministro."
          meta={[
            'Sin costos ocultos',
            'Soporte remoto y en sitio',
            'Garantía directa de marca',
            'Facturación electrónica con RUC',
          ]}
          actions={
            <div className="flex flex-wrap items-center gap-3">
              <HeroAction href="/contacto" variant="primary">
                Consultar otra duda
              </HeroAction>
              <HeroAction href="/como-trabajamos" variant="secondary">
                Conocer metodología
              </HeroAction>
            </div>
          }
        />

        {/* Buscador de preguntas */}
        <section className="border-y border-border bg-muted py-8 sm:py-10" aria-label="Buscador de FAQs">
          <div className={CONTAINER}>
            <div className="mx-auto max-w-2xl text-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Escribe lo que necesitas saber (ej. SLA, SUNAT, garantía, visitas)..."
                  className="h-12 w-full rounded-2xl border border-input bg-card pl-12 pr-10 text-sm text-foreground shadow-xs outline-none transition placeholder:text-muted-foreground focus:border-[#1769AA] focus:ring-4 focus:ring-[#1769AA]/10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground"
                    aria-label="Limpiar búsqueda"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>

              {searchQuery && (
                <p className="mt-2.5 text-xs text-muted-foreground">
                  Mostrando {filteredFaqs.length} resultados para &quot;{searchQuery}&quot;
                </p>
              )}
            </div>

            {/* Categorías */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id as FaqCategory)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#1769AA] text-white shadow-sm'
                        : 'border border-border bg-card text-muted-foreground hover:border-input hover:bg-card'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <MediaBand
          eyebrow="Soporte y continuidad"
          title="Detrás de cada respuesta hay un proceso técnico y un responsable identificado."
          media={{
            type: 'gif',
            src: '/soporte-ti.animated.webp',
            alt: 'Animación de un equipo de soporte técnico brindando atención continua a empresas.',
          }}
          chips={['SLA definidos', 'Atención remota', 'Visitas en sitio']}
          action={{ label: 'Hablar con soporte', href: '/contacto' }}
        />

        {/* Listado de Acordeones */}
        <section className="py-12 sm:py-18" aria-label="Listado de preguntas frecuentes">
          <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
            {/* Control buttons */}
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <span className="text-xs font-semibold text-muted-foreground">
                {filteredFaqs.length} {filteredFaqs.length === 1 ? 'pregunta encontrada' : 'preguntas disponibles'}
              </span>
              <span className="text-xs font-medium text-muted-foreground">Una respuesta a la vez</span>
            </div>

            {/* Empty state */}
            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-input bg-muted py-16 text-center mt-6">
                <FileQuestion className="mx-auto size-10 text-muted-foreground" />
                <h3 className="mt-3 text-base font-semibold text-foreground">No encontramos preguntas con ese término</h3>
                <p className="mt-1 text-sm text-muted-foreground">Intenta con otra palabra clave o contáctanos directamente.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('todas')
                    setSearchQuery('')
                  }}
                  className="mt-4 rounded-lg bg-[#1769AA] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#12568C]"
                >
                  Ver todas las preguntas
                </button>
              </div>
            ) : (
              <FaqAccordion
                variant="search"
                className="mt-6"
                items={filteredFaqs.map((faq) => ({
                  question: faq.q,
                  answer: faq.a,
                  badge: faq.categoryLabel,
                }))}
              />
            )}
          </div>
        </section>

        {/* Tarjeta de ayuda directa */}
        <section className="border-t border-border bg-muted py-16" aria-label="Ayuda personalizada">
          <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
            <div className="rounded-3xl border border-brand-ink/30 bg-gradient-to-br from-white to-brand-soft p-8 shadow-sm sm:p-10">
              <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1769AA]/10 px-3 py-1 text-xs font-bold text-blue-ink">
                    <Sparkles className="size-3.5" />
                    ¿Tu duda no está en la lista?
                  </span>
                  <h2 className="mt-3 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    Habla directamente con nuestro equipo técnico
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    Escríbenos por WhatsApp o déjanos un mensaje. Te respondemos en menos de 2 horas en horario laboral.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`https://wa.me/${EMPRESA.telefono.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#1769AA] px-5 text-sm font-bold text-white transition hover:bg-[#12568C]"
                  >
                    <FaWhatsapp aria-hidden="true" className="size-4" />
                    WhatsApp directo
                  </Link>
                  <Link
                    href="/contacto"
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-input bg-card px-5 text-sm font-semibold text-foreground transition hover:bg-muted"
                  >
                    <Mail className="size-4" />
                    Formulario de contacto
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
