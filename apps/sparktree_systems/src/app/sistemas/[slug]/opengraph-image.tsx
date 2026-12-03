import { OG_SIZE, ogImage } from '@/lib/og-image'
import { getStoreServiceCatalog } from '@/lib/service-offerings'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'
export const revalidate = 60

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const catalog = await getStoreServiceCatalog()
  const service = catalog.find(
    (item) => item.slug === slug && item.category === 'Desarrollo de software'
  )

  return ogImage({
    eyebrow: service?.category ?? 'Desarrollo de software',
    title: service?.title ?? 'Desarrollo de software a medida',
    subtitle: service?.summary,
  })
}
