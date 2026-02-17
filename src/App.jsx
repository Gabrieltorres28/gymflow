import { useState } from 'react'
import { AppProvider } from './hooks/useApp'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import Payments from './pages/Payments'
import CashBox from './pages/CashBox'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [preselectedMember, setPreselectedMember] = useState(null)

  const handlePayMember = (member) => {
    setPreselectedMember(member)
    setPage('payments')
  }

  const handleNav = (p) => {
    if (p !== 'payments') setPreselectedMember(null)
    setPage(p)
  }

  return (
    <AppProvider>
      <Layout current={page} onNav={handleNav}>
        {page === 'dashboard' && <Dashboard onNav={handleNav} />}
        {page === 'members' && <Members onNav={handleNav} onPayMember={handlePayMember} />}
        {page === 'payments' && (
          <Payments
            preselected={preselectedMember}
            onDone={() => { setPreselectedMember(null); setPage('dashboard') }}
          />
        )}
        {page === 'cashbox' && <CashBox />}
      </Layout>
    </AppProvider>
  )
}
