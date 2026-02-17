export const today = () => new Date().toISOString().split('T')[0]

export const fmt = (dateStr) => {
  if (!dateStr) return '—'
  const [y, m, d] = dateStr.split('-')
  return `${d}/${m}/${y}`
}

export const fmtMoney = (n) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)

export const addDays = (dateStr, n) => {
  const d = new Date(dateStr + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}

export const isExpired = (expirationDate) => expirationDate < today()

export const daysUntilExpiry = (expirationDate) => {
  const diff = new Date(expirationDate + 'T12:00:00') - new Date(today() + 'T12:00:00')
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36)

export const getPlanName = (plans, planId) => plans.find(p => p.id === planId)?.name ?? planId

export const getMemberName = (members, memberId) => members.find(m => m.id === memberId)?.name ?? 'Desconocido'

export const todayPayments = (payments) => payments.filter(p => p.date === today())

export const monthPayments = (payments) => {
  const prefix = today().slice(0, 7)
  return payments.filter(p => p.date.startsWith(prefix))
}

export const sumPayments = (payments) => payments.reduce((acc, p) => acc + p.amount, 0)

export const groupByMethod = (payments) => {
  return payments.reduce((acc, p) => {
    acc[p.method] = (acc[p.method] || 0) + p.amount
    return acc
  }, {})
}

export const memberStatus = (member) => {
  const days = daysUntilExpiry(member.expirationDate)
  if (days < 0) return 'expired'
  if (days <= 5) return 'warning'
  return 'active'
}
