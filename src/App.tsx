import * as React from 'react'
import { Layout } from './components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Button } from './components/ui/button'
import { TransactionModal } from './components/ui/expense-modal'
import { BudgetCategories } from './components/ui/budget-categories'
import { MonthSummary } from './components/ui/month-summary'
import { CategoryChart } from './components/ui/category-chart'
import { TransactionsPage } from './components/ui/transactions-page'
import { ProfilePage } from './components/ui/profile-page'
import { ArrowRight } from 'lucide-react'
import { useExpenses } from './hooks/useExpenses'
import { AppProvider, useApp } from './contexts/AppContext'
import { BudgetSettingsStorage } from './lib/budget-settings'

function OverviewPage() {
  const { setIsExpenseModalOpen } = useApp()
  const { getCurrentMonthTotal, getCurrentMonthByCategory } = useExpenses()
  
  // Hämta budget-inställningar
  const budgetSettings = BudgetSettingsStorage.getSettings()
  
  // Beräkna nuvarande månadens utgifter och budget
  const currentMonthTotal = getCurrentMonthTotal()
  const { monthlyIncome, monthlyBudget, savingsTarget, paydayDay } = budgetSettings
  const availableForSpending = BudgetSettingsStorage.getAvailableForSpending()
  
  // Beräkna procent av budget som använts
  const spendingPercentage = Math.min((currentMonthTotal / availableForSpending) * 100, 100)
  const balancePercentage = Math.max(100 - spendingPercentage, 0)
  
  // Beräkna streak (dagar utan utgifter över 500kr)
  const streak = 4 // Placeholder - skulle räknas från verklig data
  
  // Hämta nuvarande månadens utgifter per kategori
  const currentMonthByCategory = getCurrentMonthByCategory()
  
  // Beräkna dagar i månaden och nuvarande dag
  const now = new Date()
  const currentDay = now.getDate()
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end pb-4 border-b border-foreground/5">
        <div>
          <h1 className="text-3xl font-medium tracking-tight text-foreground">Välkommen tillbaka.</h1>
          <p className="text-base text-muted-foreground mt-1 font-light">Du är på god väg att krossa månadens sparmål.</p>
        </div>
        <Button 
          className="rounded-full shadow-sm gap-2 px-6 font-medium tracking-wide"
          onClick={() => setIsExpenseModalOpen(true)}
        >
          Ny Transaktion <ArrowRight size={16} />
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {/* Main Visual Metaphor Placeholder - Redesigned */}
        <Card className="md:col-span-2 row-span-2 overflow-hidden relative border-none bg-gradient-to-br from-background to-secondary/10">
          <CardHeader className="relative z-10 pb-0">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Ekonomisk Hälsa
            </CardTitle>
          </CardHeader>
          <CardContent className="h-72 flex items-center justify-center relative z-10">
            <div className="relative flex items-center justify-center">
              {/* Outer sophisticated ring */}
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="transparent"
                  className="text-foreground/5"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray="553"
                  strokeDashoffset={553 - (553 * balancePercentage) / 100} // Dynamisk baserat på balans
                  className="text-primary transition-all duration-1000 ease-out"
                />
              </svg>
              {/* Inner content */}
              <div className="absolute text-center">
               <span className="block text-5xl font-light text-foreground tracking-tighter">{Math.round(balancePercentage)}<span className="text-2xl text-muted-foreground">%</span></span>
                 <span className="block text-xs font-medium text-primary mt-1 uppercase tracking-widest">I Balans</span>
                 <span className="block text-xs text-muted-foreground mt-2 font-light leading-tight px-4">{currentMonthTotal} kr</span>
                 <span className="block text-xs text-muted-foreground font-light">av {availableForSpending} kr</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Streaks - Redesigned for Scandinavian Minimalism */}
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="block text-5xl font-light text-foreground tracking-tighter">{streak}<span className="text-lg text-muted-foreground">dagar</span></span>
            </div>
            <p className="text-sm text-foreground/60 mt-2 font-light">Utan oplanerade utgifter. Bra momentum.</p>
          </CardContent>
        </Card>

        {/* Weekly Quest - Redesigned for Scandinavian Minimalism */}
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Mål: Hemmalagad Helg
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-end mb-3">
              <span className="text-3xl font-light text-foreground tracking-tighter">300<span className="text-lg text-muted-foreground">kr</span></span>
              <span className="text-sm font-medium text-muted-foreground">av 500 kr</span>
            </div>
            <div className="h-1.5 w-full bg-foreground/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary/80 w-[60%] rounded-full" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Month Summary Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-medium text-foreground tracking-tight">Månadsöversikt</h2>
          <p className="text-sm text-muted-foreground mt-1 font-light">Detaljerad sammanfattning av din ekonomi denna månad.</p>
        </div>
        <MonthSummary
          totalExpenses={currentMonthTotal}
          monthlyIncome={monthlyIncome}
          monthlyBudget={monthlyBudget}
          savingsTarget={savingsTarget}
          daysInMonth={daysInMonth}
          currentDay={currentDay}
          paydayDay={paydayDay}
        />
      </div>

      {/* Category Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart 
          categorySpending={currentMonthByCategory}
          totalExpenses={currentMonthTotal}
        />
        {/* Placeholder för future chart */}
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Veckotrender
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-64">
              <p className="text-muted-foreground text-sm">Kommer snart...</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budget Categories Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-medium text-foreground tracking-tight">Budget per Kategori</h2>
          <p className="text-sm text-muted-foreground mt-1 font-light">Följ dina utgifter mot månatliga budgetmål.</p>
        </div>
        <BudgetCategories currentMonthSpending={currentMonthByCategory} />
      </div>
    </div>
  )
}

function AppContent() {
  const { currentPage, isExpenseModalOpen, setIsExpenseModalOpen } = useApp()
  const { expenses, deleteExpense } = useExpenses()
  const [, forceUpdate] = React.useState({})

  const handleSettingsUpdated = () => {
    forceUpdate({})
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'transactions':
        return (
          <TransactionsPage
            expenses={expenses}
            onDeleteExpense={deleteExpense}
            onAddTransaction={() => setIsExpenseModalOpen(true)}
          />
        )
      case 'challenges':
        return (
          <div className="text-center py-20">
            <h1 className="text-2xl font-medium text-foreground">Utmaningar</h1>
            <p className="text-muted-foreground mt-2">Kommer snart...</p>
          </div>
        )
      case 'analytics':
        return (
          <div className="text-center py-20">
            <h1 className="text-2xl font-medium text-foreground">Analys</h1>
            <p className="text-muted-foreground mt-2">Kommer snart...</p>
          </div>
        )
      case 'settings':
        return <ProfilePage onSettingsUpdated={handleSettingsUpdated} />
      default:
        return <OverviewPage />
    }
  }

  return (
    <Layout>
      {renderPage()}
      <TransactionModal 
        isOpen={isExpenseModalOpen} 
        onClose={() => setIsExpenseModalOpen(false)} 
      />
    </Layout>
  )
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}

export default App
