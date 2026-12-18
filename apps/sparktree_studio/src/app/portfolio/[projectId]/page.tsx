import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';

export const metadata: Metadata = {
  title: "Detalle de Proyecto",
  description: "Caso de éxito y resultados del proyecto desarrollado por SparkTree Studio.",
};

export default async function Page(props: { params: Promise<{ projectId: string }> }) {
  const params = await props.params;
  return <StudioView view="portfolio-detail" projectId={params.projectId} />;
}
