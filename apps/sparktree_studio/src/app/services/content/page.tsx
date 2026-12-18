import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Marketing de Contenidos y Redes Sociales",
  description: "Estrategia editorial, producción de contenido y gestión de redes sociales para atraer clientes y posicionar tu marca.",
  alternates: { canonical: "/services/content" },
  openGraph: {
    title: "Marketing de Contenidos y Redes Sociales",
    description: "Estrategia editorial, producción de contenido y gestión de redes sociales para atraer clientes y posicionar tu marca.",
    url: "/services/content",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Marketing de Contenidos y Redes Sociales",
    description: "Estrategia editorial, producción de contenido y gestión de redes sociales para atraer clientes y posicionar tu marca.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Marketing de Contenidos","path":"/services/content"}]), studioServiceSchema({"name":"Marketing de Contenidos","description":"Creación de contenido estratégico y gestión de canales digitales.","path":"/services/content","serviceType":"Content Marketing"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-content" />
    </>
  );
}
