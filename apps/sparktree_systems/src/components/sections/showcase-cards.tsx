import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Bot, Boxes, GraduationCap, School, UtensilsCrossed } from 'lucide-react'
import { Reveal } from '@/components/home/reveal'
import { showcaseProducts, showcaseProjects } from '@/lib/showcase'

const icons = { inventory: Boxes, crm: Bot, academy: GraduationCap, restaurant: UtensilsCrossed, school: School }

export function ProductCards() {
  return (
    <>
      {showcaseProducts.map((product, index) => {
        const Icon = icons[product.icon]
        return (
          <Reveal key={product.slug} delay={index * 70} className="h-full">
            <article id={product.slug} className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
              <div className="relative">
                <Link href={`/productos/${product.slug}`} className="block">
                  <Image
                    src={`/images/productos/${product.slug}.svg`}
                    alt={product.imageAlt}
                    width={640}
                    height={360}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 82vw"
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full border-b border-border object-cover transition group-hover:scale-[1.02]"
                  />
                </Link>
                {/* Ícono montado sobre el borde imagen/contenido */}
                <span className="absolute -bottom-5 left-6 z-10 grid size-11 place-items-center rounded-xl border border-border bg-tint-blue text-blue-ink shadow-md">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-ink">{product.category}</p>
              <h3 className="mt-2 font-heading text-lg font-bold text-foreground">
                <Link href={`/productos/${product.slug}`} className="transition hover:text-blue-ink">
                  {product.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
                {product.features.map((feature) => <li key={feature}>• {feature}</li>)}
              </ul>
              <Link href={`/productos/${product.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-ink hover:underline">
                Ver más <ArrowRight className="size-4" />
              </Link>
              </div>
            </article>
          </Reveal>
        )
      })}
    </>
  )
}

export function ProjectCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {showcaseProjects.map((project, index) => {
        const product = showcaseProducts.find((item) => item.slug === project.productSlug)!
        const Icon = icons[product.icon]
        return (
          <Reveal key={project.title} delay={index * 70} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-tint-blue text-blue-ink">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-ink">{project.sector} · Caso ilustrativo</p>
              <h3 className="mt-2 font-heading text-base font-bold text-foreground">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <Link href={`/proyectos#${product.slug}`} className="mt-4 text-xs font-semibold text-blue-ink hover:underline">
                {product.name}
              </Link>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}
