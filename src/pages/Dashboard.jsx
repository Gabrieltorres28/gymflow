import { TrendingUp, Users, AlertCircle, DollarSign, CreditCard, Plus, ArrowRight } from 'lucide-react'
import { useApp } from '../hooks/useApp'
import { fmtMoney, fmt, todayPayments, monthPayments, sumPayments, isExpired, getMemberName, daysUntilExpiry } from '../utils/helpers'
import { PLANS } from '../data/seed'
import StatusBadge from '../components/StatusBadge'

const StatCard = ({ label, value, sub, icon: Icon, iconBg, iconColor }) => (
  <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-3">
    <div className="flex items-start justify-between">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</p>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconBg}`}>
        <Icon size={15} className={iconColor} />
      </div>
    </div>
    <div>
      <p className="text-2xl font-semibold text-slate-100 font-mono">{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-0.5">{sub}</p>}
    </div>
  </div>
)

export default function Dashboard({ onNav }) {
  const { members, payments } = useApp()

  const tdPmts = todayPayments(payments)
  const moPmts = monthPayments(payments)
  const activeMembers = members.filter(m => !isExpired(m.expirationDate))
  const expiredMembers = members.filter(m => isExpired(m.expirationDate))
  const soonExpiring = members.filter(m => { const d = daysUntilExpiry(m.expirationDate); return d >= 0 && d <= 5 })
  const getPlan = (id) => PLANS.find(p => p.id === id)?.name ?? id

  return (
    <div className="p-5 lg:p-8 max-w-5xl mx-auto">
      <div className="mb-7">
        <h1 className="text-xl font-semibold text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {new Date().toLocaleDateString('es-AR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="flex gap-3 mb-7">
        <button onClick={() => onNav('payments')} className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2.5 rounded-lg transition-colors text-sm flex items-center gap-2 justify-center">
          <Plus size={16} /> Registrar pago
        </button>
        <button onClick={() => onNav('members')} className="flex-1 sm:flex-none bg-[#1e293b] hover:bg-slate-700 text-slate-300 font-medium px-4 py-2.5 rounded-lg transition-colors text-sm flex items-center gap-2 justify-center">
          <Users size={16} /> Agregar socio
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
        <StatCard label="Caja hoy" value={fmtMoney(sumPayments(tdPmts))} sub={`${tdPmts.length} movimientos`} icon={DollarSign} iconBg="bg-emerald-500/10" iconColor="text-emerald-400" />
        <StatCard label="Mes actual" value={fmtMoney(sumPayments(moPmts))} sub={`${moPmts.length} pagos`} icon={TrendingUp} iconBg="bg-indigo-500/10" iconColor="text-indigo-400" />
        <StatCard label="Socios activos" value={activeMembers.length} sub={`de ${members.length} totales`} icon={Users} iconBg="bg-sky-500/10" iconColor="text-sky-400" />
        <StatCard label="Cuotas vencidas" value={expiredMembers.length} sub="requieren atención" icon={AlertCircle} iconBg="bg-red-500/10" iconColor="text-red-400" />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-200">Cuotas vencidas</h2>
            <span className="text-xs text-red-400 font-medium">{expiredMembers.length} socios</span>
          </div>
          <div className="space-y-2">
            {expiredMembers.length === 0 && <p className="text-sm text-slate-500 text-center py-4">¡Todo al día! 🎉</p>}
            {expiredMembers.slice(0, 5).map(m => (
              <div key={m.id} className="flex items-center justify-between py-2.5 border-b border-[#1e293b] last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-200">{m.name}</p>
                  <p className="text-xs text-slate-500">{getPlan(m.plan)} · Venció {fmt(m.expirationDate)}</p>
                </div>
                <button onClick={() => onNav('payments')} className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
                  Cobrar <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-200">Movimientos de hoy</h2>
            <button onClick={() => onNav('cashbox')} className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">Ver caja <ArrowRight size={12} /></button>
          </div>
          <div className="space-y-2">
            {tdPmts.length === 0 && <p className="text-sm text-slate-500 text-center py-4">Sin movimientos hoy</p>}
            {tdPmts.map(p => (
              <div key={p.id} className="flex items-center justify-between py-2.5 border-b border-[#1e293b] last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-200">{getMemberName(members, p.memberId)}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5"><CreditCard size={11} /> {p.method}{p.note ? ` · ${p.note}` : ''}</p>
                </div>
                <span className="text-sm font-mono font-semibold text-emerald-400">+{fmtMoney(p.amount)}</span>
              </div>
            ))}
          </div>
        </div>

        {soonExpiring.length > 0 && (
          <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={15} className="text-amber-400" />
              <h2 className="text-sm font-semibold text-slate-200">Próximos a vencer</h2>
              <span className="text-xs text-amber-400">{soonExpiring.length} socios</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {soonExpiring.map(m => (
                <div key={m.id} className="bg-amber-500/5 border border-amber-500/20 rounded-lg px-3 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-200">{m.name}</p>
                    <p className="text-xs text-amber-400">Vence {fmt(m.expirationDate)}</p>
                  </div>
                  <button onClick={() => onNav('payments')} className="text-indigo-400 hover:text-indigo-300"><ArrowRight size={14} /></button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
