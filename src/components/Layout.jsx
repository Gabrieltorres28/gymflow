import { useState } from 'react'
import { LayoutDashboard, Users, CreditCard, Wallet, Menu, X, Dumbbell, ChevronRight } from 'lucide-react'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'members', label: 'Socios', icon: Users },
  { id: 'payments', label: 'Registrar Pago', icon: CreditCard },
  { id: 'cashbox', label: 'Caja Diaria', icon: Wallet },
]

export default function Layout({ current, onNav, children }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-[#020617]">
      <aside className="hidden lg:flex flex-col w-56 bg-[#0f172a] border-r border-[#1e293b] flex-shrink-0">
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-[#1e293b]">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Dumbbell size={16} className="text-white" />
          </div>
          <span className="font-semibold text-slate-100 text-sm">GymFlow</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => onNav(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                current === id ? 'bg-indigo-600/15 text-indigo-400' : 'text-slate-400 hover:text-slate-200 hover:bg-[#1e293b]'
              }`}>
              <Icon size={16} />{label}
              {current === id && <ChevronRight size={14} className="ml-auto" />}
            </button>
          ))}
        </nav>
        <div className="px-5 py-4 border-t border-[#1e293b]">
          <p className="text-xs text-slate-600">v1.0.0 — Demo</p>
        </div>
      </aside>

      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#0f172a] border-b border-[#1e293b] flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Dumbbell size={14} className="text-white" />
          </div>
          <span className="font-semibold text-slate-100 text-sm">GymFlow</span>
        </div>
        <button onClick={() => setOpen(true)} className="hover:bg-[#1e293b] text-slate-400 hover:text-slate-200 p-2 rounded-lg transition-colors">
          <Menu size={20} />
        </button>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-64 bg-[#0f172a] border-l border-[#1e293b] flex flex-col">
            <div className="flex items-center justify-between px-4 py-4 border-b border-[#1e293b]">
              <span className="font-semibold text-slate-100">Menú</span>
              <button onClick={() => setOpen(false)} className="hover:bg-[#1e293b] text-slate-400 p-1 rounded-lg transition-colors"><X size={18} /></button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-0.5">
              {NAV.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => { onNav(id); setOpen(false) }}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
                    current === id ? 'bg-indigo-600/15 text-indigo-400' : 'text-slate-400 hover:text-slate-200 hover:bg-[#1e293b]'
                  }`}>
                  <Icon size={16} />{label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      <main className="flex-1 overflow-y-auto lg:pt-0 pt-14">{children}</main>
    </div>
  )
}
