import * as React from "react"

type Page = 'overview' | 'transactions' | 'challenges' | 'analytics' | 'settings'

interface AppContextType {
  currentPage: Page
  setCurrentPage: (page: Page) => void
  isExpenseModalOpen: boolean
  setIsExpenseModalOpen: (open: boolean) => void
}

const AppContext = React.createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = React.useState<Page>('overview')
  const [isExpenseModalOpen, setIsExpenseModalOpen] = React.useState(false)

  return (
    <AppContext.Provider value={{
      currentPage,
      setCurrentPage,
      isExpenseModalOpen,
      setIsExpenseModalOpen
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = React.useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
