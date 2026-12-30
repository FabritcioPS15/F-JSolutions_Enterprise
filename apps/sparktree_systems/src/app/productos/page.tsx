import type { Metadata } from 'next'
import Link from 'next/link'
import { EnhancedHeader } from '@/components/layout/enhanced-header'
import { Breadcrumbs } from '@/components/layout/breadcrumbs'
import { ProductsSection } from '@/components/home/products-section'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Productos y software empresarial | SparkTree Systems',
  description: 'Explora SparkBots, EDSUMI y sistemas para restaurantes, colegios e inventarios de SparkTree Systems, unidad de FJ Systems S.A.C. en Perú.',
  path: '/productos',
})

export default function ProductosPage() {
  return (
    <main className="min-h-screen bg-card text-foreground">
      <EnhancedHeader />

      <Breadcrumbs
        items={[
          { label: 'Inicio', href: '/' },
          { label: 'Productos', current: true },
        ]}
      />

      <section className="border-b border-border bg-gradient-to-br from-muted via-white to-brand-soft">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">
            Catálogo de soluciones
          </p>
          <h1 className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Nuestros productos
          </h1>
          <p className="max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
            Soluciones de CRM con IA, formación, gestión escolar, restaurantes e inventarios
            para ordenar la operación de tu empresa.
          </p>
        </div>
      </section>

      <ProductsSection />

      <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 rounded-3xl border border-border bg-gradient-to-br from-muted to-card p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-foreground sm:text-3xl">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              También desarrollamos sistemas a medida. Cuéntanos tu idea y te decimos si alguno de
              nuestros productos ya la cubre.
            </p>
          </div>
          <Link
            href="/contacto"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#334155] px-6 text-sm font-bold text-white transition hover:bg-[#1e293b]"
          >
            Hablar con un especialista
          </Link>
        </div>
      </section>
    </main>
  )
}
