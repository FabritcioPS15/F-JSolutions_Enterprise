'use client';

import React from 'react';
import { useStudioNav } from '@/app/navigation-context';
import Home from '@/views/home';
import Blog from '@/views/blog';
import BlogPost from '@/views/blog/Post';
import TendenciasMarketingDigital2025 from '@/views/blog/tendencias-marketing-digital-2025';
import RedesSocialesEcommerce from '@/views/blog/redes-sociales-ecommerce';
import PosicionamientoSeoCrecimiento from '@/views/blog/posicionamiento-seo-crecimiento';
import EstrategiasContenidoRedesSociales from '@/views/blog/estrategias-contenido-redes-sociales';
import IaMarketingDigital from '@/views/blog/ia-marketing-digital';
import AumentarTasaConversion from '@/views/blog/aumentar-tasa-conversion';
import Portfolio from '@/views/portfolio';
import ProjectDetail from '@/views/portfolio/ProjectDetail';
import Services from '@/views/services';
import ServiceWeb from '@/views/services/Web';
import ServiceSEO from '@/views/services/SEO';
import ServiceBranding from '@/views/services/Branding';
import ServiceTI from '@/views/services/TI';
import ServiceAutomation from '@/views/services/Automation';
import SparkBots from '@/views/services/SparkBots';
import ServiceContentMarketing from '@/views/services/ContentMarketing';
import ServiceApps from '@/views/services/Apps';
import ServiceConsulting from '@/views/services/Consulting';
import ServiceMarketing from '@/views/services/Marketing';
import Privacy from '@/views/privacy';
import Contact from '@/views/contact';
import Nosotros from '@/views/nosotros';
import PortfolioEditor from '@/views/admin/PortfolioEditor';

export type StudioViewKey =
  | 'home'
  | 'blog'
  | 'blog-slug'
  | 'blog-tendencias'
  | 'blog-ecommerce'
  | 'blog-seo'
  | 'blog-contenido'
  | 'blog-ia'
  | 'blog-conversion'
  | 'portfolio'
  | 'portfolio-detail'
  | 'services'
  | 'services-web'
  | 'services-seo'
  | 'services-branding'
  | 'services-ti'
  | 'services-automation'
  | 'services-bots'
  | 'services-content'
  | 'services-apps'
  | 'services-consulting'
  | 'services-marketing'
  | 'privacy'
  | 'contact'
  | 'nosotros'
  | 'admin-portfolio';

export function StudioView({
  view,
  slug,
  projectId,
}: {
  view: StudioViewKey;
  slug?: string;
  projectId?: string;
}) {
  const { onNavigate } = useStudioNav();

  switch (view) {
    case 'home':
      return <Home onNavigate={onNavigate} />;
    case 'blog':
      return <Blog onViewPost={(s) => onNavigate(`/blog/${s}`)} />;
    case 'blog-slug':
      return <BlogPost slug={slug ?? ''} onBack={() => onNavigate('/blog')} />;
    case 'blog-tendencias':
      return <TendenciasMarketingDigital2025 />;
    case 'blog-ecommerce':
      return <RedesSocialesEcommerce />;
    case 'blog-seo':
      return <PosicionamientoSeoCrecimiento />;
    case 'blog-contenido':
      return <EstrategiasContenidoRedesSociales />;
    case 'blog-ia':
      return <IaMarketingDigital />;
    case 'blog-conversion':
      return <AumentarTasaConversion />;
    case 'portfolio':
      return <Portfolio onViewProject={(id) => onNavigate(`/portfolio/${id}`)} />;
    case 'portfolio-detail':
      return <ProjectDetail projectId={projectId ?? ''} onNavigate={onNavigate} />;
    case 'services':
      return <Services onNavigate={onNavigate} />;
    case 'services-web':
      return <ServiceWeb onNavigate={onNavigate} />;
    case 'services-seo':
      return <ServiceSEO onNavigate={onNavigate} />;
    case 'services-branding':
      return <ServiceBranding onNavigate={onNavigate} />;
    case 'services-ti':
      return <ServiceTI onNavigate={onNavigate} />;
    case 'services-automation':
      return <ServiceAutomation onNavigate={onNavigate} />;
    case 'services-bots':
      return <SparkBots onNavigate={onNavigate} />;
    case 'services-content':
      return <ServiceContentMarketing onNavigate={onNavigate} />;
    case 'services-apps':
      return <ServiceApps onNavigate={onNavigate} />;
    case 'services-consulting':
      return <ServiceConsulting onNavigate={onNavigate} />;
    case 'services-marketing':
      return <ServiceMarketing onNavigate={onNavigate} />;
    case 'privacy':
      return <Privacy onNavigate={onNavigate} />;
    case 'contact':
      return <Contact />;
    case 'nosotros':
      return <Nosotros onNavigate={onNavigate} />;
    case 'admin-portfolio':
      return <PortfolioEditor />;
    default:
      return <Home onNavigate={onNavigate} />;
  }
}
