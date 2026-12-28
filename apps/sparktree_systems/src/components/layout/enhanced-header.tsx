'use client'

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Cable,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock,
  Code2,
  Compass,
  Cpu,
  FileText,
  FolderKanban,
  Globe,
  GraduationCap,
  HardDrive,
  Headset,
  Home,
  Laptop,
  LayoutTemplate,
  Lightbulb,
  Loader2,
  Mail,
  Menu,
  Monitor,
  MousePointer2,
  Network,
  Package,
  Phone,
  Plug,
  Printer,
  Route,
  Scale,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Store,
  Tag,
  UserRound,
  Workflow,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { FaTeamspeak } from 'react-icons/fa6'
import { categories as catalogCategories } from '@/lib/catalog'
import {
  popularSearches,
  quickSearchLinks,
  searchSiteGrouped,
  type SiteSearchType,
} from '@/lib/site-search'
import {
  mainNav,
  itServicesMenu,
  infrastructureMenu,
  softwareDevMenu,
  companyMenu,
  type NavMenuItem,
} from '@/lib/navigation'
import { storeUrl } from '@/lib/store-url'

// ─── Hook: click outside ─────────────────────────────────────────────────────────────────

function useOnClickOutside(ref: React.RefObject<HTMLElement | null>, handler: () => void) {
  useEffect(() => {
    const listener = (e: MouseEvent | TouchEvent) => {
      const target = e.target
      if (target instanceof Element && target.closest('[data-nav-dropdown]')) return
      if (!ref.current || ref.current.contains(target as Node)) return
      handler()
    }
    document.addEventListener('mousedown', listener)
    document.addEventListener('touchstart', listener)
    return () => {
      document.removeEventListener('mousedown', listener)
      document.removeEventListener('touchstart', listener)
    }
  }, [ref, handler])
}

// ─── Componente: Icono mapeador ───────────────────────────────────────────────────────────

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Boxes,
  Cable,
  CircleHelp,
  Code2,
  Compass,
  Cpu,
  FolderKanban,
  Globe,
  GraduationCap,
  HardDrive,
  Headset,
  Laptop,
  LayoutTemplate,
  Lightbulb,
  Mail,
  Monitor,
  MousePointer2,
  Network,
  Package,
  Plug,
  Printer,
  Route,
  Server,
  ShieldCheck,
  Sparkles,
  Store,
  Workflow,
  Wrench,
  Zap,
}

function getIcon(iconName: string) {
  return iconMap[iconName] || MousePointer2
}

const sectionIcons: Record<string, React.ElementType> = {
  inicio: Home,
  nosotros: Compass,
  'servicios-ti': Headset,
  'infraestructura-ti': Network,
  'desarrollo-de-software': Code2,
  tienda: Store,
  portal: UserRound,
}

// Bloque de medios del menú móvil: carrusel de recursos destacados
const mobileMenuMediaItems: {
  href: string
  image: string
  video?: string
  eyebrow: string
  title: string
  description: string
}[] = [
  {
    href: '/sistemas',
    image: '/images/heros/Sistemaswebamedida.jpeg',
    eyebrow: 'Recurso destacado',
    title: 'Sistemas web a la medida',
    description: 'Conoce cómo diseñamos software que se adapta a tu operación.',
  },
  {
    href: '/servicios',
    image: '/images/heros/serviciosdeti.jpeg',
    eyebrow: 'Soluciones TI',
    title: 'Soporte para empresas',
    description: 'Planes de soporte gestionado con SLA y monitoreo continuo.',
  },
  {
    href: '/productos',
    image: '/images/heros/Bannerinicio.jpg',
    eyebrow: 'Catálogo',
    title: 'Equipos y componentes',
    description: 'Laptops, servidores, monitores y accesorios tecnológicos.',
  },
  {
    href: '/proyectos',
    image: '/images/heros/Consultoriayproyectos.jpg',
    eyebrow: 'Soluciones',
    title: 'Proyectos y productos',
    description: 'Explora productos digitales y ejemplos de aplicación empresarial.',
  },
]

// ─── Componente: Mobile Accordion ─────────────────────────────────────────────────────────────

