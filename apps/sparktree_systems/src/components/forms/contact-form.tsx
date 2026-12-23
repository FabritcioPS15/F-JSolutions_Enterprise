'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Headset,
  Loader2,
  MessageSquare,
  MonitorCog,
  Network,
  Send,
} from 'lucide-react'
import { isEmail } from '@fj-solutions/contracts/domain'
import { showcaseProducts } from '@/lib/showcase'

type ContactFormData = {
  name: string
  company: string
  email: string
  phone: string
  topic: string
  message: string
}

type FieldErrors = Partial<Record<keyof ContactFormData, string>>

const initialForm: ContactFormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  topic: 'cotizacion',
  message: '',
}

const topics = [
  {
    value: 'cotizacion',
    label: 'Cotización de equipos',
    description: 'Laptops, PCs, servidores o equipamiento de oficina',
    icon: MonitorCog,
  },
  {
    value: 'soporte',
    label: 'Soporte TI',
    description: 'Incidencias, mantenimiento preventivo o mesa de ayuda',
    icon: Headset,
  },
  {
    value: 'software',
    label: 'Proyecto de software',
    description: 'Sistemas web, automatización o integraciones',
    icon: Code2,
  },
  {
    value: 'infraestructura',
    label: 'Redes e infraestructura',
    description: 'Cableado estructurado, Wi-Fi corporativo y racks',
    icon: Network,
  },
  {
    value: 'otro',
    label: 'Otro tema',
    description: 'Consultas generales o requerimientos especiales',
    icon: MessageSquare,
  },
] as const

const fieldClass =
  'mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3 text-sm font-normal text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15'

