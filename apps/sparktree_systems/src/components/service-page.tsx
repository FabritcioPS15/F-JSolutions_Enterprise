'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Boxes,
  Check,
  Code2,
  Headset,
  Laptop,
  Mail,
  MonitorCog,
  Network,
  Phone,
  Printer,
  Server,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { EnhancedHeader } from '@/components/layout/enhanced-header'
import { MediaBand } from '@/components/sections/media-band'
import { ServiceQuoteForm } from '@/components/sections/service-quote-form'
import { QuoteHero, ServiceHero, SoftwareHero } from '@/components/heroes'
import { HeroGifVisual } from '@/components/heroes/hero-gif'
import { getServicesByCategory, type ServiceDefinition } from '@/lib/services'
import { storeUrl } from '@/lib/store-url'

type ServicePageProps = {
  kind: 'cotizador' | 'soporte' | 'sistemas' | 'infraestructura'
  softwareServices?: ServiceDefinition[]
  infrastructureServices?: ServiceDefinition[]
}

const content = {
  cotizador: {
    eyebrow: 'Cotización personalizada',
    title: 'La tecnología correcta empieza con una buena recomendación.',
    description:
      'Cuéntanos qué necesitas y recibe una propuesta clara para tu PC, oficina o empresa. Evaluamos tu caso, el uso real y el presupuesto antes de recomendarte.',
    icon: MonitorCog,
    cta: 'Solicitar cotización',
    options: [
      'PC para gaming, estudio o trabajo',
      'Servidores y almacenamiento para empresas',
      'Equipamiento completo para oficinas',
      'Componentes y periféricos compatibles',
    ],
  },
  soporte: {
    eyebrow: 'Soporte TI',
    title: 'Tu operación no puede detenerse.',
    description:
      'Resolvemos incidencias, mantenemos tus equipos y construimos una infraestructura tecnológica segura para que puedas enfocarte en tu negocio.',
    icon: Headset,
    cta: 'Hablar con un especialista',
    options: [
      'Soporte remoto y atención en sitio',
      'Redes, Wi-Fi y cableado estructurado',
      'Mantenimiento de PCs, laptops y servidores',
      'Seguridad, respaldos y continuidad operativa',
    ],
  },
  sistemas: {
    eyebrow: 'Desarrollo de sistemas',
    title: 'Convertimos tus procesos en soluciones digitales.',
    description:
      'Diseñamos y desarrollamos páginas web y sistemas a medida para automatizar tareas, ordenar información y hacer crecer tu negocio sin depender de hojas de cálculo.',
    icon: Code2,
    cta: 'Cuéntanos tu proyecto',
    options: [
      'Páginas web, landing pages y tiendas online',
      'Sistemas web y plataformas internas',
      'Automatización de procesos y reportes',
      'Integración de inventario, ventas y facturación',
      'Mantenimiento y evolución de software',
    ],
  },
  infraestructura: {
    eyebrow: 'Infraestructura TI',
    title: 'La base tecnológica de tu empresa, bien construida.',
    description:
      'Diseñamos e implementamos redes, cableado estructurado, servidores y equipamiento para que tu operación tenga conectividad estable, orden y capacidad de crecer.',
    icon: Network,
    cta: 'Diseñar mi infraestructura',
    options: [
      'Redes y Wi-Fi para oficinas',
      'Cableado estructurado certificado',
      'Servidores, NAS y almacenamiento',
      'Equipamiento tecnológico empresarial',
      'Diagnóstico y rediseño de infraestructura',
    ],
  },
} as const

const supportServices = getServicesByCategory('Soporte TI')

const supportServiceIcons: Record<string, LucideIcon> = {
  'soporte-tecnico': Headset,
  'mantenimiento-de-equipos': Wrench,
  'instalacion-de-software': Laptop,
  'configuracion-de-impresoras': Printer,
  'soporte-empresarial': ShieldCheck,
}

const supportQuoteServices = supportServices.map(({ slug, title }) => ({ slug, title }))

