import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import { useApp } from '../hooks/useApp'
import { uid, today, addDays, fmtMoney, fmt } from '../utils/helpers'
import { PLANS, PAYMENT_METHODS } from '../data/seed'

const inp = 'bg-[#1e293b] border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm w-full focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors placeholder-slate-500'
const lbl = 'text-xs font-medium text-slate-400 mb-1.5 block'

export default function Payments({ preselected, onDone }) {
  const { members, setMembers, setPayments } = useApp()
  const [memberId, setMemberId] = useState(preselected?.id ?? '')
  const [method, setMethod] = useState('Efectivo')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today())
  const [note, setNote] = useState('')
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const selectedMember = members.find(m => m.id === memberId)
  const plan = selectedMember ? PLANS.find(p => p.id === selectedMember.plan) : null

  const handleSelectMember = (id) => {
    setMemberId(id)
    const m = members.find(x => x.id === id)
    if (m) { const p = PLANS.find(pl => pl.id === m.plan); if (p) setAmount(String(p.price)) }
  }

  const handleSubmit = () => {
    if (!memberId) { setError('Seleccioná un socio'); return }
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) { setError('Ingresá un monto válido'); return }
    setError('')
    setPayments(prev => [...prev, { id: uid(), memberId, method, amount: Number(amount), date, note, createdAt: new Date().toISOString() }])
    setMembers(prev => prev.map(m => {
      if (m.id !== memberId) return m
      const base = m.expirationDate < today() ? today() : m.expirationDate
      return { ...m, expirationDate: addDays(base, 30) }
    }))
    setSuccess(true)
    setTimeout(() => { setSuccess(false); setMemberId(''); setAmount(''); setDate(today()); setNote(''); setMethod('Efectivo'); if (onDone) onDone() }, 2200)
  }

  const activeFirst = [...members].sort((a, b) => {
    const ae = a.expirationDate < today() ? 1 : 0; const be = b.expirationDate < today() ? 1 : 0
    return ae - be || a.name.localeCompare(b.name)
  })

  if (success) return (
    <div className="p-5 lg:p-8 max-w-lg mx-auto flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
        <CheckCircle size={32} className="text-emerald-400" />
      </div>
      <h2 className="text-lg font-semibold text-slate-100 mb-2">Pago registrado</h2>
      <p className="text-sm text-slate-400 text-center">El vencimiento del socio fue actualizado automáticamente (+30 días)</p>
    </div>
  )

  return (
    <div className="p-5 lg:p-8 max-w-lg mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-100">Registrar pago</h1>
        <p className="text-sm text-slate-500 mt-0.5">El vencimiento se actualiza automáticamente</p>
      </div>
      <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 space-y-5">
        <div>
          <label className={lbl}>Socio *</label>
          <select className={inp} value={memberId} onChange={e => handleSelectMember(e.target.value)}>
            <option value="">— Seleccionar socio —</option>
            <optgroup label="Activos">
              {activeFirst.filter(m => m.expirationDate >= today()).map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
            </optgroup>
            <optgroup label="Vencidos">
              {activeFirst.filter(m => m.expirationDate < today()).map(m => <option key={m.id} value={m.id}>⚠ {m.name}</option>)}
            </optgroup>
          </select>
        </div>

        {selectedMember && (
          <div className="bg-[#1e293b] rounded-lg px-4 py-3 text-xs space-y-1">
            <div className="flex justify-between text-slate-400"><span>Plan</span><span className="text-slate-200">{plan?.name}</span></div>
            <div className="flex justify-between text-slate-400"><span>Vencimiento actual</span><span className="text-slate-200">{fmt(selectedMember.expirationDate)}</span></div>
            <div className="flex justify-between text-slate-400"><span>Nuevo vencimiento</span>
              <span className="text-emerald-400 font-medium">{fmt(addDays(selectedMember.expirationDate < today() ? today() : selectedMember.expirationDate, 30))}</span>
            </div>
          </div>
        )}

        <div>
          <label className={lbl}>Método de pago</label>
          <div className="grid grid-cols-3 gap-2">
            {PAYMENT_METHODS.map(m => (
              <button key={m} onClick={() => setMethod(m)}
                className={`py-2.5 rounded-lg text-sm font-medium transition-colors border ${
                  method === m ? 'bg-indigo-600/20 text-indigo-400 border-indigo-500/40' : 'bg-[#1e293b] text-slate-400 hover:text-slate-200 border-transparent'
                }`}>{m}</button>
            ))}
          </div>
        </div>

        <div>
          <label className={lbl}>Monto *</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
            <input type="number" className={inp + ' pl-7 font-mono'} placeholder="0" value={amount} onChange={e => setAmount(e.target.value)} />
          </div>
          {plan && <p className="text-xs text-slate-500 mt-1">Precio del plan {plan.name}: {fmtMoney(plan.price)}</p>}
        </div>

        <div>
          <label className={lbl}>Fecha</label>
          <input type="date" className={inp} value={date} onChange={e => setDate(e.target.value)} />
        </div>

        <div>
          <label className={lbl}>Observaciones</label>
          <input className={inp} value={note} onChange={e => setNote(e.target.value)} placeholder="Opcional..." />
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}
        <button onClick={handleSubmit} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition-colors">Confirmar pago</button>
      </div>
    </div>
  )
}
