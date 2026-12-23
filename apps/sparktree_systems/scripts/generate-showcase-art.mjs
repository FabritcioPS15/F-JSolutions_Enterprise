import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

// Ilustraciones conceptuales. Regenerar con node scripts/generate-showcase-art.mjs.
const output = new URL('../public/images/productos/', import.meta.url)
await mkdir(output, { recursive: true })

const rect = (x, y, w, h, fill, r = 8, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`
const label = (x, y, text, size = 12, color = '#29435b', weight = 600) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}">${text}</text>`
const line = (x1, y1, x2, y2, color, width = 2) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const path = (d, fill, stroke = 'none', width = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

function metric(x, y, title, value, accent) {
  return rect(x, y, 111, 53, '#ffffff', 8, 'stroke="#dce6ee"') +
    label(x + 10, y + 17, title, 9, '#526b80') + label(x + 10, y + 40, value, 19, accent, 750)
}

function crm(c) {
  return metric(199, 105, 'Oportunidades', '24', c) + metric(320, 105, 'Contactos', '148', c) +
    rect(199, 169, 238, 120, '#fff', 9, 'stroke="#dce6ee"') +
    label(210, 187, 'Embudo comercial', 11) +
    [94, 72, 49, 29].map((w, i) => rect(214 + (94 - w) / 2, 198 + i * 19, w, 13, c, 4, `opacity="${1 - i * 0.15}"`)).join('') +
    rect(322, 200, 101, 7, '#dbe8f0', 3) + rect(322, 215, 87, 7, '#dbe8f0', 3) +
    rect(322, 230, 96, 7, '#dbe8f0', 3) +
    rect(447, 169, 126, 120, '#e9e5ff', 9) +
    label(457, 188, 'Asistente RAG', 11, '#5138a0', 750) +
    rect(456, 199, 106, 33, '#fff', 7) + label(463, 212, 'Consultar', 9) + label(463, 224, 'documentos', 9) +
    rect(472, 241, 90, 30, c, 7) + line(482, 251, 548, 251, '#fff', 2) + line(482, 260, 535, 260, '#fff', 2)
}

function academy(c) {
  const courses = [['Diseño de cursos', '75%'], ['Gestión digital', '45%'], ['Introducción TI', '90%']]
  return rect(199, 105, 374, 52, '#fff', 8, 'stroke="#dce6ee"') +
    dot(222, 131, 14, c) + path('M217 124L228 131L217 138Z', '#fff') +
    label(245, 126, 'Aula virtual', 13) + label(245, 141, 'Cursos y aprendizaje', 10, '#526b80') +
    courses.map(([name, progress], i) => {
      const y = 168 + i * 41
      return rect(199, y, 374, 35, '#fff', 7, 'stroke="#dce6ee"') +
        rect(208, y + 6, 26, 23, c, 5) + path(`M215 ${y + 13}l6 -3 6 3 -6 3Z`, '#fff') +
        label(243, y + 15, name, 10) + rect(243, y + 21, 160, 5, '#e0e9f0', 3) +
        rect(243, y + 21, 160 * parseInt(progress) / 100, 5, c, 3) + label(526, y + 21, progress, 11, c)
    }).join('')
}

function restaurant(c) {
  return label(199, 118, 'Plano de mesas', 13) +
    rect(199, 128, 244, 161, '#fff', 9, 'stroke="#dce6ee"') +
    [0, 1, 2, 3, 4, 5].map((i) => {
      const x = 220 + (i % 3) * 72, y = 143 + Math.floor(i / 3) * 68
      return rect(x + 6, y, 25, 6, '#b4c8d6', 3) + rect(x + 6, y + 43, 25, 6, '#b4c8d6', 3) +
        rect(x, y + 7, 37, 34, i % 2 ? '#e4eef4' : c, 7) +
        label(x + 12, y + 28, String(i + 1), 12, i % 2 ? '#29435b' : '#fff')
    }).join('') +
    rect(453, 105, 120, 184, '#fff', 9, 'stroke="#dce6ee"') + label(463, 125, 'Pedidos', 12) +
    [0, 1, 2].map(i => rect(462, 136 + i * 46, 101, 37, '#f1f5f8', 6) +
      label(470, 151 + i * 46, `Mesa ${i + 1}`, 10) + rect(470, 157 + i * 46, 50 + i * 8, 5, c, 3)).join('')
}

function school(c) {
  return metric(199, 105, 'Estudiantes', '320', c) + metric(320, 105, 'Asistencia', '96%', c) +
    rect(199, 169, 374, 120, '#fff', 9, 'stroke="#dce6ee"') + label(211, 188, 'Asistencia semanal', 12) +
    [43, 58, 49, 70, 61].map((h, i) => rect(225 + i * 65, 266 - h, 28, h, c, 5,
      `opacity="${0.6 + i * 0.1}"`) + label(231 + i * 65, 280, ['L', 'M', 'X', 'J', 'V'][i], 9, '#526b80')).join('')
}

function inventory(c) {
  return metric(199, 105, 'Productos', '186', c) + metric(320, 105, 'Almacenes', '3', c) +
    rect(199, 169, 374, 120, '#fff', 9, 'stroke="#dce6ee"') + label(211, 188, 'Movimientos de stock', 12) +
    [0, 1, 2].map(i => rect(211, 198 + i * 27, 23, 21, '#e0f3f1', 5) +
      path(`M217 ${206 + i * 27}l6 -3 6 3 -6 4Z`, c) +
      rect(244, 201 + i * 27, 110 + i * 14, 6, '#8ca4b7', 3) +
      rect(244, 211 + i * 27, 75, 4, '#d7e3eb', 2) +
      rect(480, 200 + i * 27, 76, 15, '#e0f3f1', 5)).join('')
}

const designs = [
  ['sparkbots', 'SparkBots', 'CRM + RAG', '#7553d8', '#e0d5ff', crm],
  ['edsumi', 'EDSUMI', 'Academia online', '#1576c5', '#bce9ff', academy],
  ['sistema-restaurantes', 'Restaurantes', 'Mesas y pedidos', '#bd5d23', '#ffe0b7', restaurant],
  ['sistema-colegios', 'Colegios', 'Gestión académica', '#287b70', '#b8f1dd', school],
  ['gestion-inventarios', 'Inventarios', 'Control de stock', '#087f8c', '#b8eff3', inventory],
]

for (const [slug, name, subtitle, accent, glow, draw] of designs) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
  <defs>
    <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#11263c"/><stop offset="1" stop-color="${accent}"/></linearGradient>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#fff" stroke-opacity=".09"/></pattern>
    <filter id="shadow" x="-20%" y="-25%" width="140%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>
  </defs>
  <rect width="640" height="360" fill="url(#bg)"/><rect width="640" height="360" fill="url(#grid)"/>
  <circle cx="610" cy="18" r="110" fill="${glow}" opacity=".16"/>
  <circle cx="30" cy="347" r="85" fill="${glow}" opacity=".12"/>
  <g font-family="Arial, Helvetica, sans-serif">
    <rect x="55" y="48" width="540" height="276" rx="17" fill="#061726" opacity=".35" filter="url(#shadow)"/>
    ${rect(45, 37, 550, 281, '#f1f6fa', 15)}
    ${rect(45, 37, 550, 31, '#ffffff', 15)}${rect(45, 53, 550, 15, '#ffffff', 0)}
    ${dot(61, 52, 4, '#fa8072')}${dot(74, 52, 4, '#e9b94c')}${dot(87, 52, 4, '#53bc92')}
    ${rect(114, 46, 185, 12, '#edf2f6', 6)}
    ${rect(45, 68, 138, 250, '#18344c', 0)}${rect(45, 298, 138, 20, '#18344c', 12)}
    ${rect(58, 82, 23, 23, accent, 6)}${path('M64 94l5 -7 6 7 -6 6Z', '#fff')}
    ${label(88, 98, name, 12, '#ffffff', 750)}
    ${rect(55, 119, 118, 24, accent, 6)}${label(66, 135, 'Panel general', 10, '#ffffff')}
    ${['Resumen', 'Gestión', 'Reportes'].map((t, i) => dot(65, 159 + i * 24, 3, glow) + label(75, 162 + i * 24, t, 10, '#c6d7e5')).join('')}
    ${label(199, 92, subtitle, 16, '#18344c', 750)}
    ${draw(accent)}
  </g></svg>`
  await writeFile(new URL(`${slug}.svg`, output), svg)
  console.log(fileURLToPath(new URL(`${slug}.svg`, output)))
}
