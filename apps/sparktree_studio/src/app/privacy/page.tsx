import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad y tratamiento de datos personales de SparkTree Studio.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Política de Privacidad",
    description: "Política de privacidad y tratamiento de datos personales de SparkTree Studio.",
    url: "/privacy",
    type: "website",
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Política de Privacidad",
    description: "Política de privacidad y tratamiento de datos personales de SparkTree Studio.",
  },
};

export default function Page() {
  return <StudioView view="privacy" />;
}
