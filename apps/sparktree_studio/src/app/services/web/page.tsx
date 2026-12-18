import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Diseño de Páginas Web Profesionales en Lima",
  description: "Diseño y desarrollo de páginas web rápidas, optimizadas para SEO y orientadas a conversión en Lima y todo el Perú.",
  alternates: { canonical: "/services/web" },
  openGraph: {
    title: "Diseño de Páginas Web Profesionales en Lima",
    description: "Diseño y desarrollo de páginas web rápidas, optimizadas para SEO y orientadas a conversión en Lima y todo el Perú.",
    url: "/services/web",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Diseño de Páginas Web Profesionales en Lima",
    description: "Diseño y desarrollo de páginas web rápidas, optimizadas para SEO y orientadas a conversión en Lima y todo el Perú.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Diseño Web","path":"/services/web"}]), studioServiceSchema({"name":"Diseño de Páginas Web Profesionales","description":"Desarrollo web a medida optimizado para velocidad, SEO y conversión comercial.","path":"/services/web","serviceType":"Web Design & Development"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-web" />
    </>
  );
}
