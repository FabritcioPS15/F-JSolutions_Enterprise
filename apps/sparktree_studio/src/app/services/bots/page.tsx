import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "SparkBots: Chatbots con Inteligencia Artificial 24/7",
  description: "Asistentes virtuales con IA para WhatsApp y Web que responden, califican leads y agendan citas automáticamente las 24 horas.",
  alternates: { canonical: "/services/bots" },
  openGraph: {
    title: "SparkBots: Chatbots con Inteligencia Artificial 24/7",
    description: "Asistentes virtuales con IA para WhatsApp y Web que responden, califican leads y agendan citas automáticamente las 24 horas.",
    url: "/services/bots",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "SparkBots: Chatbots con Inteligencia Artificial 24/7",
    description: "Asistentes virtuales con IA para WhatsApp y Web que responden, califican leads y agendan citas automáticamente las 24 horas.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"SparkBots","path":"/services/bots"}]), studioServiceSchema({"name":"SparkBots (Chatbots IA + Flujos)","description":"Atención automática con inteligencia artificial para WhatsApp, Web y CRM.","path":"/services/bots","serviceType":"AI Chatbot Automation"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-bots" />
    </>
  );
}
