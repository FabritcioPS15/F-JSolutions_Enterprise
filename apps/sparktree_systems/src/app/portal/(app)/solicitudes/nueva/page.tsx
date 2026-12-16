'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Loader2, Zap } from 'lucide-react'
import {
  PortalPageHeader,
  projectTypeLabel,
} from '@/components/portal/ui'
import { PortalSelect } from '@/components/portal/portal-select'
import {
  createPortalRequest,
  getPortalProjects,
} from '@/lib/portal/client'
import type { PortalProject } from '@/lib/portal/types'
import { cn } from '@/lib/utils'

const fieldClass =
  'mt-1.5 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15'

const OTRO_SERVICIO = '__otro__'

type IssueTemplate = {
  label: string
  asunto: string
  mensaje: string
  keywords: string[]
}

type IssueGroup = {
  categories: string[]
  frecuentes: IssueTemplate[]
}

// Categorías y problemas frecuentes predefinidos por tipo de servicio.
const ISSUE_GROUPS: Record<string, IssueGroup> = {
  web: {
    categories: [
      'La página no carga o muestra error',
      'Formulario o botón no funciona',
      'Quiero actualizar contenido o diseño',
      'Rendimiento o velocidad',
      'Integración con otro sistema',
      'Otro',
    ],
    frecuentes: [
      {
        label: 'Error 500 o página caída',
        asunto: 'La página muestra un error',
        mensaje:
          'Nuestra página web está mostrando un error o no carga.\n\nURL afectada: \nDesde cuándo ocurre: \nCaptura de pantalla (si aplica): ',
        keywords: ['error 500', 'no carga', 'caida', 'caído', 'no abre', 'error'],
      },
      {
        label: 'Formulario de contacto no envía',
        asunto: 'El formulario no envía mensajes',
        mensaje:
          'El formulario de contacto de la página no envía los mensajes.\n\nDesde cuándo ocurre: \n¿Qué datos se ingresan?: ',
        keywords: ['formulario', 'no envia', 'no envía', 'contacto'],
      },
      {
        label: 'Quiero cambiar textos o imágenes',
        asunto: 'Solicitud de actualización de contenido',
        mensaje:
          'Deseamos actualizar el contenido de la página.\n\nSección a modificar: \nNuevo texto/imagen: \nFecha tentativa: ',
        keywords: ['cambiar', 'actualizar', 'texto', 'imagen', 'contenido', 'diseño'],
      },
      {
        label: 'La página carga muy lento',
        asunto: 'Rendimiento lento del sitio web',
        mensaje:
          'El sitio web carga muy lento para nuestros usuarios.\n\nDesde cuándo ocurre: \nDispositivos afectados: ',
        keywords: ['lento', 'tarda', 'velocidad', 'demora'],
      },
    ],
  },
  software: {
    categories: [
      'Error en el sistema',
      'Función no disponible',
      'Datos o reportes incorrectos',
      'Capacitación o duda de uso',
      'Nueva funcionalidad',
      'Otro',
    ],
    frecuentes: [
      {
        label: 'Reportar un error del sistema',
        asunto: 'Error en el sistema',
        mensaje:
          'Detectamos un error en el sistema.\n\nMódulo/pantalla: \nQué intentábamos hacer: \nMensaje de error (si aplica): ',
        keywords: ['error', 'falla', 'no funciona', 'roto', 'bug'],
      },
      {
        label: 'Duda de uso o capacitación',
        asunto: 'Capacitación o duda de uso',
        mensaje:
          'Tenemos una duda sobre cómo usar el sistema.\n\nTema: \nUsuario afectado: ',
        keywords: ['como', 'cómo', 'duda', 'capacitacion', 'capacitaciön', 'uso'],
      },
      {
        label: 'Reportes o datos incorrectos',
        asunto: 'Datos incorrectos en reportes',
        mensaje:
          'Los reportes o datos del sistema muestran información incorrecta.\n\nReporte afectado: \nDatos esperados vs. reales: ',
        keywords: ['reporte', 'datos', 'incorrecto', 'mal calculado'],
      },
      {
        label: 'Solicitar nueva funcionalidad',
        asunto: 'Solicitud de nueva funcionalidad',
        mensaje:
          'Nos gustaría solicitar una nueva funcionalidad.\n\nDescripción del requerimiento: \nPrioridad: ',
        keywords: ['nueva funcion', 'agregar', 'implement', 'solicitud'],
      },
    ],
  },
  maintenance: {
    categories: [
      'Equipo no enciende o falla',
      'Falla de hardware',
      'Actualización de software',
      'Mantenimiento preventivo',
      'Otro',
    ],
    frecuentes: [
      {
        label: 'Equipo no enciende',
        asunto: 'Equipo informático no enciende',
        mensaje:
          'Uno de nuestros equipos no enciende.\n\nEquipo (marca/modelo): \nDesde cuándo ocurre: \nUbicación: ',
        keywords: ['no enciende', 'no prende', 'apagado', 'equipo'],
      },
      {
        label: 'Revisión o mantenimiento programado',
        asunto: 'Programar mantenimiento',
        mensaje:
          'Deseamos programar un mantenimiento para: \n\nEquipo/servicio: \nHorario preferido: \nObservaciones: ',
        keywords: ['mantenimiento', 'revision', 'revisión', 'programar', 'preventivo'],
      },
      {
        label: 'Impresora o periférico con falla',
        asunto: 'Falla en impresora o periférico',
        mensaje:
          'Una impresora o periférico no funciona correctamente.\n\nDispositivo: \nProblema observado: \nDesde cuándo ocurre: ',
        keywords: ['impresora', 'periferico', 'periférico', 'no imprime', 'escáner', 'scanner'],
      },
    ],
  },
  general: {
    categories: [
      'Soporte técnico',
      'Mantenimiento',
      'Redes e infraestructura',
      'Software y sistemas',
      'Seguridad',
      'Otro',
    ],
    frecuentes: [
      {
        label: 'Equipo informático con falla',
        asunto: 'Equipo informático con falla',
        mensaje:
          'Uno de nuestros equipos dejó de funcionar correctamente.\n\nEquipo afectado: \nUbicación: \nDesde cuándo ocurre: \nMensaje de error (si aplica): ',
        keywords: ['equipo', 'computadora', 'laptop', 'pc', 'falla'],
      },
      {
        label: 'Internet o red lenta',
        asunto: 'Problema de conectividad',
        mensaje:
          'Estamos experimentando problemas de internet o la red está muy lenta.\n\nZona afectada: \nDesde cuándo ocurre: \n¿Qué equipos se ven afectados?: ',
        keywords: ['internet', 'red', 'lento', 'wifi', 'conexión', 'conexion'],
      },
      {
        label: 'Acceso a correo o sistemas',
        asunto: 'No puedo acceder a mis cuentas',
        mensaje:
          'No puedo iniciar sesión en una de nuestras cuentas o sistemas.\n\nServicio afectado: \nCorreo/usuario: \nMensaje de error: ',
        keywords: ['correo', 'email', 'password', 'contraseña', 'clave', 'acceso', 'login'],
      },
      {
        label: 'Solicitud de cotización',
        asunto: 'Solicitud de cotización',
        mensaje:
          'Nos gustaría recibir una cotización para: \n\nDetalle del requerimiento: \nCantidad aproximada: \nFecha tentativa: ',
        keywords: ['cotizacion', 'cotización', 'precio', 'presupuesto', 'cuanto'],
      },
      {
        label: 'Impresora no imprime',
        asunto: 'La impresora no funciona',
        mensaje:
          'La impresora no responde o no imprime.\n\nModelo: \nDesde cuándo ocurre: \nMensaje de error: ',
        keywords: ['impresora', 'imprimir', 'imprime', 'print'],
      },
    ],
  },
}

