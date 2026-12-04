import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import {
  HERO_BODY,
  HERO_CONTAINER,
  HERO_VIEWPORT_BODY,
  HeroAction,
  HeroActions,
  HeroEyebrow,
  HeroLead,
  HeroProof,
  HeroSection,
  HeroTitle,
} from '@/components/heroes/hero-primitives'
import { InfrastructureVisual } from '@/components/heroes/hero-visuals'

export type ServiceHeroLink = {
  label: string
  href: string
  hint?: string
  icon?: ReactNode
}

type ServiceHeroProps = {
  id?: string
  eyebrow?: string
  title: ReactNode
  description: string
  primary: { label: string; href: string; icon?: ReactNode }
  secondary?: { label: string; href: string }
  proof?: string[]
  related?: ServiceHeroLink[]
  visual?: ReactNode
  backgroundImage?: string
}

/**
 * Variante D · Hero para servicios TI.
 * Centrado en el problema que resuelve el servicio, con un mapa de infraestructura
 * o una mesa de ayuda como composición visual.
 */
export function ServiceHero({
  id,
  eyebrow,
  title,
  description,
  primary,
  secondary,
  proof,
  visual,
  backgroundImage,
}: ServiceHeroProps) {
  return (
    <HeroSection id={id} viewport backgroundImage={backgroundImage}>
      <div className={`${HERO_CONTAINER} ${HERO_BODY} ${HERO_VIEWPORT_BODY}`}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12 xl:gap-16">
          <div className="min-w-0 max-w-[620px]">
            <HeroTitle size="lg">{title}</HeroTitle>

            <HeroLead>{description}</HeroLead>

            <HeroActions>
              <HeroAction href={primary.href}>
                {primary.icon}
                {primary.label}
              </HeroAction>
              {secondary && (
                <HeroAction href={secondary.href} variant="secondary">
                  {secondary.label}
                </HeroAction>
              )}
            </HeroActions>

            {proof && proof.length > 0 && <HeroProof items={proof} />}
          </div>

          <div className="hidden min-w-0 sm:block">{visual ?? <InfrastructureVisual />}</div>
        </div>
      </div>
    </HeroSection>
  )
}
