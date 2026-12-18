import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Contacto y Cotizaciones | SparkTree Studio",
  description: "Agenda una consulta o solicita una cotización de diseño web, SEO, branding o SparkBots con nuestro equipo en Lima.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contacto y Cotizaciones | SparkTree Studio",
    description: "Agenda una consulta o solicita una cotización de diseño web, SEO, branding o SparkBots con nuestro equipo en Lima.",
    url: "/contact",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Contacto y Cotizaciones | SparkTree Studio",
    description: "Agenda una consulta o solicita una cotización de diseño web, SEO, branding o SparkBots con nuestro equipo en Lima.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Contacto","path":"/contact"}])];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="contact" />
    </>
  );
}
