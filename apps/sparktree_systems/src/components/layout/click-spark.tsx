'use client'

import { useEffect, useRef } from 'react'

const MAX_SPARKS = 14
const COLOR = '#38BDF8'

export function ClickSpark() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      const host = hostRef.current
      if (!host) return

      const sparks = host.querySelectorAll('.click-spark')
      if (sparks.length >= MAX_SPARKS) sparks[0]?.remove()

      const spark = document.createElement('div')
      spark.className = 'click-spark'
      spark.style.left = `${event.clientX}px`
      spark.style.top = `${event.clientY}px`

      host.appendChild(spark)
      window.setTimeout(() => spark.remove(), 320)
    }

    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [])

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    />
  )
}