export function ServicePage({
  kind,
  softwareServices: softwareFromApi,
  infrastructureServices: infrastructureFromApi,
}: ServicePageProps) {
  const item = content[kind]
  const Icon = item.icon
  const softwareServices =
    softwareFromApi ?? getServicesByCategory('Desarrollo de software')
  const infrastructureServices =
    infrastructureFromApi ?? getServicesByCategory('Infraestructura TI')

  return (
    <main className="min-h-screen bg-card text-foreground">
      <EnhancedHeader />

      {kind === 'sistemas' && (
        <SoftwareHero
          title={
            <>
              Convertimos tus procesos en{' '}
              <span className="text-blue-ink">soluciones digitales</span>.
            </>
          }
          description={item.description}
          primary={{ label: 'Cuéntanos tu proyecto', href: '#solicitud' }}
          secondary={{ label: 'Ver servicios TI', href: '/servicios' }}
          visual={
            <HeroGifVisual
              src="/automatizacion.gif"
              alt="Animación de flujos de trabajo y automatización de procesos."
            />
          }
        />
      )}

      {kind === 'sistemas' && (
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
                Servicios de desarrollo
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                ¿Qué sistema necesitas construir?
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Cada servicio tiene su propio alcance y forma de trabajo. Elige uno para ver qué
                incluye y cómo lo implementamos.
              </p>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {softwareServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/sistemas/${service.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-muted p-5 transition hover:border-[#1769AA]/30 hover:bg-card hover:shadow-lg hover:shadow-black/5"
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-card text-blue-ink shadow-sm transition group-hover:bg-[#1769AA] group-hover:text-white">
                    <Code2 className="size-4" />
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-foreground">{service.title}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-5 text-muted-foreground">{service.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-ink">
                    Conocer el servicio <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {kind === 'sistemas' && (
        <MediaBand
          eyebrow="Desarrollo por etapas"
          title="Sistemas que ordenan la operación, no que la complican."
          media={{
            type: 'gif',
            src: '/automatizacion.gif',
            alt: 'Animación de flujos de trabajo y automatización de procesos conectando aplicaciones y datos.',
          }}
          chips={['Diseño funcional', 'Desarrollo', 'Soporte evolutivo']}
          action={{ label: 'Cuéntanos tu proyecto', href: '#solicitud' }}
        />
      )}

      {kind === 'soporte' && (
        <ServiceHero
          eyebrow={item.eyebrow}
          backgroundImage="/images/heros/Soporteparaempresas.jpg"
          title={
            <>
              Tu operación <span className="text-blue-ink">no puede detenerse</span>.
            </>
          }
          description={item.description}
          primary={{ label: 'Armar mi cotización', href: '#cotizacion' }}
          secondary={{ label: 'Ver planes y cobertura', href: '/servicios' }}
          proof={['Soporte remoto y en sitio', 'Mantenimiento preventivo', 'Respuesta según SLA']}
          related={[
            { label: 'Soporte técnico', hint: 'Remoto y en sitio', href: '/servicios/soporte-tecnico', icon: <Headset className="size-3.5" /> },
            { label: 'Mantenimiento', hint: 'Preventivo y correctivo', href: '/servicios/mantenimiento-de-equipos', icon: <Wrench className="size-3.5" /> },
            { label: 'Redes y Wi-Fi', hint: 'Conectividad estable', href: '/servicios/redes-y-conectividad', icon: <Network className="size-3.5" /> },
            { label: 'Respaldos', hint: 'Continuidad operativa', href: '/servicios/implementacion-de-infraestructura', icon: <ShieldCheck className="size-3.5" /> },
          ]}
          visual={
            <HeroGifVisual
              src="/soporte-ti.gif"
              alt="Animación de un equipo de soporte técnico atendiendo incidencias."
            />
          }
        />
      )}

      {kind === 'soporte' && (
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
                Servicios de TI
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                ¿Qué necesitas resolver?
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Estos son nuestros servicios de soporte. Revisa el alcance de cada uno y agrega a la
                cotización los que tu empresa necesite.
              </p>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {supportServices.map((service) => {
                const ServiceIcon = supportServiceIcons[service.slug] ?? Headset
                return (
                  <Link
                    key={service.slug}
                    href={`/servicios/${service.slug}`}
                    className="group flex flex-col rounded-2xl border border-border bg-muted p-5 transition hover:border-[#1769AA]/30 hover:bg-card hover:shadow-lg hover:shadow-black/5"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-card text-blue-ink shadow-sm transition group-hover:bg-[#1769AA] group-hover:text-white">
                      <ServiceIcon className="size-4" />
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-foreground">{service.title}</h3>
                    <p className="mt-1.5 flex-1 text-xs leading-5 text-muted-foreground">{service.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-ink">
                      Conocer el servicio <ArrowRight className="size-3.5" />
                    </span>
                  </Link>
                )
              })}
              <Link
                href="/servicios#alquiler"
                className="group flex flex-col rounded-2xl border border-dashed border-input bg-muted p-5 transition hover:border-[#1769AA]/40 hover:bg-card"
              >
                <span className="flex items-center gap-2">
                  <span className="grid size-9 place-items-center rounded-xl bg-card text-blue-ink shadow-sm">
                    <Boxes className="size-4" />
                  </span>
                  <span className="rounded-full border border-input bg-card px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    En evaluación
                  </span>
                </span>
                <h3 className="mt-3 text-sm font-bold text-foreground">¿Alquiler de equipos?</h3>
                <p className="mt-1.5 flex-1 text-xs leading-5 text-muted-foreground">
                  Laptops, PCs y equipos de oficina por proyecto o evento. Aún no es un servicio
                  activo: cuéntanos tu caso y ayúdanos a decidir.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-ink">
                  Ver la propuesta <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {kind === 'soporte' && (
        <MediaBand
          eyebrow="Soporte remoto y en sitio"
          title="Resolvemos la incidencia hoy y dejamos registro para que no vuelva a repetirse."
          media={{
            type: 'gif',
            src: '/soporte-ti.gif',
            alt: 'Animación de un equipo de soporte técnico atendiendo incidencias de forma remota y en sitio.',
          }}
          chips={['Mesa de ayuda', 'Visitas programadas', 'SLA por escrito']}
          action={{ label: 'Armar mi cotización', href: '#cotizacion' }}
        />
      )}

      {kind === 'infraestructura' && (
        <>
          <ServiceHero
            eyebrow={item.eyebrow}
            title={
              <>
                Infraestructura TI que <span className="text-blue-ink">sostiene tu operación</span>.
              </>
            }
            description={item.description}
            primary={{ label: 'Diseñar mi infraestructura', href: '#solicitud' }}
            secondary={{ label: 'Ver soporte TI', href: '/soporte-ti' }}
            proof={['Redes y cableado estructurado', 'Servidores y almacenamiento', 'Instalación en sitio']}
            visual={
              <HeroGifVisual
                src="/redes.gif"
                alt="Animación de una red corporativa con servidores y equipos conectados."
              />
            }
          />

          <section className="border-b border-border bg-card">
            <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
              <div className="max-w-2xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
                  Servicios de infraestructura
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                  ¿Qué infraestructura necesitas implementar?
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Cada servicio tiene su propio alcance y forma de trabajo. Elige uno para ver qué
                  incluye y cómo lo implementamos.
                </p>
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {infrastructureServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/servicios/${service.slug}`}
                    className="group flex flex-col rounded-2xl border border-border bg-muted p-5 transition hover:border-[#1769AA]/30 hover:bg-card hover:shadow-lg hover:shadow-black/5"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-card text-blue-ink shadow-sm transition group-hover:bg-[#1769AA] group-hover:text-white">
                      <Network className="size-4" />
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-foreground">{service.title}</h3>
                    <p className="mt-1.5 flex-1 text-xs leading-5 text-muted-foreground">{service.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-ink">
                      Conocer el servicio <ArrowRight className="size-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <MediaBand
            eyebrow="Implementación"
            title="Redes y servidores instalados, probados y documentados."
            media={{
              type: 'gif',
              src: '/redes.gif',
              alt: 'Animación de una red corporativa con servidores, switches y cableado estructurado en operación.',
            }}
            chips={['Cableado estructurado', 'Racks y switches', 'Pruebas de estabilidad']}
            action={{ label: 'Solicitar diagnóstico', href: '#solicitud' }}
          />
        </>
      )}

      {kind === 'cotizador' && (
        <QuoteHero
          eyebrow={item.eyebrow}
          title={
            <>
              Tu próxima configuración, <span className="text-blue-ink">bien pensada</span>.
            </>
          }
          description={item.description}
          primaryLabel="Solicitar cotización"
          primaryHref="#solicitud"
          secondaryLabel="Ver productos"
          secondaryHref={storeUrl('/productos')}
        />
      )}

      {kind !== 'soporte' && (
      <section
        id="solicitud"
        className="mx-auto max-w-[1180px] scroll-mt-20 sm:scroll-mt-24 lg:scroll-mt-28 px-4 pb-14 pt-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
              Cuéntanos tu necesidad
            </p>
            <h2 className="mt-2 max-w-lg text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">
              ¿En qué podemos ayudarte?
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              Selecciona un punto de partida y un asesor se pondrá en contacto contigo para revisar
              el alcance, las alternativas y el siguiente paso.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                { icon: ShieldCheck, title: 'Asesoría real', copy: 'Te orientamos según tu contexto y presupuesto.' },
                { icon: Server, title: 'Soluciones escalables', copy: 'Pensadas para crecer contigo.' },
                { icon: Wrench, title: 'Acompañamiento', copy: 'Seguimos contigo después de la entrega.' },
              ].map((benefit) => (
                <li key={benefit.title} className="flex gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-tint-blue text-blue-ink">
                    <benefit.icon aria-hidden="true" className="size-4" />
                  </span>
                  <span>
                    <span className="block font-heading text-sm font-bold text-foreground">{benefit.title}</span>
                    <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">{benefit.copy}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="tel:+51999888777"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3.5 text-xs font-bold text-muted-foreground transition hover:border-[#1769AA]/40 hover:text-blue-ink"
              >
                <Phone aria-hidden="true" className="size-3.5" /> +51 999 888 777
              </a>
              <a
                href="mailto:ventas@fjsolutions.pe"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3.5 text-xs font-bold text-muted-foreground transition hover:border-[#1769AA]/40 hover:text-blue-ink"
              >
                <Mail aria-hidden="true" className="size-3.5" /> ventas@fjsolutions.pe
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-5 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.35)] sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-tint-blue text-blue-ink">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-foreground">{item.cta}</p>
                <p className="text-[11px] text-muted-foreground">Respuesta en menos de 24 horas hábiles.</p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              {item.options.map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-3.5 text-xs font-semibold text-foreground/85 transition hover:border-blue-ink/30 hover:bg-muted"
                >
                  <input type="checkbox" className="size-4 accent-[#1769AA]" />
                  {option}
                </label>
              ))}
            </div>

            <label className="mt-4 block text-xs font-semibold text-foreground">
              Cuéntanos brevemente
              <span className="ml-1 font-normal text-muted-foreground">(opcional)</span>
              <textarea
                className="mt-2 min-h-24 w-full resize-none rounded-xl border border-border px-3 py-2.5 text-sm font-normal outline-none transition placeholder:text-muted-foreground focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15"
                placeholder="Describe tu necesidad, cantidades o fecha requerida..."
              />
            </label>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Link
                href="/cotizador-servicios"
                className="group inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-4 text-sm font-bold text-white transition hover:bg-[#12568C]"
              >
                Continuar en el cotizador
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contacto"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-bold text-foreground transition hover:border-[#1769AA]/40 hover:text-blue-ink"
              >
                <Check aria-hidden="true" className="size-4" />
                Hablar con un asesor
              </Link>
            </div>
          </div>
        </div>
      </section>
      )}

      {kind === 'soporte' && <ServiceQuoteForm services={supportQuoteServices} />}

      <section className="border-y border-border bg-muted">
        <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-9 sm:grid-cols-3 sm:px-6">
          {[
            { icon: ShieldCheck, title: 'Asesoría real', copy: 'Te orientamos según tu contexto.' },
            { icon: Server, title: 'Soluciones escalables', copy: 'Pensadas para crecer contigo.' },
            { icon: Wrench, title: 'Acompañamiento', copy: 'Seguimos contigo después de la entrega.' },
          ].map((trust) => (
            <div key={trust.title} className="flex gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-card text-blue-ink shadow-sm">
                <trust.icon aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold">{trust.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{trust.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
