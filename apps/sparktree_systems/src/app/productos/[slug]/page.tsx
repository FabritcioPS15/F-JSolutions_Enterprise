import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/product-detail'
import { showcaseProducts } from '@/lib/showcase'
import { pageMetadata } from '@/lib/page-metadata'

export function generateStaticParams() {
  return showcaseProducts.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = showcaseProducts.find((item) => item.slug === slug)

  if (!product) {
    return { title: 'Producto no encontrado', robots: { index: false } }
  }

  return pageMetadata({
    title: `${product.name} | SparkTree Systems`,
    description: product.description,
    path: `/productos/${product.slug}`,
  })
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = showcaseProducts.find((item) => item.slug === slug)

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}
