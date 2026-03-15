import * as React from "react"
import type { Expense, ExpenseInput } from "../lib/expenses"
import { ExpenseStorage } from "../lib/expenses"

export function useExpenses() {
  const [expenses, setExpenses] = React.useState<Expense[]>([])

  // Load expenses from localStorage on mount
  React.useEffect(() => {
    const loadedExpenses = ExpenseStorage.getExpenses()
    setExpenses(loadedExpenses)
  }, [])

  const addExpense = React.useCallback((expense: ExpenseInput) => {
    const newExpense = ExpenseStorage.addExpense(expense)
    setExpenses((prev: Expense[]) => [newExpense, ...prev])
    return newExpense
  }, [])

  const deleteExpense = React.useCallback((id: string) => {
    const success = ExpenseStorage.deleteExpense(id)
    if (success) {
      setExpenses((prev: Expense[]) => prev.filter((e: Expense) => e.id !== id))
    }
    return success
  }, [])

  const getCurrentMonthTotal = React.useCallback(() => {
    const now = new Date()
    return ExpenseStorage.getTotalByMonth(now.getFullYear(), now.getMonth() + 1)
  }, [])

  const getCurrentMonthByCategory = React.useCallback(() => {
    const now = new Date()
    return ExpenseStorage.getTotalByCategory(now.getFullYear(), now.getMonth() + 1)
  }, [])

  return {
    expenses,
    addExpense,
    deleteExpense,
    getCurrentMonthTotal,
    getCurrentMonthByCategory,
  }
}
