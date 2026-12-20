// Animación "volar hacia el asistente": crea un chip que sale del botón
// "Agregar a cotización" y vuela en arco hasta el robot flotante.

const CLIPBOARD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`

export function flyToAssistant(fromRect: DOMRect) {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return
  const target = document.querySelector<HTMLElement>('[data-quote-robot]')
  if (!target) return

  const to = target.getBoundingClientRect()
  const size = 46
  const startX = fromRect.left + fromRect.width / 2 - size / 2
  const startY = fromRect.top + fromRect.height / 2 - size / 2
  const endX = to.left + to.width / 2 - size / 2
  const endY = to.top + to.height / 2 - size / 2

  const el = document.createElement('div')
  el.setAttribute('aria-hidden', 'true')
  el.style.cssText = [
    'position:fixed',
    `left:${startX}px`,
    `top:${startY}px`,
    `width:${size}px`,
    `height:${size}px`,
    'border-radius:9999px',
    'background:linear-gradient(135deg,#1769AA,#00B8D9)',
    'color:#fff',
    'display:grid',
    'place-items:center',
    'box-shadow:0 14px 30px -10px rgba(23,105,170,0.8)',
    'z-index:200',
    'pointer-events:none',
  ].join(';')
  el.innerHTML = CLIPBOARD_SVG
  document.body.appendChild(el)

  // Arco: punto medio elevado para que "vuele" en curva.
  const midX = (startX + endX) / 2
  const midY = Math.min(startY, endY) - 90

  const anim = el.animate(
    [
      { transform: 'translate(0,0) scale(1)', opacity: 1, offset: 0 },
      {
        transform: `translate(${midX - startX}px, ${midY - startY}px) scale(0.85)`,
        opacity: 1,
        offset: 0.55,
      },
      {
        transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.35)`,
        opacity: 0.9,
        offset: 1,
      },
    ],
    { duration: 800, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)' }
  )

  anim.onfinish = () => el.remove()
}
