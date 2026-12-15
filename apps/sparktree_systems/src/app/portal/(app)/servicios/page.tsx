'use client'

import { useEffect, useState } from 'react'
import { ChevronDown, ExternalLink, Loader2 } from 'lucide-react'
import {
  PortalCard,
  PortalEmptyState,
  PortalPageHeader,
  projectStatusBadge,
  projectTypeIcon,
  projectTypeLabel,
} from '@/components/portal/ui'
import {
  formatPortalDate,
  getPortalProjects,
} from '@/lib/portal/client'
import type { PortalProject } from '@/lib/portal/types'

function ServiceTypeIcon({ type }: { type: string }) {
  const Icon = projectTypeIcon(type)
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
      <Icon className="size-5" />
    </span>
  )
}

function ProjectLinks({ project }: { project: PortalProject }) {
  const links = [
    project.productionUrl ? { label: 'Producción', href: project.productionUrl } : null,
    project.stagingUrl ? { label: 'Staging', href: project.stagingUrl } : null,
  ].filter(Boolean) as { label: string; href: string }[]

  if (links.length === 0) return null

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs font-medium text-primary transition hover:bg-muted"
        >
          <ExternalLink className="size-3" />
          {link.label}
        </a>
      ))}
    </div>
  )
}

function ServiceCard({ project }: { project: PortalProject }) {
  const [open, setOpen] = useState(false)

  const detailRows = [
    project.scope ? { label: 'Alcance', value: project.scope } : null,
    project.domain ? { label: 'Dominio', value: project.domain } : null,
    project.launchedAt
      ? { label: 'Lanzamiento', value: formatPortalDate(project.launchedAt) }
      : null,
    { label: 'Última actualización', value: formatPortalDate(project.updatedAt) },
  ].filter(Boolean) as { label: string; value: string }[]

  return (
    <PortalCard>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <ServiceTypeIcon type={project.type} />
          <div>
            <h2 className="font-semibold text-foreground">{project.name}</h2>
            <p className="text-xs text-muted-foreground">
              {projectTypeLabel(project.type)}
              {project.clientName ? ` · ${project.clientName}` : ''}
            </p>
          </div>
        </div>
        {projectStatusBadge(project.status)}
      </div>

      {project.description ? (
        <p
          className={`mt-3 text-sm text-muted-foreground ${open ? '' : 'line-clamp-3'}`}
        >
          {project.description}
        </p>
      ) : null}

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {project.startDate ? (
          <div>
            <dt className="inline font-medium text-foreground">Inicio: </dt>
            <dd className="inline">{formatPortalDate(project.startDate)}</dd>
          </div>
        ) : null}
        {project.endDate ? (
          <div>
            <dt className="inline font-medium text-foreground">Fin estimado: </dt>
            <dd className="inline">{formatPortalDate(project.endDate)}</dd>
          </div>
        ) : null}
      </dl>

      {open ? (
        <div className="mt-3 rounded-xl border border-border bg-muted/30 p-3">
          <dl className="grid gap-2 text-xs">
            {detailRows.map((row) => (
              <div key={row.label} className="flex gap-2">
                <dt className="shrink-0 font-medium text-foreground">{row.label}:</dt>
                <dd className="min-w-0 text-muted-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <ProjectLinks project={project} />

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:underline"
      >
        {open ? 'Ocultar detalles' : 'Ver detalles'}
        <ChevronDown
          className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
    </PortalCard>
  )
}

export default function PortalProjectsPage() {
  const [projects, setProjects] = useState<PortalProject[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPortalProjects()
      .then(setProjects)
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Servicios"
        description="Sistemas web, páginas web, tiendas virtuales y servicios de TI contratados a tu nombre."
      />

      {error ? (
        <PortalEmptyState title="No se pudieron cargar tus servicios" description={error} />
      ) : projects === null ? (
        <div className="flex min-h-[30vh] items-center justify-center">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : projects.length === 0 ? (
        <PortalEmptyState
          title="No hay servicios registrados"
          description="Cuando contrates un servicio con nosotros —un sistema web, una página o soporte de TI— aparecerá aquí."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ServiceCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
