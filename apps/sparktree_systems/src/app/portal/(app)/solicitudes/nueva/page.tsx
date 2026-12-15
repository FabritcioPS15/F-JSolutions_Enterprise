'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { PortalPageHeader } from '@/components/portal/ui'
import { createPortalRequest } from '@/lib/portal/client'

const fieldClass =
  'mt-1.5 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15'

const categorias = [
  { value: '', label: 'Sin categoría' },
  { value: 'Soporte técnico', label: 'Soporte técnico' },
  { value: 'Mantenimiento', label: 'Mantenimiento de equipos' },
  { value: 'Redes e infraestructura', label: 'Redes e infraestructura' },
  { value: 'Software y sistemas', label: 'Software y sistemas' },
  { value: 'Seguridad', label: 'Seguridad' },
  { value: 'Otro', label: 'Otro' },
]

export default function NewPortalRequestPage() {
  const router = useRouter()
  const [asunto, setAsunto] = useState('')
  const [categoria, setCategoria] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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
      const request = await createPortalRequest({
        asunto: asunto.trim(),
        mensaje: mensaje.trim(),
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
        <div>
          <label htmlFor="asunto" className="text-sm font-medium text-foreground">
            Asunto
          </label>
          <input
            id="asunto"
            type="text"
            required
            maxLength={120}
            value={asunto}
            onChange={(event) => setAsunto(event.target.value)}
            placeholder="Ej.: Impresora de red no responde"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="categoria" className="text-sm font-medium text-foreground">
            Categoría
          </label>
          <select
            id="categoria"
            value={categoria}
            onChange={(event) => setCategoria(event.target.value)}
            className={fieldClass}
          >
            {categorias.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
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
