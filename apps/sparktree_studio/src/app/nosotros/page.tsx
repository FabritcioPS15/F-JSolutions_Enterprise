import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Nosotros | SparkTree Studio — Agencia Digital en Lima",
  description: "Conoce al equipo de SparkTree Studio y cómo integramos diseño, tecnología, SEO y automatización para empresas.",
  alternates: { canonical: "/nosotros" },
  openGraph: {
    title: "Nosotros | SparkTree Studio — Agencia Digital en Lima",
    description: "Conoce al equipo de SparkTree Studio y cómo integramos diseño, tecnología, SEO y automatización para empresas.",
    url: "/nosotros",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Nosotros | SparkTree Studio — Agencia Digital en Lima",
    description: "Conoce al equipo de SparkTree Studio y cómo integramos diseño, tecnología, SEO y automatización para empresas.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Nosotros","path":"/nosotros"}])];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="nosotros" />
    </>
  );
}
