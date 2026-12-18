import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Soluciones TI y Soporte Tecnológico Empresarial",
  description: "Servicios de infraestructura tecnológica, soporte corporativo y continuidad operativa para empresas en Perú.",
  alternates: { canonical: "/services/ti" },
  openGraph: {
    title: "Soluciones TI y Soporte Tecnológico Empresarial",
    description: "Servicios de infraestructura tecnológica, soporte corporativo y continuidad operativa para empresas en Perú.",
    url: "/services/ti",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Soluciones TI y Soporte Tecnológico Empresarial",
    description: "Servicios de infraestructura tecnológica, soporte corporativo y continuidad operativa para empresas en Perú.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Servicios TI","path":"/services/ti"}]), studioServiceSchema({"name":"Servicios TI Empresariales","description":"Soporte técnico, redes e infraestructura tecnológica para empresas.","path":"/services/ti","serviceType":"IT Services"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-ti" />
    </>
  );
}
