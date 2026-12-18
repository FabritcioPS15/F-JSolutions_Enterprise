import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';

export const metadata: Metadata = {
  title: "SparkTree Studio | Agencia de Marketing Digital & Diseño Web en Lima",
  description: "Convertimos visitas en ventas. Agencia líder en Lima especializada en diseño web de alto rendimiento, posicionamiento SEO/GEO, branding y automatización con IA.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SparkTree Studio | Agencia de Marketing Digital & Diseño Web en Lima",
    description: "Convertimos visitas en ventas. Agencia líder en Lima especializada en diseño web de alto rendimiento, posicionamiento SEO/GEO, branding y automatización con IA.",
    url: "/",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "SparkTree Studio | Agencia de Marketing Digital & Diseño Web en Lima",
    description: "Convertimos visitas en ventas. Agencia líder en Lima especializada en diseño web de alto rendimiento, posicionamiento SEO/GEO, branding y automatización con IA.",
  },
};

export default function Page() {
  return <StudioView view="home" />;
}
