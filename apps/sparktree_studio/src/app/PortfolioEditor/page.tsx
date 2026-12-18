import type { Metadata } from 'next';
import { StudioView } from '@/app/studio-view';

export const metadata: Metadata = {
  title: "Editor de Portafolio",
  description: "Panel interno de administración de portafolio.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <StudioView view="admin-portfolio" />;
}
