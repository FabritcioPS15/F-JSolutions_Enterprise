'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const STORAGE_KEY = 'sparktree:cookie-consent'

type ConsentChoice = 'accepted' | 'necessary'

function hasConsent(): boolean {
  try {
    return Boolean(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return false
  }
}

export function CookieConsent() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  const isExcluded =
    pathname.startsWith('/portal') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/registro')

  useEffect(() => {
    if (isExcluded) return
    // Pequeño retraso para no competir con la animación de entrada de la página.
    const timer = setTimeout(() => {
      if (!hasConsent()) setVisible(true)
    }, 1200)
    return () => clearTimeout(timer)
  }, [isExcluded])

  function choose(choice: ConsentChoice) {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, at: new Date().toISOString() })
      )
    } catch {
      // Sin almacenamiento disponible: igual se oculta el aviso.
    }
    setVisible(false)
  }

  if (!visible || isExcluded) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[80] animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <div className="border-t border-border bg-card/95 shadow-[0_-18px_50px_-24px_rgba(10,28,46,0.5)] backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-3 px-4 py-3 sm:flex-row sm:gap-6 sm:px-6 sm:py-5 lg:px-8">
          {/* Logo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Logotipo_SparkTree_Systems.svg"
            alt="SparkTree Systems"
            className="hidden h-11 w-auto shrink-0 object-contain sm:block lg:h-12"
          />

          {/* Texto */}
          <p className="min-w-0 flex-1 text-center text-xs leading-relaxed text-muted-foreground sm:text-left sm:text-sm">
            Usamos cookies para mejorar tu experiencia y analizar el tráfico.
            Consulta nuestra{' '}
            <Link
              href="/politica-de-privacidad"
              className="font-semibold text-blue-ink underline decoration-[#00B8D9]/60 underline-offset-2 transition-colors hover:text-[#0F86B8]"
            >
              política de privacidad
            </Link>
            .
          </p>

          {/* Acciones */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => choose('necessary')}
              className="inline-flex h-11 items-center justify-center rounded-xl border-2 border-foreground/20 bg-card px-6 text-sm font-extrabold text-foreground transition-all hover:border-foreground/50 hover:bg-muted"
            >
              Denegar
            </button>
            <button
              type="button"
              onClick={() => choose('accepted')}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#1769AA] to-[#0F86B8] px-8 text-sm font-extrabold text-white shadow-[0_16px_36px_-14px_rgba(23,105,170,1)] ring-2 ring-[#1769AA]/40 transition-all hover:-translate-y-0.5 hover:from-[#12568C] hover:to-[#00A9C7] hover:shadow-[0_20px_44px_-14px_rgba(23,105,170,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Permitir
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
