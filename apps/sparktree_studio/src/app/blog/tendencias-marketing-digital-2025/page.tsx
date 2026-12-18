import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioArticleSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Tendencias de Marketing Digital para Empresas",
  description: "Descubre las tendencias clave en marketing digital, IA generativa, SEO y experiencia de usuario para hacer crecer tu negocio.",
  alternates: { canonical: "/blog/tendencias-marketing-digital-2025" },
  openGraph: {
    title: "Tendencias de Marketing Digital para Empresas",
    description: "Descubre las tendencias clave en marketing digital, IA generativa, SEO y experiencia de usuario para hacer crecer tu negocio.",
    url: "/blog/tendencias-marketing-digital-2025",
    type: "article",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tendencias de Marketing Digital para Empresas",
    description: "Descubre las tendencias clave en marketing digital, IA generativa, SEO y experiencia de usuario para hacer crecer tu negocio.",
  },
};

export default function Page() {
  const schema = [studioArticleSchema({"title":"Tendencias de Marketing Digital para Empresas","description":"Tendencias clave en marketing digital, IA generativa, SEO y experiencia de usuario.","path":"/blog/tendencias-marketing-digital-2025","datePublished":"2025-01-12"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="blog-tendencias" />
    </>
  );
}
