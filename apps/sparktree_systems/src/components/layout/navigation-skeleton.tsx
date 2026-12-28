'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { PageSkeleton } from '@/components/layout/page-skeleton'
import { PortalPageSkeleton } from '@/components/portal/portal-skeleton'

const PROGRESS_DELAY = 40
const SKELETON_DELAY = 650
const SAFETY_TIMEOUT = 12000

function getInternalTarget(element: Element | null): string | null {
  const anchor = element?.closest('a[href]')
  if (!anchor || anchor.getAttribute('target') === '_blank' || anchor.hasAttribute('download')) return null
  const href = anchor.getAttribute('href') ?? ''
  if (!href || href.startsWith('//') || href.startsWith('#') || /^(https?:|mailto:|tel:|javascript:)/.test(href)) {
    return null
  }
  const [path] = href.split('#')
  return path || null
}

export function NavigationSkeleton() {
  const pathname = usePathname()
  const router = useRouter()
  const [showProgress, setShowProgress] = useState(false)
  const [showSkeleton, setShowSkeleton] = useState(false)
  const [pendingPath, setPendingPath] = useState<string | null>(null)
  const progressTimer = useRef<number | null>(null)
  const skeletonTimer = useRef<number | null>(null)
  const safetyTimer = useRef<number | null>(null)
  const prefetched = useRef(new Set<string>())

  const clearTimers = () => {
    if (progressTimer.current) window.clearTimeout(progressTimer.current)
    if (skeletonTimer.current) window.clearTimeout(skeletonTimer.current)
    if (safetyTimer.current) window.clearTimeout(safetyTimer.current)
    progressTimer.current = null
    skeletonTimer.current = null
    safetyTimer.current = null
  }

  useEffect(() => {
    clearTimers()
    setShowProgress(false)
    setShowSkeleton(false)
    setPendingPath(null)
  }, [pathname])

  useEffect(() => {
    if (!showSkeleton) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [showSkeleton])

  useEffect(() => {
    const prefetchLink = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return
      const path = getInternalTarget(target)
      if (!path || path === window.location.pathname || prefetched.current.has(path)) return
      prefetched.current.add(path)
      router.prefetch(path)
    }

    const onPointerEnter = (event: PointerEvent) => prefetchLink(event.target)
    const onFocusIn = (event: FocusEvent) => prefetchLink(event.target)

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element)) return
      const path = getInternalTarget(event.target)
      if (!path) return

      const here = `${window.location.pathname}${window.location.search}`
      if (path === window.location.pathname || path === here) return

      clearTimers()
      setPendingPath(path)
      progressTimer.current = window.setTimeout(() => setShowProgress(true), PROGRESS_DELAY)
      skeletonTimer.current = window.setTimeout(() => setShowSkeleton(true), SKELETON_DELAY)
      safetyTimer.current = window.setTimeout(() => {
        setShowProgress(false)
        setShowSkeleton(false)
      }, SAFETY_TIMEOUT)
    }

    document.addEventListener('pointerenter', onPointerEnter, true)
    document.addEventListener('focusin', onFocusIn, true)
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('pointerenter', onPointerEnter, true)
      document.removeEventListener('focusin', onFocusIn, true)
      document.removeEventListener('click', onClick, true)
      clearTimers()
    }
  }, [router])

  return (
    <>
      {showProgress && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2.5px] overflow-hidden bg-transparent"
        >
          <div className="nav-progress-bar h-full w-full bg-gradient-to-r from-[#334155] via-[#64748b] to-[#cbd5e1] shadow-[0_0_8px_rgba(100,116,139,0.65)]" />
        </div>
      )}
      {showSkeleton && (
        <div className="fixed inset-0 z-[70] overflow-y-auto bg-card">
          {pendingPath?.startsWith('/portal') ? <PortalPageSkeleton /> : <PageSkeleton />}
        </div>
      )}
    </>
  )
}
