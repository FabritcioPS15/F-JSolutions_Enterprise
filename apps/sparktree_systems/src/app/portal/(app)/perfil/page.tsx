'use client'

import { useEffect, useState } from 'react'
import {
  Building2,
  KeyRound,
  Mail,
  MessageSquare,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import {
  PortalCard,
  PortalEmptyState,
  PortalPageHeader,
} from '@/components/portal/ui'
import { PortalDetailSkeleton } from '@/components/portal/portal-skeleton'
import { getPortalMe } from '@/lib/portal/client'
import type { PortalMe } from '@/lib/portal/types'
import { cn } from '@/lib/utils'

const methods = [
  { id: 'app', label: 'App de autenticación', desc: 'Google Authenticator, Microsoft Authenticator', icon: Smartphone },
  { id: 'sms', label: 'Mensaje de texto (SMS)', desc: 'Código al número registrado', icon: MessageSquare },
  { id: 'email', label: 'Correo electrónico', desc: 'Código enviado a tu email', icon: Mail },
]

// Patrón decorativo que simula un QR sin ser funcional.
const qrPattern = [
  '1111111010101011111111',
  '1000001011101010000001',
  '1011101001010010111010',
  '1011101011111010111010',
  '1000001000100010000001',
  '1111111010101011111111',
  '0000000101110100000000',
  '0101010110001010101010',
  '1010101001110101010101',
  '0101010100000001010101',
  '1111111001010101111111',
  '1000001011101010000001',
  '1011101001010010111010',
  '1011101011111010111010',
  '1000001000100010000001',
  '1111111010101011111111',
]

function FakeQr() {
  return (
    <div
      className="mx-auto grid w-40 grid-cols-[repeat(20,minmax(0,1fr))] gap-0 overflow-hidden rounded-xl border border-border bg-white p-2"
      role="img"
      aria-label="Código QR de demostración"
    >
      {qrPattern.map((row, r) =>
        row.split('').map((cell, c) => (
          <span
            key={`${r}-${c}`}
            className={cn('aspect-square', cell === '1' ? 'bg-slate-900' : 'bg-white')}
          />
        ))
      )}
    </div>
  )
}

export default function PortalProfilePage() {
  const [me, setMe] = useState<PortalMe | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const [twoFa, setTwoFa] = useState(false)
  const [setupOpen, setSetupOpen] = useState(false)
  const [method, setMethod] = useState('app')
  const [code, setCode] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    getPortalMe()
      .then(setMe)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function startSetup() {
    setSetupOpen(true)
    setDone(false)
    setCode('')
  }

  function confirmSetup() {
    if (code.trim().length < 4) return
    setTwoFa(true)
    setSetupOpen(false)
    setDone(true)
  }

  function disableTwoFa() {
    setTwoFa(false)
    setSetupOpen(false)
    setDone(false)
    setCode('')
  }

  if (loading) {
    return (
      <PortalDetailSkeleton />
    )
  }

  if (error || !me) {
    return (
      <PortalEmptyState
        title="No se pudo cargar tu cuenta"
        description={error || 'Inténtalo nuevamente en unos minutos.'}
      />
    )
  }

  const accountName =
    me.client?.company ?? me.user.company ?? me.user.name ?? 'Mi cuenta'
  const methodLabel = methods.find((m) => m.id === method)?.label ?? method

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PortalPageHeader
        title="Mi cuenta"
        description="Datos de tu cuenta y configuración de seguridad del portal."
      />

      <PortalCard>
        <h2 className="mb-4 font-semibold text-foreground">Datos de la cuenta</h2>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <Building2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Cuenta</dt>
              <dd className="truncate font-medium text-foreground">{accountName}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Correo de acceso</dt>
              <dd className="truncate font-medium text-foreground">{me.user.email}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <KeyRound className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Nombre de contacto</dt>
              <dd className="truncate font-medium text-foreground">{me.user.name}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Tipo de cuenta</dt>
              <dd className="font-medium text-foreground">Cliente del portal</dd>
            </div>
          </div>
        </dl>
      </PortalCard>

      <PortalCard>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-semibold text-foreground">Verificación en dos pasos</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Agrega una capa extra de seguridad a tu cuenta.
            </p>
          </div>
          {twoFa ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="size-3.5" />
              Activada
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600">
              Desactivada
            </span>
          )}
        </div>

        {done ? (
          <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            Verificación en dos pasos activada correctamente con{' '}
            <span className="font-semibold">{methodLabel.toLowerCase()}</span>. A partir de
            ahora se te pedirá un código al iniciar sesión.
          </p>
        ) : null}

        {twoFa && !setupOpen ? (
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-sm">
              <p className="font-medium text-foreground">Método activo</p>
              <p className="mt-0.5 text-muted-foreground">{methodLabel}</p>
            </div>
            <button
              type="button"
              onClick={disableTwoFa}
              className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              Desactivar verificación en dos pasos
            </button>
          </div>
        ) : null}

        {!twoFa && !setupOpen ? (
          <button
            type="button"
            onClick={startSetup}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <ShieldCheck className="size-4" />
            Configurar verificación en dos pasos
          </button>
        ) : null}

        {setupOpen ? (
          <div className="mt-5 space-y-5 border-t border-border pt-5">
            <div>
              <p className="text-sm font-medium text-foreground">1. Elige un método</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {methods.map((option) => {
                  const Icon = option.icon
                  const selected = method === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setMethod(option.id)}
                      className={cn(
                        'rounded-xl border p-3 text-left transition',
                        selected
                          ? 'border-primary bg-primary/5 ring-1 ring-primary/30'
                          : 'border-border hover:border-primary/40 hover:bg-muted/50'
                      )}
                    >
                      <Icon
                        className={cn(
                          'size-5',
                          selected ? 'text-primary' : 'text-muted-foreground'
                        )}
                      />
                      <p className="mt-2 text-xs font-semibold text-foreground">
                        {option.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                        {option.desc}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground">2. Escanea el código</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Abre tu app de autenticación y escanea este código.
              </p>
              <div className="mt-3">
                <FakeQr />
              </div>
              <p className="mt-2 text-center font-mono text-xs text-muted-foreground">
                FJ-2FA-XXXX-XXXX-XXXX
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground">3. Confirma con un código</p>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                className="mt-1.5 h-11 w-40 rounded-xl border border-border bg-card px-3 text-center font-mono text-lg tracking-[0.4em] text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={confirmSetup}
                disabled={code.trim().length < 4}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
              >
                <ShieldCheck className="size-4" />
                Activar
              </button>
              <button
                type="button"
                onClick={() => setSetupOpen(false)}
                className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-muted"
              >
                Cancelar
              </button>
            </div>
          </div>
        ) : null}

        <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
          Configuración de demostración: el flujo es visual y no verifica códigos reales
          todavía.
        </p>
      </PortalCard>
    </div>
  )
}
