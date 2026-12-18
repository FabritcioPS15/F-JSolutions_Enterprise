import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioArticleSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Estrategias de Contenido para Redes Sociales",
  description: "Planifica formatos, mensajes y calendarios editoriales que generan confianza y demanda comercial.",
  alternates: { canonical: "/blog/estrategias-contenido-redes-sociales" },
  openGraph: {
    title: "Estrategias de Contenido para Redes Sociales",
    description: "Planifica formatos, mensajes y calendarios editoriales que generan confianza y demanda comercial.",
    url: "/blog/estrategias-contenido-redes-sociales",
    type: "article",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Estrategias de Contenido para Redes Sociales",
    description: "Planifica formatos, mensajes y calendarios editoriales que generan confianza y demanda comercial.",
  },
};

export default function Page() {
  const schema = [studioArticleSchema({"title":"Estrategias de Contenido para Redes Sociales","description":"Planificación editorial para generar confianza y demanda comercial.","path":"/blog/estrategias-contenido-redes-sociales","datePublished":"2025-01-12"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="blog-contenido" />
    </>
  );
}
