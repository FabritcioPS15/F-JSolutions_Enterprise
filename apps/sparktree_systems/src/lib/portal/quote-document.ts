import { EMPRESA, EMPRESA_RUC } from '@/lib/constants'
import { formatPortalDate, formatPortalMoney } from './client'
import { quoteStatusLabels } from './client'
import type { PortalQuote } from './types'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// Genera un documento HTML autónomo y descargable con la cotización:
// el cliente puede abrirlo, imprimirlo o guardarlo como PDF desde el navegador.
export function downloadQuoteDocument(quote: PortalQuote) {
  const money = (value: number) => formatPortalMoney(value, quote.currency)
  const rows = quote.items
    .map(
      (item) => `
      <tr>
        <td>${escapeHtml(item.name)}${item.description ? `<br><small>${escapeHtml(item.description)}</small>` : ''}</td>
        <td class="num">${item.quantity}</td>
        <td class="num">${money(item.unitPrice)}</td>
        <td class="num">${item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}</td>
        <td class="num">${money(item.subtotal)}</td>
      </tr>`
    )
    .join('')

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Cotización ${escapeHtml(quote.code)} — ${escapeHtml(EMPRESA.nombre)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; padding: 40px; max-width: 800px; margin: 0 auto; }
  header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #1769AA; padding-bottom: 20px; margin-bottom: 28px; }
  .brand { font-size: 20px; font-weight: 800; color: #0B1F33; }
  .brand small { display: block; font-size: 11px; font-weight: 600; color: #64748b; margin-top: 4px; letter-spacing: .08em; text-transform: uppercase; }
  .quote-code { text-align: right; }
  .quote-code .code { font-size: 22px; font-weight: 800; color: #1769AA; }
  .quote-code .status { display: inline-block; margin-top: 6px; padding: 3px 10px; border-radius: 999px; background: #e0f2fe; color: #075985; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; }
  .meta { display: flex; justify-content: space-between; gap: 24px; margin-bottom: 28px; font-size: 13px; color: #475569; }
  .meta strong { display: block; color: #0f172a; font-size: 14px; margin-bottom: 2px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #64748b; padding: 10px 12px; border-bottom: 2px solid #e2e8f0; }
  th.num, td.num { text-align: right; }
  td { padding: 12px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
  td small { color: #64748b; }
  .totals { margin-top: 20px; margin-left: auto; width: 280px; font-size: 13px; }
  .totals .row { display: flex; justify-content: space-between; padding: 6px 0; color: #475569; }
  .totals .total { border-top: 2px solid #0f172a; margin-top: 6px; padding-top: 10px; font-size: 17px; font-weight: 800; color: #0f172a; }
  .notes { margin-top: 28px; padding: 14px 16px; background: #f8fafc; border-left: 3px solid #1769AA; border-radius: 8px; font-size: 13px; color: #334155; white-space: pre-wrap; }
  footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; display: flex; justify-content: space-between; }
  @media print { body { padding: 20px; } }
</style>
</head>
<body>
  <header>
    <div class="brand">${escapeHtml(EMPRESA.nombre)}<small>Portal de clientes · Cotización</small></div>
    <div class="quote-code">
      <div class="code">${escapeHtml(quote.code)}</div>
      <span class="status">${escapeHtml(quoteStatusLabels[quote.status] ?? quote.status)}</span>
    </div>
  </header>

  <div class="meta">
    <div>
      <strong>Cliente</strong>
      ${escapeHtml(quote.clientCompany || quote.clientName)}
    </div>
    <div>
      <strong>Emitida</strong>
      ${formatPortalDate(quote.issuedAt ?? quote.createdAt)}
      ${quote.validUntil ? `<br><strong>Vigente hasta</strong> ${formatPortalDate(quote.validUntil)}` : ''}
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Ítem</th>
        <th class="num">Cant.</th>
        <th class="num">Precio</th>
        <th class="num">Dto.</th>
        <th class="num">Subtotal</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <div class="totals">
    <div class="row"><span>Subtotal</span><span>${money(quote.subtotal)}</span></div>
    ${quote.discountTotal > 0 ? `<div class="row"><span>Descuentos</span><span>-${money(quote.discountTotal)}</span></div>` : ''}
    <div class="row"><span>IGV</span><span>${money(quote.taxAmount)}</span></div>
    <div class="row total"><span>Total</span><span>${money(quote.total)}</span></div>
  </div>

  ${quote.notes ? `<div class="notes">${escapeHtml(quote.notes)}</div>` : ''}

  <footer>
    <span>${escapeHtml(EMPRESA.nombre)} · RUC ${EMPRESA_RUC}</span>
    <span>Generado desde el portal de clientes · ${formatPortalDate(new Date().toISOString())}</span>
  </footer>
</body>
</html>`

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `${quote.code}.html`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}
