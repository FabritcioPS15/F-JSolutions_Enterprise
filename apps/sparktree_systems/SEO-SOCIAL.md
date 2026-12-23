# SEO y vistas previas de SparkTree Systems

## Arquitectura

Next.js App Router genera los metadatos en el servidor. Las páginas públicas usan
`src/lib/page-metadata.ts` para producir título, descripción, canonical, robots,
Open Graph y Twitter Card. Las tarjetas PNG de 1200 × 630 se generan mediante
`opengraph-image.tsx` y el componente compartido `src/lib/og-image.tsx`, que usa
el logotipo existente en `public/brand`. Los detalles de servicios consultan el
catálogo publicado con revalidación de 60 segundos y tienen contenido local de
respaldo.

El portal y la búsqueda llevan noindex. Los artículos del blog aún no están
publicados y sus páginas provisionales llevan noindex. Las rutas de productos
redirigen a la tienda, que debe emitir sus propios metadatos en el destino.
Las rutas privadas siguen requiriendo la autenticación existente.

## Hosting

Configura `NEXT_PUBLIC_SITE_URL` con el origen HTTPS público de esta aplicación
antes de compilar. El valor predeterminado existente es `https://fjsolutions.pe`.
En Vercel, si la variable está vacía o ausente, se usa
`VERCEL_PROJECT_PRODUCTION_URL` y luego `VERCEL_URL`. Activa el acceso a las
variables de sistema en el proyecto. Elimina cualquier valor explícito incorrecto
de `NEXT_PUBLIC_SITE_URL` o configúralo con el dominio público definitivo.
Vuelve a desplegar después de cambiar las variables.
Comprueba que corresponde al dominio desplegado. Next.js necesita un servidor
compatible o su salida standalone. Permite GET públicos sin cookies para las
rutas y sus endpoints `/opengraph-image`. El proxy debe conservar estas rutas
y servir `image/png`. No publiques solo el HTML de una SPA. Si usas standalone,
copia también `public` y `.next/static` al despliegue correspondiente.

## Añadir una página

Exporta `metadata = pageMetadata({ title, description, path: '/ruta' })` desde
el componente de servidor. Para una tarjeta propia, crea
`src/app/ruta/opengraph-image.tsx` usando `ogImage` y añade
`image: '/ruta/opengraph-image'` a la configuración. También se admite una
imagen pública absoluta de 1200 × 630. Usa `noIndex: true` para páginas que no
deban indexarse. Añade las rutas públicas pertinentes al sitemap.

## Validación

Tras compilar y arrancar el servidor, ejecuta desde esta carpeta
`node scripts/check-social-metadata.mjs` con `TEST_BASE_URL` apuntando al
servidor. En pruebas locales con un dominio canónico distinto, establece
`TEST_LOCAL_IMAGES=1` para consultar las imágenes en el servidor local.
El script comprueba HTML inicial con agente WhatsApp, etiquetas únicas,
canonical, respuestas PNG/JPEG y dimensiones. Para producción, omite esa opción y
comprueba las URLs públicas con el
[depurador de Facebook](https://developers.facebook.com/tools/debug/) y
[OpenGraph.xyz](https://www.opengraph.xyz/). La caché de cada plataforma puede
requerir una nueva inspección. La visualización final depende de la plataforma.

## Entrega y comprobaciones

Se añadieron `src/lib/page-metadata.ts`, `src/lib/social-image.ts`,
`scripts/check-social-metadata.mjs` y tarjetas para blog, cotizador de servicios,
información legal, privacidad, términos y libro de reclamaciones. Se modificaron
el layout raíz, las páginas públicas, `src/lib/service-metadata.ts` y
`src/lib/og-image.tsx`. No se instalaron dependencias.

TypeScript, la compilación Webpack y las pruebas HTTP locales pasaron para
17 páginas públicas y dos rutas con noindex. Se verificaron respuestas 404 de
servicios inexistentes y redirecciones. La tarjeta principal se inspeccionó
visualmente. La compilación local usó una respuesta simulada para Google Fonts
por falta de acceso de red. La compilación normal con Turbopack requiere acceso
a Google Fonts según la configuración existente.

El dominio predeterminado no resolvió por DNS desde el entorno de pruebas.
Los validadores externos tampoco estuvieron accesibles. La validación pública
en Facebook, OpenGraph.xyz y WhatsApp queda pendiente del despliegue y del
dominio definitivo.
