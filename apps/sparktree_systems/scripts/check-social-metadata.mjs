import assert from 'node:assert/strict'

const base = new URL(process.env.TEST_BASE_URL ?? 'http://localhost:3000')
const localImages = process.env.TEST_LOCAL_IMAGES === '1'
const paths = [
  '/',
  '/servicios',
  '/soporte-ti',
  '/infraestructura-ti',
  '/sistemas',
  '/nosotros',
  '/proyectos',
  '/como-trabajamos',
  '/contacto',
  '/preguntas-frecuentes',
  '/blog',
  '/cotizador-servicios',
  '/informacion-legal',
  '/politica-de-privacidad',
  '/terminos-y-condiciones',
  '/libro-de-reclamaciones',
  '/servicios/soporte-tecnico',
  '/sistemas/sistemas-web-a-medida',
]

function decode(value) {
  return value.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
}

function tags(head, attribute, name) {
  return [...head.matchAll(/<meta\b[^>]*>/gi)].filter(([tag]) =>
    tag.includes(`${attribute}="${name}"`)
  ).map(([tag]) => decode(tag.match(/content="([^"]*)"/i)?.[1] ?? ''))
}

for (const path of paths) {
  const response = await fetch(new URL(path, base), {
    headers: { 'user-agent': 'WhatsApp/2.24' },
    redirect: 'manual',
  })
  assert.equal(response.status, 200, path)
  const html = await response.text()
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1]
  assert.ok(head, `Missing head: ${path}`)
  for (const key of ['og:title', 'og:description', 'og:url', 'og:site_name', 'og:image', 'og:type']) {
    const values = tags(head, 'property', key)
    assert.equal(values.length, 1, `${path}: ${key} count ${values.length}`)
    assert.ok(values[0], `${path}: empty ${key}`)
  }
  assert.equal(tags(head, 'name', 'twitter:card')[0], 'summary_large_image', path)
  const canonical = head.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1]
  assert.ok(canonical, `${path}: missing canonical`)
  assert.equal(tags(head, 'property', 'og:url')[0], decode(canonical), path)
  const image = new URL(tags(head, 'property', 'og:image')[0])
  if (localImages) {
    image.protocol = base.protocol
    image.host = base.host
  } else {
    assert.equal(image.protocol, 'https:', path)
  }
  const imageResponse = await fetch(image)
  assert.equal(imageResponse.status, 200, image.href)
  assert.match(imageResponse.headers.get('content-type') ?? '', /image\/png/i, image.href)
  const bytes = Buffer.from(await imageResponse.arrayBuffer())
  assert.equal(bytes.readUInt32BE(16), 1200, image.href)
  assert.equal(bytes.readUInt32BE(20), 630, image.href)
  console.log(`OK ${path}`)
}

for (const path of ['/portal/login', '/buscar']) {
  const response = await fetch(new URL(path, base), { headers: { 'user-agent': 'WhatsApp/2.24' } })
  const html = await response.text()
  assert.match(html, /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i, path)
  console.log(`OK noindex ${path}`)
}
