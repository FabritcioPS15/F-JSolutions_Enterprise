import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';

export const metadata: Metadata = {
  title: "Artículo del Blog",
  description: "Artículo sobre marketing digital, diseño web, SEO e IA en SparkTree Studio.",
};

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  return <StudioView view="blog-slug" slug={params.slug} />;
}
