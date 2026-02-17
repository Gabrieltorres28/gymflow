import { useState, useMemo } from 'react'
import { Plus, Search, Edit2, Trash2, CreditCard, Phone } from 'lucide-react'
import { useApp } from '../hooks/useApp'
import { fmt, isExpired, getPlanName } from '../utils/helpers'
import { PLANS } from '../data/seed'
import StatusBadge from '../components/StatusBadge'
import MemberForm from '../components/MemberForm'
import Modal from '../components/Modal'

const inp = 'bg-[#1e293b] border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm w-full focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors placeholder-slate-500'

export default function Members({ onNav, onPayMember }) {
  const { members, setMembers } = useApp()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [editMember, setEditMember] = useState(null)
  const [showNew, setShowNew] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    return members
      .filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.email?.toLowerCase().includes(search.toLowerCase()))
      .filter(m => filter === 'active' ? !isExpired(m.expirationDate) : filter === 'expired' ? isExpired(m.expirationDate) : true)
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [members, search, filter])

  const handleSave = (data) => {
    if (data.id && members.find(m => m.id === data.id)) {
      setMembers(prev => prev.map(m => m.id === data.id ? data : m))
    } else {
      setMembers(prev => [...prev, data])
    }
  }

  const handleDelete = (id) => { setMembers(prev => prev.filter(m => m.id !== id)); setDeleteTarget(null) }

  const activeCount = members.filter(m => !isExpired(m.expirationDate)).length
  const expiredCount = members.filter(m => isExpired(m.expirationDate)).length

  return (
    <div className="p-5 lg:p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-100">Socios</h1>
          <p className="text-sm text-slate-500 mt-0.5">{activeCount} activos · {expiredCount} vencidos</p>
        </div>
        <button onClick={() => setShowNew(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2.5 rounded-lg transition-colors text-sm flex items-center gap-2">
          <Plus size={16} /> Nuevo socio
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className={inp + ' pl-9'} placeholder="Buscar por nombre o email..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2">
          {[['all', 'Todos'], ['active', 'Activos'], ['expired', 'Vencidos']].map(([v, l]) => (
            <button key={v} onClick={() => setFilter(v)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${filter === v ? 'bg-indigo-600/20 text-indigo-400' : 'bg-[#1e293b] text-slate-400 hover:text-slate-200'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1e293b]">
              {['Nombre', 'Plan', 'Vencimiento', 'Estado', ''].map(h => (
                <th key={h} className="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e293b]">
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="text-center py-10 text-slate-500 text-sm">Sin resultados</td></tr>
            )}
            {filtered.map(m => (
              <tr key={m.id} className="hover:bg-[#1e293b]/40 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-200">{m.name}</p>
                  {m.phone && <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1"><Phone size={10} />{m.phone}</p>}
                </td>
                <td className="px-4 py-4 text-slate-400">{getPlanName(PLANS, m.plan)}</td>
                <td className="px-4 py-4 font-mono text-slate-300 text-xs">{fmt(m.expirationDate)}</td>
                <td className="px-4 py-4"><StatusBadge member={m} /></td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1 justify-end">
                    <button onClick={() => onPayMember(m)} className="hover:bg-[#1e293b] text-slate-400 hover:text-slate-200 py-1.5 px-2.5 rounded-lg text-xs flex items-center gap-1 transition-colors">
                      <CreditCard size={13} /> Cobrar
                    </button>
                    <button onClick={() => setEditMember(m)} className="hover:bg-[#1e293b] text-slate-400 hover:text-slate-200 p-2 rounded-lg transition-colors">
                      <Edit2 size={13} />
                    </button>
                    <button onClick={() => setDeleteTarget(m)} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 p-2 rounded-lg transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {filtered.length === 0 && <p className="text-center py-8 text-slate-500 text-sm">Sin resultados</p>}
        {filtered.map(m => (
          <div key={m.id} className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-medium text-slate-200">{m.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{getPlanName(PLANS, m.plan)}</p>
              </div>
              <StatusBadge member={m} />
            </div>
            <p className="text-xs text-slate-500 mb-3">Vence: <span className="text-slate-300 font-mono">{fmt(m.expirationDate)}</span></p>
            <div className="flex gap-2">
              <button onClick={() => onPayMember(m)} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg text-xs flex items-center gap-1 justify-center transition-colors">
                <CreditCard size={13} /> Cobrar
              </button>
              <button onClick={() => setEditMember(m)} className="bg-[#1e293b] hover:bg-slate-700 text-slate-300 p-2 rounded-lg transition-colors">
                <Edit2 size={13} />
              </button>
              <button onClick={() => setDeleteTarget(m)} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 p-2 rounded-lg transition-colors">
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showNew && <MemberForm onSave={handleSave} onClose={() => setShowNew(false)} />}
      {editMember && <MemberForm member={editMember} onSave={handleSave} onClose={() => setEditMember(null)} />}
      {deleteTarget && (
        <Modal title="Eliminar socio" onClose={() => setDeleteTarget(null)} size="sm">
          <p className="text-sm text-slate-400 mb-5">¿Eliminar a <strong className="text-slate-200">{deleteTarget.name}</strong>? Esta acción no se puede deshacer.</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteTarget(null)} className="flex-1 bg-[#1e293b] hover:bg-slate-700 text-slate-300 font-medium px-4 py-2.5 rounded-lg transition-colors text-sm">Cancelar</button>
            <button onClick={() => handleDelete(deleteTarget.id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-2.5 rounded-lg text-sm transition-colors">Eliminar</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
