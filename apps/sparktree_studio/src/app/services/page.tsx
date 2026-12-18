import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Servicios de Marketing Digital, Diseño Web y SEO",
  description: "Diseño web, posicionamiento SEO, branding, SparkBots con IA, automatización n8n y marketing de contenidos para hacer crecer tu empresa.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Servicios de Marketing Digital, Diseño Web y SEO",
    description: "Diseño web, posicionamiento SEO, branding, SparkBots con IA, automatización n8n y marketing de contenidos para hacer crecer tu empresa.",
    url: "/services",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Servicios de Marketing Digital, Diseño Web y SEO",
    description: "Diseño web, posicionamiento SEO, branding, SparkBots con IA, automatización n8n y marketing de contenidos para hacer crecer tu empresa.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"}])];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services" />
    </>
  );
}
