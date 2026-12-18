import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioArticleSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Inteligencia Artificial Aplicada al Marketing Digital",
  description: "Cómo implementar chatbots, automatizaciones y flujos con IA para atender clientes 24/7 y optimizar campañas.",
  alternates: { canonical: "/blog/ia-marketing-digital" },
  openGraph: {
    title: "Inteligencia Artificial Aplicada al Marketing Digital",
    description: "Cómo implementar chatbots, automatizaciones y flujos con IA para atender clientes 24/7 y optimizar campañas.",
    url: "/blog/ia-marketing-digital",
    type: "article",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Inteligencia Artificial Aplicada al Marketing Digital",
    description: "Cómo implementar chatbots, automatizaciones y flujos con IA para atender clientes 24/7 y optimizar campañas.",
  },
};

export default function Page() {
  const schema = [studioArticleSchema({"title":"Inteligencia Artificial Aplicada al Marketing Digital","description":"Chatbots y automatizaciones con IA para atención y ventas 24/7.","path":"/blog/ia-marketing-digital","datePublished":"2025-01-12"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="blog-ia" />
    </>
  );
}
