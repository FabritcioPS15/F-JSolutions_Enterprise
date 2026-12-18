import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Marketing Digital Orientado a Resultados",
  description: "Campañas de adquisición, pauta digital, SEO y optimización de conversión para multiplicar tus ventas.",
  alternates: { canonical: "/services/marketing" },
  openGraph: {
    title: "Marketing Digital Orientado a Resultados",
    description: "Campañas de adquisición, pauta digital, SEO y optimización de conversión para multiplicar tus ventas.",
    url: "/services/marketing",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Marketing Digital Orientado a Resultados",
    description: "Campañas de adquisición, pauta digital, SEO y optimización de conversión para multiplicar tus ventas.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Marketing","path":"/services/marketing"}]), studioServiceSchema({"name":"Marketing Digital","description":"Estrategia integral de captación de clientes y posicionamiento digital.","path":"/services/marketing","serviceType":"Digital Marketing"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-marketing" />
    </>
  );
}