function MobileAccordion({
  label,
  isOpen,
  onToggle,
  children,
  badge,
  active,
  icon: Icon,
  count,
}: {
  label: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
  badge?: string
  active?: boolean
  icon?: React.ElementType
  count?: number
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl transition-colors duration-300 ${
        isOpen ? 'bg-[#f8fafc]/70' : active ? 'bg-tint-blue/20' : ''
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-3 px-3.5 py-3 text-left transition-colors hover:bg-muted/50"
      >
        {Icon && (
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
              isOpen
                ? 'bg-[#334155] text-white'
                : active
                ? 'bg-tint-blue text-blue-ink'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <Icon className="size-4" />
          </span>
        )}

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span
              className={`text-base font-bold leading-tight transition-colors duration-200 ${
                isOpen || active ? 'text-blue-ink' : 'text-foreground'
              }`}
            >
              {label}
            </span>
            {active && !isOpen && <span className="size-1.5 shrink-0 rounded-full bg-[#334155]" />}
            {badge && (
              <span className="shrink-0 rounded-full bg-tint-blue px-2 py-0.5 text-[10px] font-bold text-blue-ink">
                {badge}
              </span>
            )}
          </span>
          <span className="mt-0.5 block truncate text-[10.5px] font-medium text-muted-foreground">
            {isOpen ? 'Toca para cerrar' : `${count ?? 0} opciones`}
          </span>
        </span>

        <span
          className={`grid size-7 shrink-0 place-items-center rounded-full transition-all duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
            isOpen
              ? 'rotate-180 bg-[#334155] text-white'
              : 'bg-muted text-muted-foreground'
          }`}
        >
          <ChevronDown className="size-3.5" />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-[280ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        inert={!isOpen}
      >
        <div className="overflow-hidden">
          <div
            className={`bg-[#f8fafc]/80 p-2 transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
              isOpen ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
            }`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Componente: Mega menú con vista previa ──────────────────────────────────────────────

const menuPhotos: Record<string, string> = {
  '/nosotros': 'nosotros-equipo.webp',
  '/proyectos': 'home-operacion.webp',
  '/como-trabajamos': 'como-trabajamos-proceso.webp',
  '/preguntas-frecuentes': 'soporte-remoto.webp',
  '/#ecosistema': 'sistemas-software.webp',
  '/contacto': 'contacto-oficina.webp',
  '/servicios/soporte-tecnico': 'servicios-soporte.webp',
  '/servicios/mantenimiento-de-equipos': 'mantenimiento-equipos.webp',
  '/servicios/instalacion-de-software': 'sistemas-software.webp',
  '/servicios/configuracion-de-impresoras': 'contacto-oficina.webp',
  '/servicios/soporte-empresarial': 'soporte-remoto.webp',
  '/servicios#alquiler': 'alquiler-equipos.webp',
  '/servicios/redes-y-conectividad': 'infraestructura-red.webp',
  '/servicios/cableado-estructurado': 'mantenimiento-equipos.webp',
  '/servicios/implementacion-de-infraestructura': 'home-operacion.webp',
  '/servicios/equipamiento-tecnologico-empresarial': 'alquiler-equipos.webp',
  '/sistemas/creacion-de-paginas-web': 'sistemas-software.webp',
  '/sistemas/sistemas-web-a-medida': 'home-operacion.webp',
  '/sistemas/sistemas-de-gestion-empresarial': 'proyectos-documentacion.webp',
  '/sistemas/automatizacion-de-procesos': 'como-trabajamos-proceso.webp',
  '/sistemas/integraciones-y-api': 'infraestructura-red.webp',
  '/sistemas/consultoria-y-proyectos-personalizados': 'nosotros-equipo.webp',
}

function MegaDropdown({
  items,
  sectionLabel,
  onClose,
}: {
  items: NavMenuItem[]
  sectionLabel: string
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  useOnClickOutside(ref, onClose)

  const isItemActive = (href: string) => {
    const [path, hash] = href.split('#')
    if (!pathname || hash) return false
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  const options = items.filter((item) => item.variant !== 'general')
  const general = items.find((item) => item.variant === 'general')
  const [activeIndex, setActiveIndex] = useState(() => {
    const current = options.findIndex((item) => isItemActive(item.href))
    return current >= 0 ? current : 0
  })
  const [placement, setPlacement] = useState<{ left: number; top: number; caret: number } | null>(
    null,
  )
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null)
  const previousIndex = useRef(activeIndex)

  // Vista previa: crossfade real entre la opción saliente y la entrante.
  useEffect(() => {
    if (previousIndex.current === activeIndex) return
    setLeavingIndex(previousIndex.current)
    previousIndex.current = activeIndex
    const timer = window.setTimeout(() => setLeavingIndex(null), 220)
    return () => window.clearTimeout(timer)
  }, [activeIndex])

  // Ancla el panel al botón del menú y lo mantiene dentro de la pantalla.
  useLayoutEffect(() => {
    const update = () => {
      const panel = ref.current
      const anchor = panel?.parentElement?.getBoundingClientRect()
      if (!panel || !anchor) return
      const header = document.querySelector('header')?.getBoundingClientRect()
      const width = panel.offsetWidth
      const margin = 16
      const triggerCenter = anchor.left + anchor.width / 2
      const left = Math.min(Math.max(anchor.left, margin), window.innerWidth - width - margin)
      setPlacement({
        left,
        top: (header?.bottom ?? anchor.bottom) + 8,
        caret: Math.min(Math.max(triggerCenter - left, 22), width - 22),
      })
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  if (options.length === 0) return null

  const total = options.length
  const gridColumns = total === 4 ? 'grid-cols-2' : 'grid-cols-3'
  const preview = options[Math.min(activeIndex, total - 1)]
  const goTo = (index: number) => setActiveIndex(((index % total) + total) % total)

  const renderPreviewContent = (index: number) => {
    const item = options[Math.min(index, total - 1)]
    const photo = menuPhotos[item.href] ?? 'home-operacion.webp'
    return (
      <>
        <Image
          src={`/images/secciones/${photo}`}
          alt=""
          fill
          sizes="300px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15, 23, 42,0.12),rgba(15, 23, 42,0.4)_32%,#0f172a_80%)]" />
        <div className="absolute inset-x-5 bottom-14">
          <p className="text-balance text-[19px] font-semibold leading-[1.15] tracking-tight">{item.label}</p>
          {item.desc && <p className="mt-2 text-[13px] leading-[1.4] text-slate-200">{item.desc}</p>}
        </div>
      </>
    )
  }

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={sectionLabel}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose()
      }}
      style={{
        left: placement?.left ?? 0,
        top: placement?.top ?? 0,
        visibility: placement ? 'visible' : 'hidden',
      }}
      className="fixed z-[60] w-[896px] origin-top max-w-[calc(100vw-2rem)] rounded-2xl border border-border/80 bg-card p-3.5 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-2 zoom-in-[98%] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
    >
      <span
        aria-hidden="true"
        className="absolute -top-2 size-4 rotate-45 rounded-[3px] border-l border-t border-border/80 bg-card shadow-[-3px_-3px_8px_-4px_rgba(15,23,42,0.18)]"
        style={{ left: (placement?.caret ?? 22) - 8 }}
      />

      <div
        className="overflow-y-auto overscroll-contain"
        style={{ maxHeight: `calc(100dvh - ${placement?.top ?? 0}px - 3rem)` }}
      >
        <div className="flex h-[21rem] items-stretch gap-3">
          <div className={`grid min-w-0 flex-1 grid-rows-2 gap-2 ${gridColumns}`}>
            {options.map((item, index) => {
              const active = isItemActive(item.href)
              const selected = index === activeIndex
              const Icon = item.icon ? getIcon(item.icon) : MousePointer2
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  aria-current={active ? 'page' : undefined}
                  style={{ animationDelay: `${50 + Math.min(index, 6) * 18}ms` }}
                  className={`group relative flex h-full min-w-0 justify-center animate-in fade-in slide-in-from-top-1 fill-mode-both flex-col gap-1.5 rounded-xl border p-3 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none ${
                    selected
                      ? 'border-[#334155]/30 bg-tint-blue/45 shadow-[0_10px_24px_-20px_rgba(51,65,85,0.6)]'
                      : 'border-transparent hover:border-border hover:bg-muted/60'
                  }`}
                >
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-xl border transition-colors duration-150 ${
                      selected
                        ? 'border-[#334155]/25 bg-card text-[#334155]'
                        : 'border-border bg-muted text-muted-foreground group-hover:border-[#334155]/20 group-hover:text-blue-ink'
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span
                    className={`text-[12.5px] font-semibold leading-snug ${
                      selected ? 'text-blue-ink' : 'text-foreground'
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.desc && (
                    <span className="text-[11px] leading-snug text-muted-foreground">
                      {item.desc}
                    </span>
                  )}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 size-1.5 rounded-full bg-[#334155]"
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Minicarrusel de vista previa + enlace general */}
          <div className="flex w-[296px] shrink-0 flex-col gap-2.5">
            <div className="relative isolate flex flex-1 flex-col justify-end overflow-hidden rounded-2xl bg-[#0f172a] text-white ring-1 ring-inset ring-white/10">
              {leavingIndex !== null && leavingIndex !== activeIndex && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
                  {renderPreviewContent(leavingIndex)}
                </div>
              )}
              <Link
                key={preview.href}
                href={preview.href}
                onClick={onClose}
                className="group absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-slate-200 motion-safe:animate-in motion-safe:fade-in duration-200"
              >
                {renderPreviewContent(activeIndex)}
                <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-[#0f172a]/65 ring-1 ring-white/30 transition-transform group-hover:scale-110">
                  <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
              </Link>

              <div className="relative mx-5 flex h-12 items-center justify-between gap-2 border-t border-white/15">
                <div className="flex items-center">
                  {options.map((item, index) => (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => goTo(index)}
                      aria-label={`Ver ${item.label}`}
                      aria-pressed={index === activeIndex}
                      className="group grid size-6 place-items-center rounded-full"
                    >
                      <span className={`h-1 w-4 rounded-full transition-colors ${index === activeIndex ? 'bg-slate-300' : 'bg-white/30 group-hover:bg-white/70'}`} />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex - 1)}
                    aria-label="Opción anterior"
                    className="grid size-8 place-items-center rounded-full border border-white/25 bg-white/10 text-white/85 transition-colors hover:bg-white/20 hover:text-white"
                  >
                    <ChevronLeft aria-hidden="true" className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex + 1)}
                    aria-label="Opción siguiente"
                    className="grid size-8 place-items-center rounded-full border border-white/25 bg-white/10 text-white/85 transition-colors hover:bg-white/20 hover:text-white"
                  >
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </div>
            </div>

            {general && (
              <Link
                href={general.href}
                onClick={onClose}
                aria-current={isItemActive(general.href) ? 'page' : undefined}
                className="flex h-11 items-center justify-between rounded-xl bg-[#f1f5f9] px-4 text-[13px] font-semibold text-[#1e293b] transition-colors hover:bg-[#f1f5f9] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#334155]"
              >
                {general.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function ActiveIndicator({ onDark = false }: { onDark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-3 bottom-0.5 h-[2px] rounded-full ${onDark
        ? 'bg-gradient-to-r from-[#64748b] to-[#cbd5e1]'
        : 'bg-gradient-to-r from-[#334155] via-[#334155] to-[#334155]'
        }`}
    />
  )
}

// ─── Componente: Search Autocomplete ─────────────────────────────────────────────────────

const RECENT_SEARCHES_KEY = 'fj-recent-searches'
const MAX_RECENT = 5

function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) || '[]')
  } catch {
    return []
  }
}

function saveRecentSearch(term: string) {
  if (typeof window === 'undefined') return
  const recent = getRecentSearches().filter((s) => s !== term)
  recent.unshift(term)
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recent.slice(0, MAX_RECENT)))
}

function removeRecentSearch(term: string) {
  if (typeof window === 'undefined') return
  const recent = getRecentSearches().filter((s) => s !== term)
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recent))
}

type DropdownType = SiteSearchType | 'recent'

type DropdownItem = {
  id: string
  group: string
  type: DropdownType
  label: string
  sublabel?: string
  href: string
  image?: string
}

const groupIcons: Record<string, React.ElementType> = {
  Recientes: Clock,
  Explorar: Compass,
  Categorías: Tag,
  'Desarrollo de software': Code2,
  Servicios: Wrench,
  Secciones: FileText,
  Legal: Scale,
}

const typeIcons: Record<DropdownType, React.ElementType> = {
  system: Code2,
  service: Wrench,
  category: Tag,
  page: FileText,
  legal: Scale,
  recent: Clock,
}

function SearchAutocomplete({
  query,
  setQuery,
  onSubmit,
  onNavigate,
  variant = 'desktop',
}: {
  query: string
  setQuery: (q: string) => void
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  onNavigate?: () => void
  variant?: 'desktop' | 'mobile'
}) {
  const router = useRouter()
  const [focused, setFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  // Load recent searches on mount
  useEffect(() => {
    setRecentSearches(getRecentSearches())
  }, [])

  // Compute suggestions
  const suggestions = useMemo((): DropdownItem[] => {
    const trimmed = query.trim()

    if (!trimmed) {
      // Recent searches + popular categories + quick access to main sections
      const recents: DropdownItem[] = recentSearches.map((term) => ({
        id: `recent-${term}`,
        group: 'Recientes',
        type: 'recent' as const,
        label: term,
        href: `/buscar?q=${encodeURIComponent(term)}`,
      }))

      const popularCategories: DropdownItem[] = catalogCategories.slice(0, 4).map((category) => ({
        id: `quick-category-${category}`,
        group: 'Categorías',
        type: 'category' as const,
        label: category,
        sublabel: 'Categoría de la tienda',
        href: storeUrl(`/productos?categoria=${encodeURIComponent(category)}`),
      }))

      const quickLinks: DropdownItem[] = quickSearchLinks.map((link) => ({
        id: `quick-${link.href}`,
        group: 'Explorar',
        type: 'page' as const,
        label: link.label,
        sublabel: link.description,
        href: link.href,
      }))

      return [...recents, ...popularCategories, ...quickLinks]
    }

    return searchSiteGrouped(trimmed, { perType: 2, maxGroups: 5 }).flatMap((group) =>
      group.items.map((item) => ({
        id: item.id,
        group: group.label,
        type: item.type,
        label: item.title,
        sublabel: item.description,
        href: item.href,
        image: item.image,
      })),
    )
  }, [query, recentSearches])

  const showDropdown = focused && (suggestions.length > 0 || query.trim().length > 0)

  // Reset index when suggestions change
  useEffect(() => {
    setActiveIndex(-1)
  }, [suggestions])

  // Click outside
  useEffect(() => {
    const handler = (e: MouseEvent | TouchEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setFocused(false)
      }
    }
    document.addEventListener('mousedown', handler)
    document.addEventListener('touchstart', handler)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('touchstart', handler)
    }
  }, [])

  const navigate = useCallback(
    (result: DropdownItem) => {
      if (query.trim()) {
        saveRecentSearch(query.trim())
        setRecentSearches(getRecentSearches())
      }
      setFocused(false)
      onNavigate?.()
      router.push(result.href)
    },
    [query, router, onNavigate],
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!showDropdown) return

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0))
          break
        case 'ArrowUp':
          e.preventDefault()
          setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1))
          break
        case 'Enter':
          if (activeIndex >= 0 && suggestions[activeIndex]) {
            e.preventDefault()
            navigate(suggestions[activeIndex])
          }
          break
        case 'Escape':
          setFocused(false)
          inputRef.current?.blur()
          break
      }
    },
    [showDropdown, activeIndex, suggestions, navigate],
  )

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex < 0 || !listRef.current) return
    const items = listRef.current.querySelectorAll('[data-search-item]')
    items[activeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (query.trim()) {
      saveRecentSearch(query.trim())
      setRecentSearches(getRecentSearches())
    }
    setFocused(false)
    onSubmit(e)
  }

  const handleDeleteRecent = (term: string, e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    removeRecentSearch(term)
    setRecentSearches(getRecentSearches())
  }

  const isDesktop = variant === 'desktop'
  const listboxId = `search-suggestions-${variant}`
  const optionId = (index: number) => `search-item-${variant}-${index}`

  return (
    <div ref={containerRef} className={isDesktop ? 'relative hidden w-full max-w-2xl md:block' : 'relative mb-4'}>
      <form onSubmit={handleSubmit}>
        <span className="sr-only">Buscar en todo el sitio</span>
        <Search
          className={`pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 transition-colors ${
            focused ? 'text-blue-ink' : 'text-muted-foreground'
          } ${isDesktop ? 'left-3.5' : 'left-3'}`}
        />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={isDesktop ? 'Buscar servicios, soluciones o secciones...' : 'Buscar en SparkTree...'}
          autoComplete="off"
          enterKeyHint="search"
          role="combobox"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-activedescendant={activeIndex >= 0 ? optionId(activeIndex) : undefined}
          className={`w-full rounded-lg border bg-muted text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#334155] focus:bg-card focus:ring-2 focus:ring-[#334155]/15 ${
            isDesktop
              ? 'h-11 border-border pl-10 pr-28'
              : 'h-11 rounded-xl border-border pl-9 pr-[5.75rem] shadow-xs'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              inputRef.current?.focus()
            }}
            aria-label="Limpiar búsqueda"
            className={`absolute top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-border hover:text-muted-foreground ${
              isDesktop ? 'right-20' : 'right-[4.4rem]'
            }`}
          >
            <X className="size-3.5" />
          </button>
        )}
        <button
          type="submit"
          className={`absolute font-bold text-white transition hover:bg-[#1e293b] ${
            isDesktop
              ? 'right-1.5 top-1.5 h-8 rounded-lg bg-[#334155] px-4 text-xs'
              : 'right-1.5 top-1 h-9 rounded-lg bg-[#334155] px-3 text-xs'
          }`}
        >
          Buscar
        </button>
      </form>

      {/* Autocomplete dropdown */}
      {showDropdown && (
        <div
          id={listboxId}
          role="listbox"
          ref={listRef}
          className={`overflow-y-auto overscroll-contain rounded-xl border border-border bg-card shadow-[0_12px_40px_rgba(15,23,42,0.12)] animate-in fade-in slide-in-from-top-1 duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:animate-none ${
            isDesktop
              ? 'absolute left-0 right-0 top-full z-[80] mt-1.5 max-h-[420px]'
              : 'relative z-10 mt-2 max-h-[min(52vh,420px)] shadow-[0_18px_36px_-28px_rgba(15,23,42,0.35)]'
          }`}
        >
          {/* Section label */}
          {query.trim() && (
            <div className="flex items-center gap-1.5 border-b border-border px-3.5 pb-1.5 pt-3">
              <Sparkles className="size-3 text-blue-ink" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Sugerencias</span>
              <span className="ml-auto rounded-full bg-tint-blue px-1.5 py-0.5 text-[9px] font-bold text-blue-ink">
                {suggestions.length}
              </span>
            </div>
          )}

          {query.trim() && suggestions.length === 0 && (
            <div className="px-3.5 pb-3.5 pt-2.5">
              <p className="text-sm font-semibold text-foreground">
                Sin resultados para &quot;{query.trim()}&quot;
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Prueba con alguna de estas búsquedas:</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground transition hover:border-[#334155]/40 hover:text-blue-ink"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-1.5">
            {suggestions.map((result, index) => {
              const GroupIcon = groupIcons[result.group] ?? Search
              const TypeIcon = typeIcons[result.type]
              const showGroupLabel = index === 0 || suggestions[index - 1].group !== result.group

              return (
                <div key={result.id}>
                  {showGroupLabel && (
                    <div className="flex items-center gap-1.5 px-3 pb-1 pt-2.5">
                      <GroupIcon className="size-3 text-muted-foreground" aria-hidden="true" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                        {result.group}
                      </span>
                    </div>
                  )}

                  <div
                    id={optionId(index)}
                    data-search-item
                    role="option"
                    tabIndex={-1}
                    aria-selected={activeIndex === index}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => navigate(result)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      activeIndex === index ? 'bg-tint-blue' : 'hover:bg-muted'
                    }`}
                  >
                    {/* Icon */}
                    <div
                      className={`flex size-9 shrink-0 items-center justify-center rounded-lg border ${
                        result.type === 'category' || result.type === 'system'
                          ? 'border-blue-ink/25 bg-tint-blue text-blue-ink'
                          : 'border-border bg-muted text-muted-foreground'
                      }`}
                    >
                      <TypeIcon className="size-3.5" aria-hidden="true" />
                    </div>

                    {/* Text */}
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-sm font-medium ${
                        activeIndex === index ? 'text-blue-ink' : 'text-foreground'
                      }`}>
                        {result.label}
                      </p>
                      {result.sublabel && (
                        <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                          {result.sublabel}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    {result.type === 'recent' ? (
                      <button
                        type="button"
                        onClick={(e) => handleDeleteRecent(result.label, e)}
                        className="shrink-0 rounded-md p-1 text-muted-foreground/60 transition-colors hover:bg-red-500/10 hover:text-red-400"
                        aria-label={`Eliminar "${result.label}" de recientes`}
                      >
                        <X className="size-3" />
                      </button>
                    ) : (
                      <ArrowUpRight className={`size-3.5 shrink-0 ${
                        activeIndex === index ? 'text-blue-ink' : 'text-muted-foreground/60'
                      }`} />
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Footer */}
          {query.trim() && (
            <div className="border-t border-border px-3.5 py-2.5">
              <button
                type="button"
                onClick={() => {
                  saveRecentSearch(query.trim())
                  setRecentSearches(getRecentSearches())
                  setFocused(false)
                  onNavigate?.()
                  router.push(`/buscar?q=${encodeURIComponent(query.trim())}`)
                }}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold text-blue-ink transition-colors hover:bg-tint-blue"
              >
                <Search className="size-3.5" />
                Ver todos los resultados para &quot;{query.trim()}&quot;
                <ArrowRight className="ml-auto size-3.5" />
              </button>
            </div>
          )}

          {/* Keyboard hint */}
          <div className="hidden items-center gap-3 border-t border-border px-3.5 py-2 md:flex">
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[9px]">↑↓</kbd>
              navegar
            </span>
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[9px]">Enter</kbd>
              seleccionar
            </span>
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[9px]">Esc</kbd>
              cerrar
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Componente: Aviso de redirección a la tienda ────────────────────────────────────────

function StoreRedirectDialog({ onClose }: { onClose: () => void }) {
  const storeHref = storeUrl('/productos')
  const [leaving, setLeaving] = useState(false)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const storeLabel = useMemo(() => {
    try {
      const host = new URL(storeHref).host
      return /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host)
        ? 'Tienda oficial del ecosistema'
        : host
    } catch {
      return 'SparkTree Store'
    }
  }, [storeHref])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => ctaRef.current?.focus(), 80)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center p-3 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-[#0f172a]/75 backdrop-blur-md animate-in fade-in duration-200 ease-out motion-reduce:animate-none"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="store-redirect-title"
        aria-describedby="store-redirect-description"
        className="relative w-full max-w-[520px] overflow-hidden rounded-[28px] bg-white text-slate-900 shadow-[0_40px_120px_-40px_rgba(2,6,23,0.75)] animate-in fade-in zoom-in-[98%] slide-in-from-bottom-2 duration-[260ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:animate-none"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-[#475569] via-[#334155] to-[#1e293b] px-6 pb-6 pt-5 text-white sm:px-8 sm:pt-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-white/15 blur-[70px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 bottom-0 size-48 rounded-full bg-[#cbd5e1]/25 blur-[80px]"
          />

          <div className="relative flex items-center justify-between gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/sparktree-horizontal.png"
              alt="SparkTree Store"
              className="h-8 w-auto object-contain sm:h-9"
            />
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#cbd5e1] opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-[#cbd5e1]" />
                </span>
                Tienda oficial
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar aviso"
                className="grid size-9 place-items-center rounded-full border border-white/25 bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <h2
            id="store-redirect-title"
            className="relative mt-5 font-heading text-[1.45rem] font-bold leading-snug tracking-[-0.02em] sm:text-2xl"
          >
            Tu próximo equipo está en SparkTree Store
          </h2>
          <p
            id="store-redirect-description"
            className="relative mt-2 max-w-[42ch] text-[13px] leading-relaxed text-white/80"
          >
            Hardware, redes y periféricos con stock y precios actualizados. Vas a salir de
            SparkTree Systems para completar tu compra en la tienda.
          </p>
        </div>

        <div className="px-6 pb-5 pt-5 sm:px-8">
          <ul className="grid grid-cols-3 gap-2">
            {[
              { icon: Package, label: 'Stock real' },
              { icon: Tag, label: 'Precios en línea' },
              { icon: ShieldCheck, label: 'Garantía de marca' },
            ].map((item) => (
              <li
                key={item.label}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center"
              >
                <item.icon className="size-4 text-[#334155]" aria-hidden="true" />
                <span className="text-[10.5px] font-semibold leading-tight text-slate-600">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
            <Globe className="size-4 shrink-0 text-[#334155]" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Destino
              </span>
              <span className="block truncate text-xs font-semibold text-slate-800">
                {storeLabel}
              </span>
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
              Seguro
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-50/70 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="order-2 text-[11px] leading-4 text-slate-400 sm:order-1">
            Se abrirá en esta pestaña.
          </p>
          <div className="order-1 flex flex-col gap-2 sm:order-2 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155]/30"
            >
              Seguir aquí
            </button>
            <a
              ref={ctaRef}
              id="store-redirect-cta"
              href={storeHref}
              onClick={() => setLeaving(true)}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#64748b] to-[#334155] px-5 text-sm font-bold text-white shadow-[0_16px_32px_-16px_rgba(51,65,85,0.85)] transition hover:from-[#334155] hover:to-[#64748b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155]/45"
            >
              {leaving ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Abriendo tienda…
                </>
              ) : (
                <>
                  Entrar a la tienda
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </>
              )}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function subscribeToScroll(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

function getScrollSnapshot() {
  return window.scrollY > 0
}

function getServerScrollSnapshot() {
  return false
}

// ─── Componente: Enhanced Header ─────────────────────────────────────────────────────────

export function EnhancedHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null)
  const [redirectOpen, setRedirectOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [mobileMediaIndex, setMobileMediaIndex] = useState(0)
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrollSnapshot, getServerScrollSnapshot)

  // Carrusel de media del menú móvil: rota cada 5 segundos
  useEffect(() => {
    if (!menuOpen) return
    const interval = setInterval(() => {
      setMobileMediaIndex((prev) => (prev + 1) % mobileMenuMediaItems.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [menuOpen])

  const companyRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const infrastructureRef = useRef<HTMLDivElement>(null)
  const softwareRef = useRef<HTMLDivElement>(null)
  const mobileNavIntent = useRef(false)
  const mobileMenuPushed = useRef(false)
  const mobileMenuOpenedHref = useRef('')
  const dropdownSourceRef = useRef<'hover' | 'click' | null>(null)
  const dropdownHoverOpenTimerRef = useRef<number | null>(null)
  const dropdownHoverCloseTimerRef = useRef<number | null>(null)

  const clearDropdownHoverTimers = useCallback(() => {
    if (dropdownHoverOpenTimerRef.current !== null) {
      window.clearTimeout(dropdownHoverOpenTimerRef.current)
      dropdownHoverOpenTimerRef.current = null
    }
    if (dropdownHoverCloseTimerRef.current !== null) {
      window.clearTimeout(dropdownHoverCloseTimerRef.current)
      dropdownHoverCloseTimerRef.current = null
    }
  }, [])

  const closeAll = useCallback(() => {
    clearDropdownHoverTimers()
    dropdownSourceRef.current = null
    setOpenDropdown(null)
  }, [clearDropdownHoverTimers])

  useEffect(() => () => clearDropdownHoverTimers(), [clearDropdownHoverTimers])

  useOnClickOutside(companyRef, () => { if (openDropdown === 'nosotros') closeAll() })
  useOnClickOutside(servicesRef, () => { if (openDropdown === 'servicios-ti') closeAll() })
  useOnClickOutside(infrastructureRef, () => { if (openDropdown === 'infraestructura-ti') closeAll() })
  useOnClickOutside(softwareRef, () => { if (openDropdown === 'desarrollo-de-software') closeAll() })

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAll()
        setMenuOpen(false)
        setOpenMobileSection(null)
        setRedirectOpen(false)
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [closeAll])

  // Bloquea el scroll de la página mientras el menú móvil está abierto.
  useEffect(() => {
    if (!menuOpen) return

    const { body, documentElement } = document
    const previousBodyOverflow = body.style.overflow
    const previousBodyPaddingRight = body.style.paddingRight
    const previousHtmlOverflow = documentElement.style.overflow
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth

    documentElement.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      documentElement.style.overflow = previousHtmlOverflow
      body.style.overflow = previousBodyOverflow
      body.style.paddingRight = previousBodyPaddingRight
    }
  }, [menuOpen])

  useEffect(() => {
    setMenuOpen(false)
    closeAll()
    setOpenMobileSection(null)
  }, [pathname, closeAll])

  // El botón "Atrás" del navegador cierra el menú móvil antes de abandonar la página.
  useEffect(() => {
    if (!menuOpen || typeof window === 'undefined') return

    mobileMenuOpenedHref.current = window.location.href
    window.history.pushState({ ...(window.history.state ?? {}), __fjMobileMenu: true }, '')
    mobileMenuPushed.current = true

    const handlePopState = () => {
      mobileMenuPushed.current = false
      setMenuOpen(false)
      setOpenMobileSection(null)
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
      const shouldRestore =
        mobileMenuPushed.current &&
        !mobileNavIntent.current &&
        window.history.state?.__fjMobileMenu === true &&
        window.location.href === mobileMenuOpenedHref.current
      mobileMenuPushed.current = false
      if (shouldRestore) window.history.back()
    }
  }, [menuOpen])

  const closeMobileMenu = () => {
    setMenuOpen(false)
    setOpenMobileSection(null)
  }

  const markMobileNavigation = () => {
    mobileNavIntent.current = true
    setMenuOpen(false)
    setOpenMobileSection(null)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      window.setTimeout(() => {
        mobileNavIntent.current = false
      }, 700)
    }
  }

  const submitSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const term = query.trim()
    if (menuOpen) markMobileNavigation()
    if (!term) {
      setMenuOpen(false)
      setOpenMobileSection(null)
      setRedirectOpen(true)
      return
    }
    router.push(`/buscar?q=${encodeURIComponent(term)}`)
  }

  const isPathActive = (href: string) => {
    if (!pathname) return false
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const isActive = (item: { href: string; activeExact?: string[]; activeMatch?: string[] }) =>
    (item.activeExact ?? []).some((path) => pathname === path) ||
    (item.activeMatch ?? [item.href]).some(isPathActive)

  const isExternalHref = (href: string) => /^https?:\/\//.test(href)

  const openStoreRedirect = () => {
    setMenuOpen(false)
    setOpenMobileSection(null)
    setRedirectOpen(true)
  }

  const openDropdownOnHover = (key: string) => {
    clearDropdownHoverTimers()
    if (openDropdown === key && dropdownSourceRef.current !== null) return

    dropdownHoverOpenTimerRef.current = window.setTimeout(() => {
      dropdownHoverOpenTimerRef.current = null
      dropdownSourceRef.current = 'hover'
      setOpenDropdown(key)
    }, 120)
  }

  const closeDropdownOnHover = () => {
    clearDropdownHoverTimers()
    if (dropdownSourceRef.current !== 'hover') return

    dropdownHoverCloseTimerRef.current = window.setTimeout(() => {
      dropdownHoverCloseTimerRef.current = null
      const activeElement = document.activeElement
      if (activeElement instanceof Element && activeElement.closest('[data-nav-dropdown]')) return

      dropdownSourceRef.current = null
      setOpenDropdown(null)
    }, 180)
  }

  const toggle = (key: string) => {
    clearDropdownHoverTimers()
    if (openDropdown === key && dropdownSourceRef.current === 'hover') {
      dropdownSourceRef.current = 'click'
      return
    }

    const next = openDropdown === key ? null : key
    dropdownSourceRef.current = next ? 'click' : null
    setOpenDropdown(next)
  }
  const toggleMobile = (key: string) => setOpenMobileSection((prev) => (prev === key ? null : key))

  return (
    <>
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#1e293b] shadow-lg shadow-slate-950/20'
          : 'border-b border-border bg-card'
      }`}
    >
      <div className="mx-auto flex h-[calc(var(--site-header-height)-1px)] max-w-[1400px] items-center gap-3 px-3 sm:px-4 lg:px-8 xl:gap-5">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 sm:gap-3 group"
            aria-label="SparkTree Systems · Inicio"
            onClick={() => { setMenuOpen(false); closeAll() }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Logotipo_SparkTree_Systems.svg"
              alt="SparkTree Systems"
              className={`h-12 w-auto object-contain transition-[transform,filter] duration-300 group-hover:scale-105 sm:h-16 lg:h-18 ${scrolled ? 'brightness-0 invert' : 'brightness-0 dark:invert'
                }`}
            />
          </Link>

          {/* Navegación principal (escritorio) */}
          <div className="hidden min-w-0 flex-1 lg:block">
            <nav className="flex items-center" aria-label="Navegación principal">
            <div className="flex flex-1 items-center justify-center gap-0.5 xl:gap-1">
            {mainNav.filter((link) => !link.highlight).map((link, index) => {
              const active = isActive(link)
              const itemTone = scrolled
                ? active
                  ? 'text-white'
                  : 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                : active
                  ? 'text-blue-ink'
                  : 'text-muted-foreground hover:text-blue-ink'
              const dropdownKey = link.label.toLowerCase().replace(/ /g, '-')
              const refMap: Record<string, React.RefObject<HTMLDivElement | null>> = {
                nosotros: companyRef,
                'servicios-ti': servicesRef,
                'infraestructura-ti': infrastructureRef,
                'desarrollo-de-software': softwareRef,
              }
              const itemsMap: Record<string, NavMenuItem[]> = {
                nosotros: companyMenu,
                'servicios-ti': itServicesMenu,
                'infraestructura-ti': infrastructureMenu,
                'desarrollo-de-software': softwareDevMenu,
              }

              return (
                <div
                  key={index}
                  className="relative"
                  ref={refMap[dropdownKey]}
                  data-nav-dropdown={link.hasMenu ? dropdownKey : undefined}
                  onPointerEnter={link.hasMenu ? (event) => {
                    if (event.pointerType === 'mouse') openDropdownOnHover(dropdownKey)
                  } : undefined}
                  onPointerLeave={link.hasMenu ? (event) => {
                    if (event.pointerType === 'mouse') closeDropdownOnHover()
                  } : undefined}
                >
                  {link.hasMenu ? (
                    <>
                      <button
                        type="button"
                        onClick={() => toggle(dropdownKey)}
                        aria-expanded={openDropdown === dropdownKey}
                        aria-haspopup="dialog"
                        aria-current={active ? 'page' : undefined}
                        className={`relative flex h-11 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-[13px] font-semibold transition-colors xl:px-3 xl:text-sm ${itemTone}`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`size-3.5 transition-transform duration-200 ${openDropdown === dropdownKey ? 'rotate-180' : ''}`}
                        />
                        {active && <ActiveIndicator onDark={scrolled} />}
                      </button>
                      {openDropdown === dropdownKey && (
                        <MegaDropdown
                          items={itemsMap[dropdownKey] || []}
                          sectionLabel={link.label}
                          onClose={closeAll}
                        />
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={(event) => {
                        if (!isExternalHref(link.href)) return
                        event.preventDefault()
                        openStoreRedirect()
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`relative flex h-11 items-center gap-1 whitespace-nowrap rounded-lg px-2 text-[13px] font-semibold transition-colors xl:px-3 xl:text-sm ${itemTone}`}
                    >
                      {link.label}
                      {isExternalHref(link.href) && (
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      )}
                      {active && <ActiveIndicator onDark={scrolled} />}
                    </Link>
                  )}
                </div>
              )
            })}
            </div>

            {/* CTAs: Portal y Asesoría */}
            <div className="flex shrink-0 items-center gap-2">
              {mainNav
                .filter((link) => link.highlight)
                .map((link) => {
                  const active = isActive(link)
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-label="Portal de clientes"
                      aria-current={active ? 'page' : undefined}
                      className={`group relative flex h-10 items-center whitespace-nowrap rounded-xl px-3.5 text-[13px] font-bold transition-colors duration-300 xl:px-4 xl:text-sm ${
                        scrolled
                          ? 'bg-white text-[#475569] hover:bg-[#f1f5f9]'
                          : 'bg-gradient-to-r from-[#475569] to-[#64748b] text-white shadow-[0_12px_26px_-16px_rgba(100,116,139,0.95)] hover:from-[#64748b] hover:to-[#475569]'
                      } ${active ? (scrolled ? 'ring-2 ring-[#64748b]/60' : 'ring-2 ring-white/60') : ''}`}
                    >
                      <UserRound aria-hidden="true" className="mr-1.5 size-4 shrink-0" />
                      <span>{link.label}</span>
                      <span
                        className={`inline-flex h-4 max-w-0 items-center overflow-hidden rounded-full text-[9px] font-bold uppercase leading-none tracking-wider opacity-0 transition-[max-width,opacity,margin,padding] duration-300 group-hover:ml-1.5 group-hover:max-w-[72px] group-hover:px-1.5 group-hover:opacity-100 group-focus-visible:ml-1.5 group-focus-visible:max-w-[72px] group-focus-visible:px-1.5 group-focus-visible:opacity-100 ${
                          scrolled ? 'bg-[#475569]/12 text-[#475569]' : 'bg-white/20 text-white'
                        }`}
                      >
                        Clientes
                      </span>
                    </Link>
                  )
                })}
              <Link
                href="/contacto"
                className={`flex h-10 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-[13px] font-semibold transition-colors xl:px-4 xl:text-sm ${scrolled
                  ? 'bg-white text-[#1e293b] hover:bg-[#f1f5f9]'
                  : 'bg-gradient-to-r from-[#334155] to-[#1e293b] text-white hover:from-[#1e293b] hover:to-[#334155]'
                  }`}
              >
                <FaTeamspeak aria-hidden="true" className="size-4" />
                <span>Asesoría</span>
              </Link>
            </div>
            </nav>
          </div>

          {/* Botón de menú móvil */}
          <button
            type="button"
            onClick={() => (menuOpen ? closeMobileMenu() : setMenuOpen(true))}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className={`ml-auto grid size-11 place-items-center rounded-xl border transition-colors lg:hidden ${scrolled
              ? 'border-white/20 text-white hover:bg-white/10'
              : 'border-border text-muted-foreground hover:border-[#334155]/30 hover:bg-muted hover:text-blue-ink'
              }`}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
      </div>
    </header>

    {/* Menú móvil */}
    {menuOpen && (
      <>
        {/* Backdrop oscuro con blur y fade suave */}
        <div
          className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-[240ms] ease-out motion-reduce:animate-none lg:hidden"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />

        {/* Drawer lateral con animación fluida */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className="fixed inset-0 z-[110] flex flex-col overflow-hidden bg-card animate-in slide-in-from-right duration-[320ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:animate-none lg:hidden"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-[#334155] via-[#64748b] to-[#334155]"
          />

          {/* Cabecera fija */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/70 px-4 pb-3 pt-[calc(env(safe-area-inset-top,0px)+0.75rem)]">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 group"
              aria-label="SparkTree Systems · Inicio"
              onClick={() => {
                markMobileNavigation()
                closeAll()
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/Logotipo_SparkTree_Systems.svg"
                alt="SparkTree Systems"
                className="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105 brightness-0 dark:invert sm:h-16 lg:h-18"
              />
            </Link>

            <button
              type="button"
              onClick={closeMobileMenu}
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-muted/50 text-muted-foreground transition-colors hover:border-[#334155]/30 hover:bg-muted hover:text-blue-ink"
              aria-label="Cerrar menú"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Contenido desplazable */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-3.5 py-4 sm:px-6">
            <div className="mx-auto w-full max-w-lg">
            {/* Buscador móvil con autocompletado */}
            <SearchAutocomplete
              query={query}
              setQuery={setQuery}
              onSubmit={submitSearch}
              onNavigate={markMobileNavigation}
              variant="mobile"
            />

            {/* Navegación principal móvil */}
            <nav className="space-y-1.5" aria-label="Navegación móvil">
              {mainNav.map((link, index) => {
                const active = isActive(link)
                const dropdownKey = link.label.toLowerCase().replace(/ /g, '-')
                const isSectionOpen = openMobileSection === dropdownKey

                const getSubmenu = () => {
                  switch (dropdownKey) {
                    case 'nosotros':
                      return companyMenu
                    case 'servicios-ti':
                      return itServicesMenu
                    case 'infraestructura-ti':
                      return infrastructureMenu
                    case 'desarrollo-de-software':
                      return softwareDevMenu
                    default:
                      return []
                  }
                }

                return (
                  <div key={index}>
                    {link.hasMenu ? (
                      <MobileAccordion
                        label={link.label}
                        isOpen={isSectionOpen}
                        onToggle={() => toggleMobile(dropdownKey)}
                        active={active}
                        icon={sectionIcons[dropdownKey]}
                        count={getSubmenu().filter((item) => item.variant !== 'general').length}
                      >
                        <div className="space-y-1.5">
                          {getSubmenu().map((item, itemIdx) => {
                            const isItemActive = isPathActive(item.href)
                            const isGeneral = item.variant === 'general'
                            const ItemIcon = item.icon ? getIcon(item.icon) : null
                            return (
                              <div
                                key={`${item.href}-${itemIdx}`}
                                className={`${isGeneral ? 'mt-3' : ''} ${
                                  isSectionOpen
                                    ? 'animate-in fade-in slide-in-from-top-1 fill-mode-both duration-[220ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:animate-none'
                                    : ''
                                }`}
                                style={{ animationDelay: isSectionOpen ? `${Math.min(itemIdx, 7) * 22}ms` : undefined }}
                              >
                                <Link
                                  href={item.href}
                                  onClick={markMobileNavigation}
                                  aria-current={isItemActive ? 'page' : undefined}
                                  className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors ${
                                    isGeneral
                                      ? 'bg-[#334155] text-white shadow-[0_8px_20px_-14px_rgba(51,65,85,0.9)] hover:bg-[#1e293b]'
                                      : isItemActive
                                        ? 'bg-tint-blue/70 text-blue-ink'
                                        : 'text-foreground/85 hover:bg-card hover:text-blue-ink'
                                  }`}
                                >
                                  {isGeneral ? (
                                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/15 text-white">
                                      <ArrowRight className="size-3.5" />
                                    </span>
                                  ) : ItemIcon ? (
                                    <span
                                      className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${
                                        isItemActive
                                          ? 'bg-card text-blue-ink'
                                          : 'bg-card text-muted-foreground group-hover:text-blue-ink'
                                      }`}
                                    >
                                      <ItemIcon className="size-3.5" />
                                    </span>
                                  ) : null}
                                  <div className="min-w-0 flex-1">
                                    <span
                                      className={`block text-[13px] font-bold leading-snug tracking-tight ${
                                        isGeneral
                                          ? ''
                                          : isItemActive
                                            ? 'text-blue-ink'
                                            : 'text-foreground/85 group-hover:text-blue-ink'
                                      }`}
                                    >
                                      {item.label}
                                    </span>
                                    {item.desc && !isGeneral && (
                                      <span className="mt-0.5 block text-[10.5px] leading-snug text-muted-foreground group-hover:text-muted-foreground">
                                        {item.desc}
                                      </span>
                                    )}
                                  </div>
                                  {isGeneral ? (
                                    <ArrowRight className="size-3.5 shrink-0" />
                                  ) : isItemActive ? (
                                    <span className="size-1.5 shrink-0 rounded-full bg-[#334155]" />
                                  ) : (
                                    <ChevronRight className="size-3.5 shrink-0 text-muted-foreground group-hover:text-blue-ink" />
                                  )}
                                </Link>
                              </div>
                            )
                          })}
                        </div>
                      </MobileAccordion>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={(event) => {
                          if (isExternalHref(link.href)) {
                            event.preventDefault()
                            openStoreRedirect()
                            return
                          }
                          markMobileNavigation()
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={
                          link.highlight
                            ? 'group relative mt-2 flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#475569] to-[#64748b] px-4 py-3.5 text-white shadow-[0_16px_34px_-20px_rgba(100,116,139,0.95)] transition-transform hover:-translate-y-px'
                            : `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 transition-colors ${
                                active
                                  ? 'bg-tint-blue/40 text-blue-ink'
                                  : 'text-foreground hover:bg-muted/60 hover:text-blue-ink'
                              }`
                        }
                      >
                        {link.highlight && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full bg-white/15 blur-2xl"
                          />
                        )}
                        {(() => {
                          const PlainIcon = sectionIcons[dropdownKey]
                          return PlainIcon ? (
                            <span
                              className={`relative grid size-10 shrink-0 place-items-center rounded-xl transition-colors ${
                                link.highlight
                                  ? 'bg-white/15 text-white'
                                  : active
                                    ? 'bg-tint-blue text-blue-ink'
                                    : 'bg-muted text-muted-foreground group-hover:text-blue-ink'
                              }`}
                            >
                              <PlainIcon className="size-5" />
                            </span>
                          ) : null
                        })()}
                        <span className="relative min-w-0 flex-1">
                          <span
                            className={`flex items-center gap-2 text-base font-bold ${
                              link.highlight ? 'text-white' : active ? 'text-blue-ink' : 'text-foreground'
                            }`}
                          >
                            {link.label}
                            {link.highlight && (
                              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                                Clientes
                              </span>
                            )}
                          </span>
                          <span
                            className={`mt-0.5 block text-[10.5px] font-medium ${
                              link.highlight ? 'text-white/75' : 'text-muted-foreground'
                            }`}
                          >
                            {link.highlight
                              ? 'Solicitudes, proyectos y cotizaciones'
                              : isExternalHref(link.href)
                                ? 'Catálogo en línea'
                                : 'Página principal'}
                          </span>
                        </span>
                        {link.highlight ? (
                          <ArrowUpRight className="relative size-5 shrink-0 text-white" />
                        ) : isExternalHref(link.href) ? (
                          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-blue-ink" />
                        ) : (
                          <ChevronRight className="size-4 shrink-0 text-muted-foreground group-hover:text-blue-ink" />
                        )}
                      </Link>
                    )}
                  </div>
                )
              })}
            </nav>

            <Link
              href={mobileMenuMediaItems[mobileMediaIndex].href}
              onClick={markMobileNavigation}
              className="group relative mt-5 block overflow-hidden rounded-2xl bg-slate-900 text-white shadow-[0_18px_40px_-28px_rgba(15,23,42,0.65)]"
            >
              <span className="block aspect-[16/9]">
                {mobileMenuMediaItems[mobileMediaIndex].video ? (
                  <video
                    className="h-full w-full object-cover"
                    src={mobileMenuMediaItems[mobileMediaIndex].video}
                    poster={mobileMenuMediaItems[mobileMediaIndex].image}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <Image
                    width={640}
                    height={360}
                    sizes="(max-width: 640px) 90vw, 480px"
                    src={mobileMenuMediaItems[mobileMediaIndex].image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"
              />
              <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-blue-ink">
                <ArrowUpRight className="size-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 block p-3.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {mobileMenuMediaItems[mobileMediaIndex].eyebrow}
                </span>
                <span className="mt-1.5 block text-[15px] font-bold leading-snug">{mobileMenuMediaItems[mobileMediaIndex].title}</span>
                <span className="mt-0.5 block line-clamp-2 text-[11px] leading-snug text-white/75">
                  {mobileMenuMediaItems[mobileMediaIndex].description}
                </span>
              </span>
            </Link>
            
            {/* Indicadores del carrusel */}
            <div className="mt-3 flex justify-center gap-1.5">
              {mobileMenuMediaItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setMobileMediaIndex(index)}
                  className={`h-1.5 w-6 rounded-full transition-all ${
                    index === mobileMediaIndex ? 'bg-[#334155]' : 'bg-muted-foreground/30'
                  }`}
                  aria-label={`Ir a slide ${index + 1}`}
                />
              ))}
            </div>
            </div>
          </div>

          {/* Acciones fijas al pie */}
          <div className="shrink-0 border-t border-border/70 bg-card px-3.5 pb-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] pt-3 sm:px-6">
            <div className="mx-auto w-full max-w-lg">
            <Link
              href="/contacto"
              onClick={markMobileNavigation}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#334155] to-[#1e293b] px-4 py-3 text-[15px] font-bold text-white shadow-[0_10px_24px_-16px_rgba(51,65,85,0.9)] transition hover:from-[#1e293b] hover:to-[#334155]"
            >
              <FaTeamspeak aria-hidden="true" className="size-4" />
              <span>Asesoría</span>
            </Link>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-medium text-muted-foreground">
              <a
                href="tel:+51999888777"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 transition-colors hover:bg-muted hover:text-blue-ink"
              >
                <Phone className="size-3.5 text-blue-ink" />
                <span>+51 999 888 777</span>
              </a>
              <span aria-hidden="true" className="hidden size-1 rounded-full bg-border min-[360px]:block" />
              <a
                href="mailto:ventas@fjsolutions.pe"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 transition-colors hover:bg-muted hover:text-blue-ink"
              >
                <Mail className="size-3.5 text-blue-ink" />
                <span>ventas@fjsolutions.pe</span>
              </a>
            </div>
            </div>
          </div>
        </div>
      </>
    )}

    {redirectOpen && <StoreRedirectDialog onClose={() => setRedirectOpen(false)} />}
    </>
  )
}
