'use client'

import { useEffect, useState } from 'react'
import { PortalEmptyState, PortalPageHeader, projectStatusBadge, projectTypeLabel } from '@/components/portal/ui'
import { PortalListSkeleton } from '@/components/portal/portal-skeleton'
import { formatPortalDate, getPortalAdminProjects } from '@/lib/portal/client'
import type { PortalProject } from '@/lib/portal/types'

export default function PortalAdminProjectsPage() {
  const [projects, setProjects] = useState<PortalProject[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPortalAdminProjects()
      .then(setProjects)
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <div className="space-y-6">
      <PortalPageHeader
        title="Proyectos"
        description="Proyectos y servicios de todos los clientes."
      />

      {error ? (
        <PortalEmptyState title="No se pudieron cargar los proyectos" description={error} />
      ) : projects === null ? (
        <PortalListSkeleton />
      ) : projects.length === 0 ? (
        <PortalEmptyState
          title="Sin proyectos"
          description="No hay proyectos registrados."
        />
      ) : (
        <ul className="space-y-3">
          {projects.map((project) => (
            <li
              key={project.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{project.name}</p>
                  {project.description ? (
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  ) : null}
                  <p className="mt-2 text-xs text-muted-foreground">
                    {projectTypeLabel(project.type)}
                    {project.clientName ? ` · ${project.clientName}` : ''}
                    {project.startDate ? ` · Inicio ${formatPortalDate(project.startDate)}` : ''}
                    {project.productionUrl ? ` · ${project.productionUrl}` : ''}
                  </p>
                </div>
                {projectStatusBadge(project.status)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
