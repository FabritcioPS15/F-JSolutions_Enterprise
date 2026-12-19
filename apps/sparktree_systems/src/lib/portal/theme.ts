export type PortalThemeMode = 'light' | 'dark'

export type PortalAccentId = 'blue' | 'teal' | 'slate' | 'indigo' | 'emerald'

export type PortalAccentOption = {
  id: PortalAccentId
  label: string
  accent: string
  light: string
  dark: string
  deep: string
}

export const PORTAL_THEME_STORAGE_KEY = 'fj-theme'
export const PORTAL_ACCENT_STORAGE_KEY = 'fj-portal-accent'

export const PORTAL_ACCENTS: PortalAccentOption[] = [
  {
    id: 'blue',
    label: 'Azul',
    accent: '#1769AA',
    light: '#60A5FA',
    dark: '#12568C',
    deep: '#0B1F33',
  },
  {
    id: 'teal',
    label: 'Teal',
    accent: '#0F766E',
    light: '#2DD4BF',
    dark: '#115E59',
    deep: '#042F2E',
  },
  {
    id: 'indigo',
    label: 'Índigo',
    accent: '#4338CA',
    light: '#818CF8',
    dark: '#3730A3',
    deep: '#1E1B4B',
  },
  {
    id: 'emerald',
    label: 'Esmeralda',
    accent: '#047857',
    light: '#34D399',
    dark: '#065F46',
    deep: '#022C22',
  },
  {
    id: 'slate',
    label: 'Grafito',
    accent: '#475569',
    light: '#94A3B8',
    dark: '#334155',
    deep: '#0F172A',
  },
]

export function getPortalAccentOption(id?: string | null): PortalAccentOption {
  return PORTAL_ACCENTS.find((option) => option.id === id) ?? PORTAL_ACCENTS[0]
}

export function applyPortalThemeMode(mode: PortalThemeMode) {
  const root = document.documentElement
  root.classList.toggle('dark', mode === 'dark')
  root.classList.toggle('light', mode === 'light')
  root.style.colorScheme = mode
  try {
    localStorage.setItem(PORTAL_THEME_STORAGE_KEY, mode)
  } catch {
    /* almacenamiento bloqueado */
  }
}

export function applyPortalAccent(accentId: PortalAccentId) {
  const option = getPortalAccentOption(accentId)
  const root = document.documentElement
  root.style.setProperty('--portal-accent', option.accent)
  root.style.setProperty('--portal-accent-light', option.light)
  root.style.setProperty('--portal-accent-dark', option.dark)
  root.style.setProperty('--portal-accent-deep', option.deep)
  root.dataset.portalAccent = option.id
  try {
    localStorage.setItem(PORTAL_ACCENT_STORAGE_KEY, option.id)
  } catch {
    /* almacenamiento bloqueado */
  }
}

export function readStoredPortalTheme(): PortalThemeMode {
  try {
    const saved = localStorage.getItem(PORTAL_THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    /* ignorar */
  }
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function readStoredPortalAccent(): PortalAccentId {
  try {
    const saved = localStorage.getItem(PORTAL_ACCENT_STORAGE_KEY)
    if (saved && PORTAL_ACCENTS.some((option) => option.id === saved)) {
      return saved as PortalAccentId
    }
  } catch {
    /* ignorar */
  }
  return 'blue'
}
