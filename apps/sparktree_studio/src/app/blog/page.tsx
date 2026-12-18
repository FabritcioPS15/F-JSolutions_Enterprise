import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Blog de Marketing Digital, SEO e Inteligencia Artificial",
  description: "Guías prácticas, tendencias y estrategias sobre SEO, GEO, conversión web, redes sociales e IA para empresas.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog de Marketing Digital, SEO e Inteligencia Artificial",
    description: "Guías prácticas, tendencias y estrategias sobre SEO, GEO, conversión web, redes sociales e IA para empresas.",
    url: "/blog",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Blog de Marketing Digital, SEO e Inteligencia Artificial",
    description: "Guías prácticas, tendencias y estrategias sobre SEO, GEO, conversión web, redes sociales e IA para empresas.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Blog","path":"/blog"}])];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="blog" />
    </>
  );
}
