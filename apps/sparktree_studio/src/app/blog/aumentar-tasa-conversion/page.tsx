import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioArticleSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Cómo Aumentar la Tasa de Conversión de tu Sitio Web",
  description: "Buenas prácticas de UX, velocidad, copywriting y confianza para convertir más visitantes en clientes.",
  alternates: { canonical: "/blog/aumentar-tasa-conversion" },
  openGraph: {
    title: "Cómo Aumentar la Tasa de Conversión de tu Sitio Web",
    description: "Buenas prácticas de UX, velocidad, copywriting y confianza para convertir más visitantes en clientes.",
    url: "/blog/aumentar-tasa-conversion",
    type: "article",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Cómo Aumentar la Tasa de Conversión de tu Sitio Web",
    description: "Buenas prácticas de UX, velocidad, copywriting y confianza para convertir más visitantes en clientes.",
  },
};

export default function Page() {
  const schema = [studioArticleSchema({"title":"Cómo Aumentar la Tasa de Conversión de tu Sitio Web","description":"Buenas prácticas de UX, velocidad y copywriting orientadas a conversión.","path":"/blog/aumentar-tasa-conversion","datePublished":"2025-10-05"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="blog-conversion" />
    </>
  );
}
