import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Boxes, GraduationCap, School, Sparkles, UtensilsCrossed } from 'lucide-react'
import { Reveal } from '@/components/home/reveal'
import { showcaseProducts, showcaseProjects } from '@/lib/showcase'

const icons = { inventory: Boxes, crm: Sparkles, academy: GraduationCap, restaurant: UtensilsCrossed, school: School }

export function ProductCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {showcaseProducts.map((product, index) => {
        const Icon = icons[product.icon]
        return (
          <Reveal key={product.slug} delay={index * 70} className="h-full">
            <article id={product.slug} className="flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
              <Image
                src={`/images/productos/${product.slug}.svg`}
                alt={product.imageAlt}
                width={640}
                height={360}
                className="aspect-video w-full border-b border-border object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-tint-blue text-blue-ink">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-ink">{product.category}</p>
              <h3 className="mt-2 font-heading text-lg font-bold text-foreground">{product.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
                {product.features.map((feature) => <li key={feature}>• {feature}</li>)}
              </ul>
              <Link href={`/contacto?producto=${product.slug}#formulario`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-ink hover:underline">
                Solicitar información <ArrowRight className="size-4" />
              </Link>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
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
