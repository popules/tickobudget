import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Coffee, ShoppingBag, Car, Zap } from "lucide-react"
import { Button } from "./button"
import { cn } from "../../lib/utils"

interface ExpenseModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ExpenseModal({ isOpen, onClose }: ExpenseModalProps) {
  const [amount, setAmount] = React.useState("")
  const [category, setCategory] = React.useState<string | null>(null)

  // Reset state when closing
  React.useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setAmount("")
        setCategory(null)
      }, 300)
    }
  }, [isOpen])

  const categories = [
    { id: "food", label: "Mat & Dryck", icon: Coffee },
    { id: "shopping", label: "Shopping", icon: ShoppingBag },
    { id: "transport", label: "Transport", icon: Car },
    { id: "misc", label: "Övrigt", icon: Zap },
  ]

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Only allow numbers and backspace
    if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Enter') {
      e.preventDefault()
    }
  }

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
                <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Logga Utgift</h2>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-foreground/5 transition-colors text-muted-foreground hover:text-foreground">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 pt-0 space-y-8">
                {/* Huge Amount Input */}
                <div className="relative">
                  <div className="flex items-center justify-center border-b-2 border-foreground/10 pb-4 focus-within:border-primary transition-colors">
                    <input
                      type="text"
                      inputMode="numeric"
                      autoFocus
                      placeholder="0"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))} // only digits
                      onKeyDown={handleKeyPress}
                      className="bg-transparent text-center text-7xl font-light tracking-tighter outline-none w-full text-foreground placeholder-foreground/20"
                    />
                    <span className="absolute right-4 bottom-6 text-2xl font-light text-muted-foreground">kr</span>
                  </div>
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
                              ? "border-primary bg-primary/5 text-primary shadow-sm"
                              : "border-foreground/5 bg-card/50 text-foreground/70 hover:bg-foreground/5 hover:text-foreground hover:border-foreground/10"
                          )}
                        >
                          <Icon size={20} className={isSelected ? "text-primary" : "text-muted-foreground"} />
                          <span className="font-medium text-sm">{cat.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Submit */}
                <Button 
                  size="lg" 
                  className="w-full rounded-2xl h-14 text-lg font-medium tracking-wide shadow-glow disabled:opacity-50 disabled:shadow-none"
                  disabled={!amount || !category}
                  onClick={() => {
                    // Placeholder for actually saving the data
                    console.log("Saving expense:", { amount, category })
                    onClose()
                  }}
                >
                  Spara Utgift
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
