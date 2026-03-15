import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { Button } from "./button"
import { Trash2, Plus, Filter, Calendar } from "lucide-react"
import { cn } from "../../lib/utils"
import type { Expense } from "../../lib/expenses"
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "../../lib/expenses"

interface TransactionsPageProps {
  expenses: Expense[]
  onDeleteExpense: (id: string) => void
  onAddTransaction: () => void
}

export function TransactionsPage({ expenses, onDeleteExpense, onAddTransaction }: TransactionsPageProps) {
  const [filter, setFilter] = React.useState<'all' | 'expense' | 'income'>('all')
  const [categoryFilter, setCategoryFilter] = React.useState<string>('all')
  
  const filteredExpenses = expenses.filter(expense => {
    const typeMatch = filter === 'all' || expense.type === filter
    const categoryMatch = categoryFilter === 'all' || expense.category === categoryFilter
    return typeMatch && categoryMatch
  })

  const getCategoryInfo = (categoryId: string, type: 'expense' | 'income') => {
    const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES
    return categories.find(cat => cat.id === categoryId)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('sv-SE', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      weekday: 'short'
    })
  }

  const formatAmount = (amount: number, type: 'expense' | 'income') => {
    const formatted = amount.toLocaleString('sv-SE')
    return type === 'expense' ? `-${formatted} kr` : `+${formatted} kr`
  }

  const totalExpenses = filteredExpenses
    .filter(e => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0)
    
  const totalIncome = filteredExpenses
    .filter(e => e.type === 'income')
    .reduce((sum, e) => sum + e.amount, 0)
    
  const netTotal = totalIncome - totalExpenses

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-medium tracking-tight text-foreground">Transaktioner</h1>
          <p className="text-base text-muted-foreground mt-1 font-light">
            Se och hantera alla dina ekonomiska transaktioner.
          </p>
        </div>
        <Button onClick={onAddTransaction} className="rounded-full shadow-sm gap-2">
          <Plus size={16} />
          Ny Transaktion
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Utgifter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-light text-red-500 tracking-tighter">
              -{totalExpenses.toLocaleString('sv-SE')} kr
            </span>
          </CardContent>
        </Card>
        
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Inkomster
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-light text-green-500 tracking-tighter">
              +{totalIncome.toLocaleString('sv-SE')} kr
            </span>
          </CardContent>
        </Card>
        
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Netto
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className={cn(
              "text-2xl font-light tracking-tighter",
              netTotal >= 0 ? "text-green-500" : "text-red-500"
            )}>
              {netTotal >= 0 ? '+' : ''}{netTotal.toLocaleString('sv-SE')} kr
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-background/50 border-foreground/5 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <Filter size={16} />
            Filter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
              className="rounded-full"
            >
              Alla
            </Button>
            <Button
              variant={filter === 'expense' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('expense')}
              className="rounded-full"
            >
              Utgifter
            </Button>
            <Button
              variant={filter === 'income' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('income')}
              className="rounded-full"
            >
              Inkomster
            </Button>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={categoryFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCategoryFilter('all')}
              className="rounded-full text-xs"
            >
              Alla kategorier
            </Button>
            {filter !== 'income' && EXPENSE_CATEGORIES.map(cat => (
              <Button
                key={cat.id}
                variant={categoryFilter === cat.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCategoryFilter(cat.id)}
                className="rounded-full text-xs"
              >
                {cat.label}
              </Button>
            ))}
            {filter === 'income' && INCOME_CATEGORIES.map(cat => (
              <Button
                key={cat.id}
                variant={categoryFilter === cat.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCategoryFilter(cat.id)}
                className="rounded-full text-xs"
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transactions List */}
      <Card className="bg-background/50 border-foreground/5 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Transaktioner ({filteredExpenses.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredExpenses.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Inga transaktioner hittades</p>
              <Button onClick={onAddTransaction} variant="outline" className="mt-4 rounded-full">
                <Plus size={16} className="mr-2" />
                Lägg till första transaktionen
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredExpenses.map((expense) => {
                const categoryInfo = getCategoryInfo(expense.category, expense.type)
                const Icon = categoryInfo?.icon
                
                return (
                  <div
                    key={expense.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-foreground/5 hover:bg-foreground/5 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      {Icon && (
                        <div 
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: `${categoryInfo?.color}20` }}
                        >
                          <Icon size={18} style={{ color: categoryInfo?.color }} />
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground">
                            {categoryInfo?.label || expense.category}
                          </p>
                          {expense.description && (
                            <span className="text-sm text-muted-foreground">
                              · {expense.description}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <Calendar size={12} />
                          {formatDate(expense.date)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "font-medium text-lg tracking-tighter",
                        expense.type === 'expense' ? "text-red-500" : "text-green-500"
                      )}>
                        {formatAmount(expense.amount, expense.type)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteExpense(expense.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-600 hover:bg-red-500/10"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
