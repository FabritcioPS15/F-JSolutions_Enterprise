'use client'

import { useEffect, useState } from 'react'
import { Check, Moon, Palette, Sun } from 'lucide-react'
import {
  PORTAL_ACCENTS,
  applyPortalAccent,
  applyPortalThemeMode,
  readStoredPortalAccent,
  readStoredPortalTheme,
  type PortalAccentId,
  type PortalThemeMode,
} from '@/lib/portal/theme'
import { cn } from '@/lib/utils'

export function PortalPersonalizePanel({
  compact = false,
}: {
  compact?: boolean
}) {
  const [mode, setMode] = useState<PortalThemeMode>('light')
  const [accent, setAccent] = useState<PortalAccentId>('blue')

  useEffect(() => {
    const initialMode = readStoredPortalTheme()
    const initialAccent = readStoredPortalAccent()
    setMode(initialMode)
    setAccent(initialAccent)
    applyPortalAccent(initialAccent)
  }, [])

  const selectMode = (next: PortalThemeMode) => {
    setMode(next)
    applyPortalThemeMode(next)
  }

  const selectAccent = (next: PortalAccentId) => {
    setAccent(next)
    applyPortalAccent(next)
  }

  return (
    <div className={cn('space-y-3', compact ? 'px-1 py-1' : 'px-3 py-2.5')}>
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          <Palette className="size-3.5" aria-hidden="true" />
          Personalizar
        </span>
      </div>

      {/* Modo claro / oscuro */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-muted/60 p-1">
        <button
          type="button"
          onClick={() => selectMode('light')}
          aria-pressed={mode === 'light'}
          className={cn(
            'inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition',
            mode === 'light'
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Sun className="size-3.5" aria-hidden="true" />
          Claro
        </button>
        <button
          type="button"
          onClick={() => selectMode('dark')}
          aria-pressed={mode === 'dark'}
          className={cn(
            'inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition',
            mode === 'dark'
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Moon className="size-3.5" aria-hidden="true" />
          Oscuro
        </button>
      </div>

      {/* 5 colores de acento */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        {PORTAL_ACCENTS.map((option) => {
          const active = accent === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => selectAccent(option.id)}
              title={option.label}
              aria-label={`Color ${option.label}`}
              aria-pressed={active}
              className={cn(
                'grid size-8 place-items-center rounded-full transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-card',
                active && 'ring-2 ring-foreground/70 ring-offset-2 ring-offset-card'
              )}
              style={{
                background: `linear-gradient(135deg, ${option.accent}, ${option.dark})`,
              }}
            >
              {active && <Check className="size-3.5 text-white" aria-hidden="true" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
