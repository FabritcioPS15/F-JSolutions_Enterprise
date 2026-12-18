import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Posicionamiento SEO y GEO en Google y Buscadores IA",
  description: "Estrategias de SEO técnico, contenido y optimización GEO para aparecer en los primeros resultados de Google, Bing/Edge, Safari y motores de IA.",
  alternates: { canonical: "/services/seo" },
  openGraph: {
    title: "Posicionamiento SEO y GEO en Google y Buscadores IA",
    description: "Estrategias de SEO técnico, contenido y optimización GEO para aparecer en los primeros resultados de Google, Bing/Edge, Safari y motores de IA.",
    url: "/services/seo",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Posicionamiento SEO y GEO en Google y Buscadores IA",
    description: "Estrategias de SEO técnico, contenido y optimización GEO para aparecer en los primeros resultados de Google, Bing/Edge, Safari y motores de IA.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Posicionamiento SEO","path":"/services/seo"}]), studioServiceSchema({"name":"Posicionamiento SEO y GEO","description":"Optimización integral para buscadores tradicionales y motores generativos de IA.","path":"/services/seo","serviceType":"Search Engine Optimization"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-seo" />
    </>
  );
}