// Tipos de proyecto de la API → grupo de issues del formulario.
const TYPE_TO_GROUP: Record<string, keyof typeof ISSUE_GROUPS> = {
  LANDING: 'web',
  WEBSITE: 'web',
  WEBAPP: 'web',
  ECOMMERCE: 'web',
  SOFTWARE: 'software',
  MAINTENANCE: 'maintenance',
}

function groupForType(type?: string): IssueGroup {
  return ISSUE_GROUPS[(type && TYPE_TO_GROUP[type]) || 'general']
}

export default function NewPortalRequestPage() {
  const router = useRouter()
  const [asunto, setAsunto] = useState('')
  const [categoria, setCategoria] = useState('')
  const [servicio, setServicio] = useState(OTRO_SERVICIO)
  const [mensaje, setMensaje] = useState('')
  const [services, setServices] = useState<PortalProject[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [asuntoFocus, setAsuntoFocus] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const asuntoBoxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    getPortalProjects()
      .then((data) => setServices(data.filter((p) => p.status !== 'ARCHIVED')))
      .catch(() => setServices([]))
  }, [])

  const selectedService = services.find((s) => s.id === servicio)
  const group = groupForType(servicio === OTRO_SERVICIO ? undefined : selectedService?.type)

  // Categoría por defecto: la primera del grupo activo.
  useEffect(() => {
    setCategoria(group.categories[0])
  }, [servicio, selectedService?.type]) // eslint-disable-line react-hooks/exhaustive-deps

  // Desplegable de sugerencias: filtra las plantillas frecuentes según las
  // palabras clave que el cliente va escribiendo en el asunto.
  const suggestions = useMemo<IssueTemplate[]>(() => {
    const text = asunto.trim().toLowerCase()
    if (!text) return group.frecuentes.slice(0, 5)
    return group.frecuentes
      .filter((item) => item.keywords.some((kw) => text.includes(kw)))
      .slice(0, 5)
  }, [asunto, group])

  const dropdownOpen = asuntoFocus && suggestions.length > 0

  function applyTemplate(item: IssueTemplate) {
    setAsunto(item.asunto)
    setMensaje(item.mensaje)
    setError('')
    setAsuntoFocus(false)
    setActiveIndex(-1)
  }

  function onAsuntoKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!dropdownOpen) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, -1))
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault()
      applyTemplate(suggestions[activeIndex])
    } else if (event.key === 'Escape') {
      setAsuntoFocus(false)
      setActiveIndex(-1)
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError('')

    if (asunto.trim().length < 2) {
      setError('Escribe un asunto para tu solicitud.')
      return
    }
    if (mensaje.trim().length < 10) {
      setError('Describe tu solicitud con al menos 10 caracteres.')
      return
    }

    setLoading(true)
    try {
      const servicioNombre =
        servicio === OTRO_SERVICIO ? undefined : selectedService?.name
      const request = await createPortalRequest({
        asunto: asunto.trim(),
        mensaje: servicioNombre
          ? `${mensaje.trim()}\n\nServicio relacionado: ${servicioNombre}`
          : mensaje.trim(),
        categoria: categoria || undefined,
      })
      router.replace(`/portal/solicitudes/${request.id}`)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo registrar la solicitud.')
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PortalPageHeader
        title="Nueva solicitud"
        description="Cuéntanos qué necesitas y nuestro equipo de soporte te responderá desde este portal."
        action={
          <Link
            href="/portal/solicitudes"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="size-4" />
            Volver
          </Link>
        }
      />

      <form
        onSubmit={onSubmit}
        className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm"
        noValidate
      >
        <PortalSelect
          id="servicio"
          label="¿Sobre qué servicio es tu solicitud?"
          hint="Las categorías y sugerencias se ajustan al tipo de servicio elegido."
          value={servicio}
          onChange={setServicio}
          options={[
            { value: OTRO_SERVICIO, label: 'Otro / Ningún servicio en particular' },
            ...services.map((service) => ({
              value: service.id,
              label: service.name,
              hint: projectTypeLabel(service.type),
            })),
          ]}
        />

        <PortalSelect
          id="categoria"
          label="Categoría"
          value={categoria}
          onChange={setCategoria}
          options={group.categories.map((option) => ({
            value: option,
            label: option,
          }))}
        />

        <div ref={asuntoBoxRef} className="relative">
          <label htmlFor="asunto" className="text-sm font-medium text-foreground">
            Asunto
          </label>
          <input
            id="asunto"
            type="text"
            required
            maxLength={120}
            value={asunto}
            onChange={(event) => {
              setAsunto(event.target.value)
              setActiveIndex(-1)
            }}
            onFocus={() => setAsuntoFocus(true)}
            onBlur={() => setAsuntoFocus(false)}
            onKeyDown={onAsuntoKeyDown}
            placeholder="Ej.: La página muestra un error 500"
            className={fieldClass}
            role="combobox"
            aria-expanded={dropdownOpen}
            aria-controls="asunto-sugerencias"
            aria-autocomplete="list"
          />

          {dropdownOpen ? (
            <ul
              id="asunto-sugerencias"
              role="listbox"
              aria-label="Sugerencias de asunto"
              className="absolute inset-x-0 top-full z-20 mt-1.5 overflow-hidden rounded-xl border border-border bg-card shadow-lg animate-in fade-in slide-in-from-top-1 duration-150"
            >
              {suggestions.map((item, index) => (
                <li key={item.label} role="option" aria-selected={index === activeIndex}>
                  <button
                    type="button"
                    // mousedown para que se ejecute antes del blur del input.
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => applyTemplate(item)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn(
                      'flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left transition-colors',
                      index === activeIndex
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground hover:bg-muted'
                    )}
                  >
                    <Zap
                      className={cn(
                        'size-3.5 shrink-0',
                        index === activeIndex ? 'text-primary' : 'text-muted-foreground'
                      )}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {item.asunto}
                      </span>
                      <span className="block truncate text-[11px] text-muted-foreground">
                        {item.label}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <label htmlFor="mensaje" className="text-sm font-medium text-foreground">
            Mensaje
          </label>
          <textarea
            id="mensaje"
            required
            minLength={10}
            maxLength={4000}
            rows={6}
            value={mensaje}
            onChange={(event) => setMensaje(event.target.value)}
            placeholder="Describe el problema o la solicitud con el mayor detalle posible."
            className={fieldClass}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            {mensaje.trim().length}/4000
          </p>
        </div>

        {error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <div className="flex items-center justify-end gap-3">
          <Link
            href="/portal/solicitudes"
            className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-muted"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? <Loader2 className="size-4 animate-spin" /> : null}
            Enviar solicitud
          </button>
        </div>
      </form>
    </div>
  )
}
