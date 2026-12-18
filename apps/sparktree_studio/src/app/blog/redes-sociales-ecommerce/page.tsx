import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioArticleSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Redes Sociales y E-commerce: Cómo Vender Más",
  description: "Estrategias prácticas para convertir tu audiencia en redes sociales en ventas recurrentes en tu tienda online.",
  alternates: { canonical: "/blog/redes-sociales-ecommerce" },
  openGraph: {
    title: "Redes Sociales y E-commerce: Cómo Vender Más",
    description: "Estrategias prácticas para convertir tu audiencia en redes sociales en ventas recurrentes en tu tienda online.",
    url: "/blog/redes-sociales-ecommerce",
    type: "article",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Redes Sociales y E-commerce: Cómo Vender Más",
    description: "Estrategias prácticas para convertir tu audiencia en redes sociales en ventas recurrentes en tu tienda online.",
  },
};

export default function Page() {
  const schema = [studioArticleSchema({"title":"Redes Sociales y E-commerce: Cómo Vender Más","description":"Estrategias para convertir audiencia en redes sociales en ventas online.","path":"/blog/redes-sociales-ecommerce","datePublished":"2025-01-12"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="blog-ecommerce" />
    </>
  );
}
