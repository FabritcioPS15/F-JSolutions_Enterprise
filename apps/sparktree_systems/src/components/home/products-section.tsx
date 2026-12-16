import {
  AppWindow,
  Cable,
  CreditCard,
  Hammer,
  Store,
} from 'lucide-react'
import { Reveal } from '@/components/home/reveal'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8'

// Catálogo preliminar: se ajustará cuando los productos estén definidos.
const upcomingProducts = [
  {
    icon: Store,
    name: 'SparkTree Store',
    copy: 'Tienda de soluciones y servicios tecnológicos con compra en línea.',
  },
  {
    icon: AppWindow,
    name: 'Sistemas de gestión',
    copy: 'Plataformas listas para usar: inventarios, ventas, citas y más.',
  },
  {
    icon: CreditCard,
    name: 'Planes y suscripciones',
    copy: 'Soporte TI y mantenimiento mensual con precios claros y renovables.',
  },
  {
    icon: Cable,
    name: 'Integraciones y API',
    copy: 'Conectamos tus sistemas existentes con automatizaciones a medida.',
  },
]

export function ProductsSection() {
  return (
    <section
      id="productos"
      className="scroll-mt-24 border-b border-border bg-card py-16 sm:py-20"
      aria-labelledby="productos-title"
    >
      <div className={CONTAINER}>
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">
            Nuestros productos
          </p>
          <h2
            id="productos-title"
            className="mt-2 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Estamos elaborando nuestro catálogo de productos
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Estamos preparando soluciones digitales que podrás adquirir directamente.
            Mientras tanto, podemos asesorarte con un desarrollo a medida.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {upcomingProducts.map((product, index) => {
            const Icon = product.icon
            return (
              <Reveal key={product.name} delay={index * 70} className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-muted/60 p-6">
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-amber-600">
                    <Hammer className="size-3" />
                    Próximamente
                  </span>
                  <span className="grid size-11 place-items-center rounded-xl bg-tint-blue text-blue-ink">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {product.copy}
                  </p>
                  <span className="mt-5 inline-flex w-fit cursor-not-allowed items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-xs font-bold text-muted-foreground/60">
                    En desarrollo
                  </span>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
