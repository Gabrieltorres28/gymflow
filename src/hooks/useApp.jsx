import { createContext, useContext } from 'react'
import { useStore } from '../hooks/useStore'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  const store = useStore()
  return <AppContext.Provider value={store}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
