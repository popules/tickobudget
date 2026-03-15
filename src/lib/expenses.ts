import { Coffee, ShoppingBag, Car, Zap, Briefcase, Gift, TrendingUp } from "lucide-react"

export interface Expense {
  id: string
  amount: number
  category: string
  date: string
  description?: string
  type: 'expense' | 'income'
}

export interface ExpenseInput {
  amount: number
  category: string
  description?: string
  type?: 'expense' | 'income'
}

export interface BudgetCategory {
  id: string
  label: string
  icon: React.ComponentType<any>
  color: string
  monthlyLimit: number
}

export interface ExpenseCategory {
  id: string
  label: string
  icon: React.ComponentType<any>
  color: string
}

export interface IncomeCategory {
  id: string
  label: string
  icon: React.ComponentType<any>
  color: string
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { id: "food", label: "Mat & Dryck", icon: Coffee, color: "#3b82f6" },
  { id: "shopping", label: "Shopping", icon: ShoppingBag, color: "#8b5cf6" },
  { id: "transport", label: "Transport", icon: Car, color: "#ef4444" },
  { id: "misc", label: "Övrigt", icon: Zap, color: "#f59e0b" },
]

export const INCOME_CATEGORIES: IncomeCategory[] = [
  { id: "salary", label: "Lön", icon: Briefcase, color: "#10b981" },
  { id: "bonus", label: "Bonus", icon: Gift, color: "#f59e0b" },
  { id: "other", label: "Övrig inkomst", icon: TrendingUp, color: "#8b5cf6" },
]

export const BUDGET_CATEGORIES: BudgetCategory[] = [
  { id: "food", label: "Mat & Dryck", icon: Coffee, color: "#3b82f6", monthlyLimit: 5000 },
  { id: "shopping", label: "Shopping", icon: ShoppingBag, color: "#8b5cf6", monthlyLimit: 3000 },
  { id: "transport", label: "Transport", icon: Car, color: "#ef4444", monthlyLimit: 2000 },
  { id: "misc", label: "Övrigt", icon: Zap, color: "#f59e0b", monthlyLimit: 2500 },
]

export class ExpenseStorage {
  private static readonly STORAGE_KEY = "tickobudget_expenses"

  static getExpenses(): Expense[] {
    if (typeof window === "undefined") return []
    
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  static addExpense(expense: ExpenseInput): Expense {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      type: expense.type || 'expense'
    }

    const expenses = this.getExpenses()
    expenses.unshift(newExpense) // Lägg nyast först
    
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(expenses))
    } catch {
      // Hantera storage error
    }
    
    return newExpense
  }

  static deleteExpense(id: string): boolean {
    const expenses = this.getExpenses()
    const filtered = expenses.filter(e => e.id !== id)
    
    if (filtered.length === expenses.length) return false
    
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered))
      return true
    } catch {
      return false
    }
  }

  static getExpensesByMonth(year: number, month: number): Expense[] {
    const expenses = this.getExpenses()
    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 0, 23, 59, 59)
    
    return expenses.filter(expense => {
      const expenseDate = new Date(expense.date)
      return expenseDate >= startDate && expenseDate <= endDate
    })
  }

  static getTotalByMonth(year: number, month: number): number {
    return this.getExpensesByMonth(year, month)
      .reduce((sum, expense) => sum + expense.amount, 0)
  }

  static getTotalByCategory(year: number, month: number): Record<string, number> {
    const expenses = this.getExpensesByMonth(year, month)
    const totals: Record<string, number> = {}
    
    expenses.forEach(expense => {
      totals[expense.category] = (totals[expense.category] || 0) + expense.amount
    })
    
    return totals
  }
}
