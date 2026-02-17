import { daysUntilExpiry, memberStatus } from '../utils/helpers'

export default function StatusBadge({ member }) {
  const status = memberStatus(member)
  const days = daysUntilExpiry(member.expirationDate)

  if (status === 'expired') return (
    <span className="inline-flex items-center gap-1 bg-red-500/10 text-red-400 text-xs font-medium px-2.5 py-1 rounded-full">● Vencido {Math.abs(days)}d</span>
  )
  if (status === 'warning') return (
    <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-400 text-xs font-medium px-2.5 py-1 rounded-full">● Vence en {days}d</span>
  )
  return (
    <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium px-2.5 py-1 rounded-full">● Activo</span>
  )
}
