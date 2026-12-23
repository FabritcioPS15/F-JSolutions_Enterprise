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

function imageSize(bytes) {
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]
  }
  assert.equal(bytes.readUInt16BE(0), 0xffd8, 'Expected PNG or JPEG')
  let offset = 2
  while (offset + 4 < bytes.length) {
    assert.equal(bytes[offset++], 0xff, 'Invalid JPEG marker')
    while (bytes[offset] === 0xff) offset++
    const marker = bytes[offset++]
    const length = bytes.readUInt16BE(offset)
    if ([0xc0, 0xc1, 0xc2, 0xc3].includes(marker)) {
      return [bytes.readUInt16BE(offset + 5), bytes.readUInt16BE(offset + 3)]
    }
    assert.ok(length >= 2, 'Invalid JPEG segment')
    offset += length
  }
  throw new Error('JPEG dimensions not found')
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
  assert.match(imageResponse.headers.get('content-type') ?? '', /image\/(png|jpeg)/i, image.href)
  const bytes = Buffer.from(await imageResponse.arrayBuffer())
  assert.deepEqual(imageSize(bytes), [1200, 630], image.href)
  console.log(`OK ${path}`)
}

for (const path of ['/portal/login', '/buscar']) {
  const response = await fetch(new URL(path, base), { headers: { 'user-agent': 'WhatsApp/2.24' } })
  const html = await response.text()
  assert.match(html, /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i, path)
  console.log(`OK noindex ${path}`)
}