export function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialForm)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [serverMessage, setServerMessage] = useState('')
  const [topicOpen, setTopicOpen] = useState(false)
  const topicContainerRef = useRef<HTMLDivElement>(null)
  const topicButtonRef = useRef<HTMLButtonElement>(null)
  const topicLabelId = useId()
  const topicListboxId = useId()

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('producto')
    const product = showcaseProducts.find((item) => item.slug === slug)
    if (!product) return
    setForm((current) => ({
      ...current,
      topic: 'software',
      message: `Me interesa recibir información sobre ${product.name}.`,
    }))
  }, [])

  const selectedTopic = topics.find((topic) => topic.value === form.topic) ?? topics[0]
  const SelectedTopicIcon = selectedTopic.icon

  useEffect(() => {
    if (!topicOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!topicContainerRef.current?.contains(event.target as Node)) {
        setTopicOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setTopicOpen(false)
        topicButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [topicOpen])

  const updateField = (field: keyof ContactFormData, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }))
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }))
    }
    if (status === 'error') {
      setStatus('idle')
      setServerMessage('')
    }
  }

  const validate = () => {
    const nextErrors: FieldErrors = {}

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Indícanos tu nombre.'
    }

    if (!isEmail(form.email)) {
      nextErrors.email = 'Ingresa un correo válido.'
    }

    if (form.message.trim().length < 10) {
      nextErrors.message = 'Cuéntanos un poco más (mínimo 10 caracteres).'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending' || !validate()) return

    setStatus('sending')
    setServerMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          topic: form.topic,
          message: form.message.trim(),
        }),
      })

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null

      if (!response.ok || !data?.success) {
        throw new Error(data?.message ?? 'No pudimos enviar tu mensaje. Inténtalo nuevamente.')
      }

      setStatus('success')
    } catch (error) {
      setStatus('error')
      setServerMessage(
        error instanceof Error
          ? error.message
          : 'No pudimos enviar tu mensaje. Escríbenos directamente a ventas@fjsolutions.pe.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-3xl border border-success/35 bg-card p-6 text-center shadow-[0_24px_60px_-46px_rgba(15,23,42,0.35)] sm:p-8">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-tint-green text-success">
          <CheckCircle2 aria-hidden="true" className="size-7" />
        </span>
        <h3 className="mt-4 font-heading text-xl font-bold tracking-[-0.03em] text-foreground">
          Mensaje enviado
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          Gracias{form.name ? `, ${form.name.split(' ')[0]}` : ''}. Recibimos tu consulta y te
          responderemos a <span className="font-semibold text-foreground">{form.email}</span> en
          menos de 24 horas hábiles.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setForm(initialForm)
              setErrors({})
              setStatus('idle')
            }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-bold text-foreground transition hover:border-[#1769AA]/40 hover:text-blue-ink"
          >
            Enviar otro mensaje
          </button>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-4 text-sm font-bold text-white transition hover:bg-[#12568C]"
          >
            Volver al inicio
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border bg-card p-5 shadow-[0_24px_60px_-46px_rgba(15,23,42,0.35)] sm:p-7"
    >
      <div>
        <h2 className="font-heading text-lg font-bold tracking-[-0.03em] text-foreground">
          Cuéntanos qué necesitas
        </h2>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          Los campos con <span aria-hidden="true">*</span> son obligatorios.
        </p>
      </div>

      <fieldset disabled={status === 'sending'} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-semibold text-foreground">
            Nombre completo *
            <input
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Tu nombre"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={`${fieldClass} ${errors.name ? 'border-destructive focus:border-destructive focus:ring-[#EF4444]/10' : ''}`}
            />
            {errors.name && (
              <span id="contact-name-error" className="mt-1 block text-[10px] font-normal text-destructive">
                {errors.name}
              </span>
            )}
          </label>

          <label className="block text-xs font-semibold text-foreground">
            Empresa
            <input
              value={form.company}
              onChange={(event) => updateField('company', event.target.value)}
              placeholder="Nombre de tu empresa"
              autoComplete="organization"
              className={fieldClass}
            />
          </label>

          <label className="block text-xs font-semibold text-foreground">
            Correo electrónico *
            <input
              type="email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="tu@empresa.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={`${fieldClass} ${errors.email ? 'border-destructive focus:border-destructive focus:ring-[#EF4444]/10' : ''}`}
            />
            {errors.email && (
              <span id="contact-email-error" className="mt-1 block text-[10px] font-normal text-destructive">
                {errors.email}
              </span>
            )}
          </label>

          <label className="block text-xs font-semibold text-foreground">
            Teléfono
            <input
              type="tel"
              value={form.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              placeholder="+51 999 999 999"
              autoComplete="tel"
              className={fieldClass}
            />
          </label>

          <div ref={topicContainerRef} className="relative sm:col-span-2">
            <span id={topicLabelId} className="block text-xs font-semibold text-foreground">
              ¿En qué podemos ayudarte?
            </span>
            <button
              ref={topicButtonRef}
              type="button"
              disabled={status === 'sending'}
              aria-haspopup="listbox"
              aria-expanded={topicOpen}
              aria-labelledby={topicLabelId}
              aria-controls={topicListboxId}
              onClick={() => setTopicOpen((open) => !open)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault()
                  setTopicOpen(true)
                }
              }}
              className={`mt-1.5 flex h-12 w-full items-center justify-between gap-3 rounded-xl border bg-card px-3 text-left text-sm transition outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
                topicOpen
                  ? 'border-[#1769AA] ring-2 ring-[#1769AA]/15'
                  : 'border-border hover:border-[#1769AA]/40 focus-visible:border-[#1769AA] focus-visible:ring-2 focus-visible:ring-[#1769AA]/15'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-tint-blue text-blue-ink">
                  <SelectedTopicIcon aria-hidden="true" className="size-3.5" />
                </span>
                <span className="truncate font-medium text-foreground">{selectedTopic.label}</span>
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                  topicOpen ? 'rotate-180 text-blue-ink' : ''
                }`}
              />
            </button>

            {topicOpen && (
              <div
                id={topicListboxId}
                role="listbox"
                aria-labelledby={topicLabelId}
                className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)]"
              >
                {topics.map((topic) => {
                  const Icon = topic.icon
                  const isSelected = topic.value === form.topic
                  return (
                    <button
                      key={topic.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        updateField('topic', topic.value)
                        setTopicOpen(false)
                        topicButtonRef.current?.focus()
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isSelected
                          ? 'bg-tint-blue/70 text-foreground'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-lg transition ${
                          isSelected
                            ? 'bg-[#1769AA] text-white'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold text-foreground">
                          {topic.label}
                        </span>
                        <span className="block truncate text-[11px] text-muted-foreground">
                          {topic.description}
                        </span>
                      </span>
                      {isSelected && (
                        <Check aria-hidden="true" className="size-4 shrink-0 text-blue-ink" />
                      )}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <label className="block text-xs font-semibold text-foreground sm:col-span-2">
            Mensaje *
            <textarea
              value={form.message}
              onChange={(event) => updateField('message', event.target.value)}
              placeholder="Describe tu necesidad, la cantidad de equipos, la sede o el problema que quieres resolver..."
              rows={5}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`mt-1.5 w-full resize-none rounded-xl border border-border bg-card px-3 py-2.5 text-sm font-normal text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15 ${
                errors.message ? 'border-destructive focus:border-destructive focus:ring-[#EF4444]/10' : ''
              }`}
            />
            {errors.message && (
              <span id="contact-message-error" className="mt-1 block text-[10px] font-normal text-destructive">
                {errors.message}
              </span>
            )}
          </label>
        </div>

        {status === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-destructive/35 bg-tint-red p-3 text-[11px] leading-4 text-destructive"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
            <span>
              {serverMessage} También puedes escribirnos a{' '}
              <a href="mailto:ventas@fjsolutions.pe" className="font-bold underline">
                ventas@fjsolutions.pe
              </a>
              .
            </span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-5 text-sm font-bold text-white shadow-[0_12px_28px_-16px_rgba(23,105,170,0.75)] transition hover:bg-[#12568C] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'sending' ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Enviando mensaje...
            </>
          ) : (
            <>
              Enviar mensaje
              <Send aria-hidden="true" className="size-4" />
            </>
          )}
        </button>

        <p className="text-[10px] leading-4 text-muted-foreground">
          Usamos tus datos únicamente para responder tu solicitud. No compartimos tu información con
          terceros.
        </p>
      </fieldset>
    </form>
  )
}
