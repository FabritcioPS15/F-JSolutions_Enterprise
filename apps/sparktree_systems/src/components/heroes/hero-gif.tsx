type HeroGifVisualProps = {
  src: string
  alt: string
  label?: string
}

/**
 * Visual de hero con GIF animado enmarcado en tarjeta.
 * Se usa en las páginas de servicios para dar vida al hero sin perder el estilo.
 */
export function HeroGifVisual({ src, alt, label = 'En acción' }: HeroGifVisualProps) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[#334155]/15 via-transparent to-[#64748b]/15 blur-2xl"
      />
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-[#0f172a] shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0f172a]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/90 backdrop-blur">
          <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-[#64748b]" />
          {label}
        </span>
      </div>
    </div>
  )
}
