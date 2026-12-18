import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Consultoría Digital y Estrategia de Crecimiento",
  description: "Asesoría estratégica en transformación digital, arquitectura de marketing, embudos de conversión y tecnología.",
  alternates: { canonical: "/services/consulting" },
  openGraph: {
    title: "Consultoría Digital y Estrategia de Crecimiento",
    description: "Asesoría estratégica en transformación digital, arquitectura de marketing, embudos de conversión y tecnología.",
    url: "/services/consulting",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Consultoría Digital y Estrategia de Crecimiento",
    description: "Asesoría estratégica en transformación digital, arquitectura de marketing, embudos de conversión y tecnología.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Consultoría","path":"/services/consulting"}]), studioServiceSchema({"name":"Consultoría Digital","description":"Estrategia de crecimiento digital, analítica y arquitectura tecnológica.","path":"/services/consulting","serviceType":"Digital Consulting"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-consulting" />
    </>
  );
}
