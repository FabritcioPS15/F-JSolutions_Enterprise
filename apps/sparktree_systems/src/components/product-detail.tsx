import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  GraduationCap,
  School,
  ShieldCheck,
  FileCheck,
  Rocket,
  Bot,
  UtensilsCrossed,
  Search,
  Users,
  TrendingUp,
} from 'lucide-react'
import { EnhancedHeader } from '@/components/layout/enhanced-header'
import { Breadcrumbs } from '@/components/layout/breadcrumbs'
import { HERO_BODY } from '@/components/heroes/hero-primitives'
import { FaqAccordion } from '@/components/ui/faq-accordion'
import { Reveal } from '@/components/home/reveal'
import { showcaseProducts } from '@/lib/showcase'
import { SITE_NAME, SITE_URL } from '@/lib/site'

const icons = {
  inventory: Boxes,
  crm: Bot,
  academy: GraduationCap,
  restaurant: UtensilsCrossed,
  school: School,
} as const

const useCaseIcons = [Search, Users, TrendingUp] as const

const productBenefits = [
  {
    icon: Rocket,
    title: 'Implementación guiada',
    copy: 'Te acompañamos en la puesta en marcha para que el sistema quede operando desde el primer día.',
  },
  {
    icon: GraduationCap,
    title: 'Capacitación incluida',
    copy: 'Entrenamos a tu equipo para que aprovechen todas las funciones sin depender de nosotros.',
  },
  {
    icon: ShieldCheck,
    title: 'Soporte post-venta',
    copy: 'Acompañamiento y mantenimiento después de la entrega para que todo siga funcionando.',
  },
  {
    icon: FileCheck,
    title: 'Ajustable a tu operación',
    copy: 'Cada producto se adapta a los procesos reales de tu empresa, no al revés.',
  },
]

type Product = (typeof showcaseProducts)[number]

