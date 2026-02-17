import { useState } from 'react'
import { PLANS } from '../data/seed'
import { uid, today, addDays, fmtMoney } from '../utils/helpers'
import Modal from './Modal'

const empty = () => ({
  name: '', phone: '', email: '', plan: 'completo',
  expirationDate: addDays(today(), 30),
})

const inp = 'bg-[#1e293b] border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm w-full focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors placeholder-slate-500'
const lbl = 'text-xs font-medium text-slate-400 mb-1.5 block'

export default function MemberForm({ member, onSave, onClose }) {
  const [form, setForm] = useState(member ? { ...member } : empty())
  const [errors, setErrors] = useState({})

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.name.trim()) { setErrors({ name: 'El nombre es obligatorio' }); return }
    const now = new Date().toISOString()
    if (member) {
      onSave({ ...form, updatedAt: now })
    } else {
      onSave({ ...form, id: uid(), joinDate: today(), createdAt: now })
    }
    onClose()
  }

  return (
    <Modal title={member ? 'Editar socio' : 'Nuevo socio'} onClose={onClose}>
      <div className="space-y-4">
        <div>
          <label className={lbl}>Nombre completo *</label>
          <input className={inp} value={form.name} onChange={e => set('name', e.target.value)} placeholder="Ej: Juan Pérez" />
          {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={lbl}>Teléfono</label>
            <input className={inp} value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="11 4567-8901" />
          </div>
          <div>
            <label className={lbl}>Email</label>
            <input className={inp} value={form.email} onChange={e => set('email', e.target.value)} placeholder="juan@email.com" />
          </div>
        </div>
        <div>
          <label className={lbl}>Plan</label>
          <select className={inp} value={form.plan} onChange={e => set('plan', e.target.value)}>
            {PLANS.map(p => (
              <option key={p.id} value={p.id}>{p.name} — {fmtMoney(p.price)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={lbl}>Fecha de vencimiento</label>
          <input type="date" className={inp} value={form.expirationDate} onChange={e => set('expirationDate', e.target.value)} />
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="flex-1 bg-[#1e293b] hover:bg-slate-700 text-slate-300 font-medium px-4 py-2.5 rounded-lg transition-colors text-sm">Cancelar</button>
          <button onClick={handleSubmit} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2.5 rounded-lg transition-colors text-sm">{member ? 'Guardar cambios' : 'Crear socio'}</button>
        </div>
      </div>
    </Modal>
  )
}
