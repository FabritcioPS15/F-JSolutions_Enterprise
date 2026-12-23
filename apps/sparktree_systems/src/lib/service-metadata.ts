import type { Metadata } from 'next'
import { getServicePathFor, type ServiceDefinition } from './services'
import { SITE_NAME } from './site'
import { pageMetadata } from './page-metadata'

export function getServiceMetadata(service: ServiceDefinition): Metadata {
  const path = getServicePathFor(service)
  return pageMetadata({
    title: `${service.title} | SparkTree Systems`,
    description: service.summary,
    path,
    image: `${path}/opengraph-image`,
    imageAlt: `${SITE_NAME} — ${service.title}`,
  })
}

export function getServiceNotFoundMetadata(): Metadata {
  return {
    title: 'Servicio no encontrado | SparkTree Systems',
    robots: { index: false, follow: false },
  }
}
