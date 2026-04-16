export function formatCurrency(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value || 0))
}

export function getPaymentSummary(price, option) {
  const total = Number(price || 0)
  const payNow = option === '100' ? total : Math.round(total / 2)
  return { total, payNow, label: option === '100' ? 'Pago completo' : 'Anticipo abonado' }
}

