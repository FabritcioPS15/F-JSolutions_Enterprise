import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Portafolio de Proyectos Web, Branding y Sistemas",
  description: "Conoce los casos de éxito y proyectos digitales desarrollados por SparkTree Studio en diseño web, branding, sistemas e IA.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portafolio de Proyectos Web, Branding y Sistemas",
    description: "Conoce los casos de éxito y proyectos digitales desarrollados por SparkTree Studio en diseño web, branding, sistemas e IA.",
    url: "/portfolio",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Portafolio de Proyectos Web, Branding y Sistemas",
    description: "Conoce los casos de éxito y proyectos digitales desarrollados por SparkTree Studio en diseño web, branding, sistemas e IA.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Portafolio","path":"/portfolio"}])];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="portfolio" />
    </>
  );
}
