import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';
import { studioBreadcrumbSchema, studioServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: "Automatización de Procesos con n8n e Integraciones",
  description: "Automatizamos flujos comerciales, CRM, WhatsApp y facturación con n8n para ahorrar horas operativas y acelerar ventas.",
  alternates: { canonical: "/services/automation" },
  openGraph: {
    title: "Automatización de Procesos con n8n e Integraciones",
    description: "Automatizamos flujos comerciales, CRM, WhatsApp y facturación con n8n para ahorrar horas operativas y acelerar ventas.",
    url: "/services/automation",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Automatización de Procesos con n8n e Integraciones",
    description: "Automatizamos flujos comerciales, CRM, WhatsApp y facturación con n8n para ahorrar horas operativas y acelerar ventas.",
  },
};

export default function Page() {
  const schema = [studioBreadcrumbSchema([{"name":"Inicio","path":"/"},{"name":"Servicios","path":"/services"},{"name":"Automatización","path":"/services/automation"}]), studioServiceSchema({"name":"Automatización n8n y Flujos","description":"Integración de sistemas y automatización de flujos de negocio con n8n.","path":"/services/automation","serviceType":"Workflow Automation"})];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StudioView view="services-automation" />
    </>
  );
}
