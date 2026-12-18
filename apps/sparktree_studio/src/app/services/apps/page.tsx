import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Desarrollo de Aplicaciones Web y Móviles a Medida",
  description: "Creamos aplicaciones web y móviles escalables con tecnologías modernas para digitalizar operaciones y productos.",
  alternates: { canonical: "/services/apps" },
  openGraph: {
    title: "Desarrollo de Aplicaciones Web y Móviles a Medida",
    description: "Creamos aplicaciones web y móviles escalables con tecnologías modernas para digitalizar operaciones y productos.",
    url: "/services/apps",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Desarrollo de Aplicaciones Web y Móviles a Medida",
    description: "Creamos aplicaciones web y móviles escalables con tecnologías modernas para digitalizar operaciones y productos.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Aplicaciones","path":"/services/apps"}]), studioServiceSchema({"name":"Desarrollo de Aplicaciones","description":"Aplicaciones web y móviles a medida para empresas.","path":"/services/apps","serviceType":"Application Development"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-apps" />
    </>
  );
}
