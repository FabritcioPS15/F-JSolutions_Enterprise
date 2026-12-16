const bar = 'animate-pulse rounded-full bg-white/10 motion-reduce:animate-none'
const barDark = 'animate-pulse rounded-full bg-[#0F172A]/10 motion-reduce:animate-none'

// Skeleton del portal de clientes: replica el header oscuro y el contenido
// típico (tarjeta de bienvenida + resumen + listas) mientras cargan los datos.
export function PortalPageSkeleton() {
  return (
    <div className="min-h-screen bg-muted/20" aria-busy="true">
      <p className="sr-only" role="status">
        Cargando el portal…
      </p>

      {/* Header */}
      <div className="border-b border-white/10 bg-gradient-to-r from-[#0B1F33] via-[#102A43] to-[#0E3A4D]">
        <div className="h-[3px] w-full bg-gradient-to-r from-[#1769AA] via-[#14B8A6] to-[#00B8D9]" />
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className={`${bar} h-12 w-36 rounded-lg sm:h-14`} />
            <div className="h-7 w-px bg-white/20" />
            <div className={`${bar} hidden h-4 w-32 min-[420px]:block sm:h-5`} />
          </div>
          <div className="mx-auto hidden items-center gap-1 md:flex">
            {[64, 96, 72, 88].map((w) => (
              <div key={w} className={`${bar} h-8 rounded-lg`} style={{ width: w }} />
            ))}
          </div>
          <div className={`${bar} ml-auto hidden h-9 w-36 rounded-full md:block`} />
          <div className={`${bar} ml-auto size-10 rounded-xl md:hidden`} />
        </div>
      </div>

      {/* Contenido */}
      <PortalSkeletonBody />
    </div>
  )
}

// Solo el cuerpo (sin header): para estados de carga dentro de páginas del portal.
export function PortalSkeletonBody() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Bienvenida */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-[#0F766E] to-[#14B8A6] p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="size-14 animate-pulse rounded-2xl bg-white/20" />
              <div className="space-y-2">
                <div className="h-3 w-28 animate-pulse rounded-full bg-white/25" />
                <div className="h-6 w-44 animate-pulse rounded-full bg-white/30" />
                <div className="h-3.5 w-56 max-w-full animate-pulse rounded-full bg-white/20" />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="h-10 w-32 animate-pulse rounded-xl bg-white/25" />
              <div className="h-10 w-28 animate-pulse rounded-xl bg-white/15" />
            </div>
          </div>
        </div>

        {/* Tarjetas de resumen */}
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
            >
              <div className={`${barDark} size-11 shrink-0 rounded-xl`} />
              <div className="min-w-0 flex-1 space-y-2">
                <div className={`${barDark} h-6 w-10`} />
                <div className={`${barDark} h-3 w-24`} />
              </div>
            </div>
          ))}
        </div>

        {/* Listas recientes */}
        <div className="grid gap-6 lg:grid-cols-2">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card p-4 sm:p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className={`${barDark} h-4 w-36`} />
                <div className={`${barDark} h-3.5 w-16`} />
              </div>
              <div className="space-y-3">
                {[0, 1, 2].map((row) => (
                  <div key={row} className="flex items-center justify-between gap-3 py-1">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className={`${barDark} h-3.5 w-3/4`} />
                      <div className={`${barDark} h-3 w-1/2`} />
                    </div>
                    <div className={`${barDark} h-5 w-20 rounded-full`} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
  )
}

// Skeleton genérico de lista para solicitudes, servicios y cotizaciones.
export function PortalListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <div className="space-y-2">
        <div className={`${barDark} h-6 w-44`} />
        <div className={`${barDark} h-4 w-72 max-w-full`} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border bg-card p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <div className={`${barDark} size-10 shrink-0 rounded-xl`} />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className={`${barDark} h-4 w-2/3`} />
                <div className={`${barDark} h-3 w-1/2`} />
              </div>
              <div className={`${barDark} h-5 w-20 rounded-full`} />
            </div>
            <div className={`${barDark} mt-4 h-3 w-full`} />
            <div className={`${barDark} mt-2 h-3 w-4/5`} />
          </div>
        ))}
      </div>
    </main>
  )
}

// Skeleton de detalle (una sola tarjeta amplia con bloques de texto).
export function PortalDetailSkeleton() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <div className={`${barDark} h-4 w-28`} />
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className={`${barDark} h-5 w-64 max-w-full`} />
            <div className={`${barDark} h-3.5 w-80 max-w-full`} />
          </div>
          <div className={`${barDark} h-5 w-24 rounded-full`} />
        </div>
        <div className={`${barDark} mt-4 h-24 w-full rounded-xl`} />
      </div>
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className={`${barDark} h-4 w-40`} />
        <div className="mt-4 space-y-3">
          {[0, 1].map((i) => (
            <div key={i} className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className={`${barDark} h-3.5 w-1/3`} />
                <div className={`${barDark} h-3 w-20`} />
              </div>
              <div className={`${barDark} mt-3 h-3 w-full`} />
              <div className={`${barDark} mt-2 h-3 w-2/3`} />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
