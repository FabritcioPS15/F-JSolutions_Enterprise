export const QUOTE_CART_KEY = 'sparktree-systems:quote-services'
export const QUOTE_CART_EVENT = 'sparktree:quote-services'
export const MAX_QUOTE_SERVICES = 8

// El asistente se carga bajo demanda y puede montarse después del primer clic.
let pendingAddition: { slug: string; at: number } | undefined

export function takeQuoteAddition(cart: string[]) {
  const addition = pendingAddition
  pendingAddition = undefined
  return addition && Date.now() - addition.at < 5500 && cart.includes(addition.slug)
    ? addition.slug
    : undefined
}

export function readQuoteCart(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(QUOTE_CART_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((slug): slug is string => typeof slug === 'string' && slug.length > 0)
      .slice(0, MAX_QUOTE_SERVICES)
  } catch {
    return []
  }
}

export function writeQuoteCart(slugs: string[], { notifyAddition = true } = {}) {
  if (typeof window === 'undefined') return
  const previous = readQuoteCart()
  const next = slugs.slice(0, MAX_QUOTE_SERVICES)
  const added = next.find((slug) => !previous.includes(slug))
  try {
    window.localStorage.setItem(
      QUOTE_CART_KEY,
      JSON.stringify(next),
    )
    if (notifyAddition && added) pendingAddition = { slug: added, at: Date.now() }
  } catch {
    // Storage may be unavailable (private mode); the quoter still works in-session.
  }
  window.dispatchEvent(new Event(QUOTE_CART_EVENT))
}

export function addToQuoteCart(slug: string): string[] {
  const current = readQuoteCart()
  if (current.includes(slug)) return current
  const next = [...current, slug].slice(0, MAX_QUOTE_SERVICES)
  writeQuoteCart(next)
  return next
}
