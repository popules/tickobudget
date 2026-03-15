import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Button } from "./button"
import { cn } from "../../lib/utils"
import { ExpenseStorage, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "../../lib/expenses"

interface TransactionModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TransactionModal({ isOpen, onClose }: TransactionModalProps) {
  const [amount, setAmount] = React.useState("")
  const [category, setCategory] = React.useState<string | null>(null)
  const [description, setDescription] = React.useState("")
  const [transactionType, setTransactionType] = React.useState<'expense' | 'income'>('expense')

  // Reset state when closing
  React.useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setAmount("")
        setCategory(null)
        setDescription("")
        setTransactionType('expense')
      }, 300)
    }
  }, [isOpen])

  const categories = transactionType === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Only allow numbers and backspace
    if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Enter') {
      e.preventDefault()
    }
  }

  const handleSubmit = () => {
    const expenseAmount = parseInt(amount)
    if (expenseAmount > 0 && category) {
      ExpenseStorage.addExpense({
        amount: expenseAmount,
        category,
        description: description.trim() || undefined,
        type: transactionType
      })
      console.log("Transaction sparad:", { amount: expenseAmount, category, description, type: transactionType })
      onClose()
    }
  }

  const isIncome = transactionType === 'income'
  const modalTitle = isIncome ? "Ny Inkomst" : "Ny Utgift"
  const submitText = isIncome ? "Spara Inkomst" : "Spara Utgift"
  const placeholderText = isIncome ? "0" : "0"
  const currencySign = "kr"

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-md"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-lg rounded-3xl bg-background shadow-2xl pointer-events-auto overflow-hidden border border-foreground/5"
            >
              <div className="flex justify-between items-center p-6 pb-2">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "p-2 rounded-xl",
                    isIncome ? "bg-green-500/10" : "bg-red-500/10"
                  )}>
                    {isIncome ? (
                      <ArrowUpRight size={20} className="text-green-500" />
                    ) : (
                      <ArrowDownRight size={20} className="text-red-500" />
                    )}
                  </div>
                  <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                    {modalTitle}
                  </h2>
                </div>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-foreground/5 transition-colors text-muted-foreground hover:text-foreground">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 pt-0 space-y-8">
                {/* Transaction Type Toggle */}
                <div className="flex gap-2 p-1 bg-foreground/5 rounded-xl">
                  <button
                    onClick={() => setTransactionType('expense')}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-sm transition-all",
                      !isIncome 
                        ? "bg-background text-red-500 shadow-sm" 
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <ArrowDownRight size={16} />
                    Utgift
                  </button>
                  <button
                    onClick={() => setTransactionType('income')}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-sm transition-all",
                      isIncome 
                        ? "bg-background text-green-500 shadow-sm" 
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <ArrowUpRight size={16} />
                    Inkomst
                  </button>
                </div>

                {/* Huge Amount Input */}
                <div className="relative">
                  <div className={cn(
                    "flex items-center justify-center border-b-2 pb-4 focus-within transition-colors",
                    isIncome 
                      ? "border-green-500/20 focus-within:border-green-500" 
                      : "border-red-500/20 focus-within:border-red-500"
                  )}>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoFocus
                      placeholder={placeholderText}
                      value={amount}
                      onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
                      onKeyDown={handleKeyPress}
                      className="bg-transparent text-center text-7xl font-light tracking-tighter outline-none w-full text-foreground placeholder-foreground/20"
                    />
                    <span className="absolute right-4 bottom-6 text-2xl font-light text-muted-foreground">{currencySign}</span>
                  </div>
                </div>

                {/* Description Input */}
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground text-center">Beskrivning (frivillig)</p>
                  <input
                    type="text"
                    placeholder="t.ex. Tröja på HM, Lön Januari, Bio-biljetter..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-foreground/10 bg-background/50 text-foreground placeholder-foreground/40 focus:outline-none focus:border-foreground/20 transition-colors text-center"
                  />
                </div>

                {/* Categories */}
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground text-center">Välj Kategori</p>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map((cat) => {
                      const Icon = cat.icon
                      const isSelected = category === cat.id
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setCategory(cat.id)}
                          className={cn(
                            "flex items-center gap-3 p-4 rounded-2xl border transition-all duration-200",
                            isSelected
                              ? isIncome
                                ? "border-green-500 bg-green-500/5 text-green-500 shadow-sm"
                                : "border-red-500 bg-red-500/5 text-red-500 shadow-sm"
                              : "border-foreground/5 bg-card/50 text-foreground/70 hover:bg-foreground/5 hover:text-foreground hover:border-foreground/10"
                          )}
                        >
                          <Icon size={20} className={isSelected ? (isIncome ? "text-green-500" : "text-red-500") : "text-muted-foreground"} />
                          <span className="font-medium text-sm">{cat.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Submit */}
                <Button 
                  size="lg" 
                  className={cn(
                    "w-full rounded-2xl h-14 text-lg font-medium tracking-wide shadow-glow disabled:opacity-50 disabled:shadow-none",
                    isIncome 
                      ? "bg-green-500 hover:bg-green-600 text-white" 
                      : "bg-red-500 hover:bg-red-600 text-white"
                  )}
                  disabled={!amount || !category}
                  onClick={handleSubmit}
                >
                  {submitText}
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
