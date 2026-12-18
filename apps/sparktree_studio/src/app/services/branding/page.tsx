import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Branding e Identidad Visual Corporativa",
  description: "Construimos marcas memorables: estrategia de marca, logotipo, sistema visual y manual de identidad para destacar en tu sector.",
  alternates: { canonical: "/services/branding" },
  openGraph: {
    title: "Branding e Identidad Visual Corporativa",
    description: "Construimos marcas memorables: estrategia de marca, logotipo, sistema visual y manual de identidad para destacar en tu sector.",
    url: "/services/branding",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Branding e Identidad Visual Corporativa",
    description: "Construimos marcas memorables: estrategia de marca, logotipo, sistema visual y manual de identidad para destacar en tu sector.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Branding","path":"/services/branding"}]), studioServiceSchema({"name":"Branding e Identidad Visual","description":"Estrategia de marca, diseño de logotipo y sistema visual corporativo.","path":"/services/branding","serviceType":"Brand Identity Design"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-branding" />
    </>
  );
}
