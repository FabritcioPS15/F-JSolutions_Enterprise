import { Reveal } from '@/components/home/reveal'
import { ProductsCarousel } from '@/components/home/products-carousel'
import { ProductCards } from '@/components/sections/showcase-cards'

export function ProductsSection() {
  return (
    <section id="productos" className="scroll-mt-24 border-b border-border bg-muted py-16 sm:py-20" aria-labelledby="productos-title">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">Catálogo de soluciones</p>
          <h2 id="productos-title" className="mt-2 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Nuestros productos</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Conoce nuestras soluciones de CRM con IA, formación, gestión escolar, restaurantes e inventarios.
          </p>
        </Reveal>
        <ProductsCarousel>
          <ProductCards />
        </ProductsCarousel>
      </div>
    </section>
  )
}
