import { useState } from 'react'
import { Lock, CreditCard, Banknote, Smartphone, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react'
import { useApp } from '../hooks/useApp'
import { fmtMoney, fmt, todayPayments, sumPayments, groupByMethod, getMemberName, today, uid } from '../utils/helpers'
import Modal from '../components/Modal'

const METHOD_ICONS = { 'Efectivo': Banknote, 'Transferencia': Smartphone, 'Tarjeta': CreditCard }
const METHOD_COLORS = { 'Efectivo': 'text-emerald-400', 'Transferencia': 'text-sky-400', 'Tarjeta': 'text-violet-400' }

export default function CashBox() {
  const { payments, closedBoxes, setClosedBoxes, members } = useApp()
  const [showClose, setShowClose] = useState(false)
  const [showHistory, setShowHistory] = useState(false)

  const tdDate = today()
  const isClosed = closedBoxes.some(b => b.date === tdDate)
  const tdPmts = todayPayments(payments)
  const total = sumPayments(tdPmts)
  const byMethod = groupByMethod(tdPmts)

  const handleClose = () => {
    setClosedBoxes(prev => [...prev, { id: uid(), date: tdDate, total, byMethod, movements: tdPmts.length, closedAt: new Date().toISOString() }])
    setShowClose(false)
  }

  return (
    <div className="p-5 lg:p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-100">Caja diaria</h1>
          <p className="text-sm text-slate-500 mt-0.5">{new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
        {isClosed ? (
          <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full">
            <CheckCircle size={13} /> Cerrada
          </span>
        ) : (
          <button onClick={() => setShowClose(true)} className="bg-[#1e293b] hover:bg-slate-700 text-slate-300 font-medium px-4 py-2.5 rounded-lg transition-colors text-sm flex items-center gap-2">
            <Lock size={14} /> Cerrar caja
          </button>
        )}
      </div>

      <div className="bg-[#0f172a] border border-indigo-500/20 rounded-xl p-5 mb-5 bg-gradient-to-br from-indigo-500/5 to-transparent">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Total del día</p>
        <p className="text-4xl font-mono font-semibold text-slate-100">{fmtMoney(total)}</p>
        <p className="text-sm text-slate-500 mt-1">{tdPmts.length} movimientos</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {['Efectivo', 'Transferencia', 'Tarjeta'].map(m => {
          const Icon = METHOD_ICONS[m]
          return (
            <div key={m} className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 text-center">
              <Icon size={18} className={`mx-auto mb-2 ${METHOD_COLORS[m]}`} />
              <p className="text-xs text-slate-500 mb-1">{m}</p>
              <p className={`text-sm font-mono font-semibold ${METHOD_COLORS[m]}`}>{fmtMoney(byMethod[m] || 0)}</p>
            </div>
          )
        })}
      </div>

      <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5">
        <h2 className="text-sm font-semibold text-slate-200 mb-4">Movimientos</h2>
        {tdPmts.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-6">Sin movimientos registrados hoy</p>
        ) : (
          <div className="space-y-1">
            {[...tdPmts].reverse().map(p => {
              const Icon = METHOD_ICONS[p.method] || CreditCard
              return (
                <div key={p.id} className="flex items-center gap-3 py-3 border-b border-[#1e293b] last:border-0">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#1e293b] flex-shrink-0">
                    <Icon size={14} className={METHOD_COLORS[p.method] || 'text-slate-400'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">{getMemberName(members, p.memberId)}</p>
                    <p className="text-xs text-slate-500">{p.method}{p.note ? ` · ${p.note}` : ''}</p>
                  </div>
                  <span className="text-sm font-mono font-semibold text-emerald-400 flex-shrink-0">+{fmtMoney(p.amount)}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {closedBoxes.length > 0 && (
        <div className="mt-5">
          <button onClick={() => setShowHistory(!showHistory)} className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 font-medium transition-colors">
            {showHistory ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            Historial de cierres ({closedBoxes.length})
          </button>
          {showHistory && (
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 mt-3 divide-y divide-[#1e293b]">
              {[...closedBoxes].reverse().map(b => (
                <div key={b.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-200">{fmt(b.date)}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{b.movements} movimientos</p>
                    </div>
                    <p className="text-sm font-mono font-semibold text-slate-300">{fmtMoney(b.total)}</p>
                  </div>
                  <div className="flex gap-3 mt-1">
                    {Object.entries(b.byMethod || {}).map(([method, amt]) => (
                      <span key={method} className={`text-xs ${METHOD_COLORS[method] || 'text-slate-400'}`}>{method}: {fmtMoney(amt)}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showClose && (
        <Modal title="Cerrar caja" onClose={() => setShowClose(false)} size="sm">
          <div className="space-y-4">
            <p className="text-sm text-slate-400">Resumen del día antes de cerrar:</p>
            <div className="bg-[#1e293b] rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-slate-400">Total</span><span className="text-slate-200 font-mono font-semibold">{fmtMoney(total)}</span></div>
              {['Efectivo', 'Transferencia', 'Tarjeta'].map(m => (
                <div key={m} className="flex justify-between text-xs"><span className="text-slate-500">{m}</span><span className={METHOD_COLORS[m]}>{fmtMoney(byMethod[m] || 0)}</span></div>
              ))}
              <div className="flex justify-between text-xs border-t border-slate-700 pt-2 mt-2"><span className="text-slate-500">Movimientos</span><span className="text-slate-400">{tdPmts.length}</span></div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowClose(false)} className="flex-1 bg-[#1e293b] hover:bg-slate-700 text-slate-300 font-medium px-4 py-2.5 rounded-lg transition-colors text-sm">Cancelar</button>
              <button onClick={handleClose} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2.5 rounded-lg transition-colors text-sm">Cerrar caja</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
