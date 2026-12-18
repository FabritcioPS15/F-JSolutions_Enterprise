import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioArticleSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Posicionamiento SEO para Crecimiento Sostenible",
  description: "Cómo estructurar tu sitio web, contenido y autoridad para posicionarte en los primeros lugares de Google.",
  alternates: { canonical: "/blog/posicionamiento-seo-crecimiento" },
  openGraph: {
    title: "Posicionamiento SEO para Crecimiento Sostenible",
    description: "Cómo estructurar tu sitio web, contenido y autoridad para posicionarte en los primeros lugares de Google.",
    url: "/blog/posicionamiento-seo-crecimiento",
    type: "article",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Posicionamiento SEO para Crecimiento Sostenible",
    description: "Cómo estructurar tu sitio web, contenido y autoridad para posicionarte en los primeros lugares de Google.",
  },
};

export default function Page() {
  const schema = [studioArticleSchema({"title":"Posicionamiento SEO para Crecimiento Sostenible","description":"Guía de SEO técnico y de contenidos para posicionarte en Google.","path":"/blog/posicionamiento-seo-crecimiento","datePublished":"2025-01-12"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="blog-seo" />
    </>
  );
}