export function ProductDetail({ product }: { product: Product }) {
  const Icon = icons[product.icon]
  const related = showcaseProducts.filter((item) => item.slug !== product.slug)
  const productUrl = `${SITE_URL}/productos/${product.slug}`

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    url: productUrl,
    image: `${SITE_URL}/images/productos/${product.slug}.svg`,
    brand: { '@type': 'Brand', name: SITE_NAME },
    category: product.category,
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Productos', item: `${SITE_URL}/productos` },
      { '@type': 'ListItem', position: 3, name: product.name, item: productUrl },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: product.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  return (
    <main className="min-h-screen bg-card text-foreground">
      <EnhancedHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />

      <Breadcrumbs
        items={[
          { label: 'Inicio', href: '/' },
          { label: 'Productos', href: '/productos' },
          { label: product.name, current: true },
        ]}
      />

      {/* ─── Hero del producto ─── */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-muted via-white to-brand-soft">
        <div className="pointer-events-none absolute -right-32 -top-24 size-96 rounded-full bg-[#334155]/10 blur-3xl" />
        <Reveal>
        <div className={`relative mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:px-8 ${HERO_BODY}`}>
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink">
              <Icon className="size-3.5" />
              {product.category}
            </span>
            <h1 className="mt-5 max-w-2xl font-heading text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 max-w-[54ch] text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
              {product.description}
            </p>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link
                href={`/contacto?producto=${product.slug}#formulario`}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#334155] px-5 text-sm font-bold text-white transition hover:bg-[#1e293b] sm:w-auto"
              >
                Solicitar información
              </Link>
              <Link
                href="/servicios"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-bold text-foreground transition hover:border-[#334155] hover:text-blue-ink sm:w-auto"
              >
                Ver servicios relacionados
              </Link>
            </div>
            <p className="mt-4 text-[11px] text-muted-foreground">
              Te respondemos en menos de 24 horas hábiles.
            </p>
          </div>

          <div className="min-w-0">
            <div className="overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
              <Image
                src={`/images/productos/${product.slug}.svg`}
                alt={product.imageAlt}
                width={640}
                height={360}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="aspect-video w-full rounded-2xl object-cover"
                priority
              />
              <div className="mt-5 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-tint-blue text-blue-ink">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.category}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* ─── Qué incluye ─── */}
      <section className="border-b border-border bg-card">
        <Reveal>
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-brand-ink">
              Qué incluye
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
              Funciones principales
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Estas son las capacidades base de {product.name}. El alcance final se ajusta a tu
              empresa durante la implementación.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-border bg-muted p-5 transition hover:border-[#334155]/30 hover:bg-card hover:shadow-lg hover:shadow-black/5"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-card text-blue-ink shadow-sm">
                  <Check className="size-4" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-foreground">{feature}</h3>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                  Disponible y configurable según la operación de tu empresa.
                </p>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      {/* ─── Sobre el producto ─── */}
      <section className="border-b border-border bg-muted">
        <Reveal>
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-brand-ink">
              Sobre {product.name}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
              Qué es y para qué sirve
            </h2>
            <p className="mt-4 max-w-[62ch] text-sm leading-7 text-muted-foreground sm:text-base">
              {product.intro}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-ink">
              Ideal para
            </p>
            <ul className="mt-4 space-y-2.5">
              {product.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-blue-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Reveal>
      </section>

      {/* ─── Beneficios ─── */}
      <section className="relative overflow-hidden bg-[#0f172a] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[#334155]/30 blur-3xl"
        />
        <Reveal>
        <div className="relative mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
              Por qué elegirnos
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              Todo lo que necesitas para empezar bien
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productBenefits.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/25 hover:bg-white/[0.07]"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-[#334155] text-slate-200 transition group-hover:bg-[#475569]">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-sm font-bold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-400">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      {/* ─── Casos de uso ─── */}
      <section className="border-b border-border bg-card">
        <Reveal>
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-brand-ink">
              En la práctica
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
              Cómo se usa {product.name} en el día a día
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {product.useCases.map((item, index) => {
              const UseCaseIcon = useCaseIcons[index % useCaseIcons.length]
              return (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-border bg-muted p-6 transition hover:border-[#334155]/30 hover:bg-card hover:shadow-lg hover:shadow-black/5"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-card text-blue-ink shadow-sm">
                    <UseCaseIcon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                </div>
              )
            })}
          </div>
        </div>
        </Reveal>
      </section>

      {/* ─── FAQ ─── */}
      <section className="border-b border-border bg-muted">
        <Reveal>
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-brand-ink">
              Preguntas frecuentes
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
              Lo que nos preguntan sobre {product.name}
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-7 text-muted-foreground">
              ¿Tienes otra duda? Escríbenos desde{' '}
              <Link href="/contacto" className="font-bold text-blue-ink hover:underline">
                contacto
              </Link>{' '}
              y te respondemos en menos de 24 horas hábiles.
            </p>
          </div>
          <FaqAccordion items={[...product.faq]} variant="default" />
        </div>
        </Reveal>
      </section>

      {/* ─── Otros productos ─── */}
      <section className="border-b border-border bg-muted">
        <Reveal>
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-brand-ink">
                Otros productos
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
                También te puede interesar
              </h2>
            </div>
            <Link
              href="/productos"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-ink hover:text-blue-ink"
            >
              Ver todos los productos <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => {
              const ItemIcon = icons[item.icon]
              return (
                <Link
                  key={item.slug}
                  href={`/productos/${item.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-[#334155]/30 hover:shadow-lg hover:shadow-black/5"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-tint-blue text-blue-ink transition group-hover:bg-[#334155] group-hover:text-white">
                    <ItemIcon className="size-5" />
                  </span>
                  <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-ink">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground">
                    {item.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-ink">
                    Ver producto <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
        </Reveal>
      </section>

      {/* ─── CTA final ─── */}
      <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Reveal>
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 rounded-3xl border border-border bg-gradient-to-br from-muted to-card p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-foreground sm:text-3xl">
              ¿Te interesa {product.name}?
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Cuéntanos cómo opera tu empresa y te proponemos la mejor forma de implementar{' '}
              {product.name}.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Link
              href={`/contacto?producto=${product.slug}#formulario`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#334155] px-6 text-sm font-bold text-white transition hover:bg-[#1e293b]"
            >
              Solicitar información <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contacto"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-bold text-foreground transition hover:border-[#334155]"
            >
              Hablar con un especialista
            </Link>
          </div>
        </div>
        </Reveal>
      </section>
    </main>
  )
}
