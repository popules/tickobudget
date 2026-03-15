import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { cn } from "../../lib/utils"
import { BUDGET_CATEGORIES } from "../../lib/expenses"

interface BudgetCategoriesProps {
  currentMonthSpending: Record<string, number>
}

export function BudgetCategories({ currentMonthSpending }: BudgetCategoriesProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {BUDGET_CATEGORIES.map((category) => {
        const spent = currentMonthSpending[category.id] || 0
        const remaining = category.monthlyLimit - spent
        const percentageUsed = Math.min((spent / category.monthlyLimit) * 100, 100)
        const isOverBudget = spent > category.monthlyLimit
        const Icon = category.icon

        return (
          <Card 
            key={category.id} 
            className={cn(
              "bg-background/50 border-foreground/5 shadow-sm transition-all duration-200",
              isOverBudget && "border-red-500/20 bg-red-500/5"
            )}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-3">
                <div 
                  className="p-2 rounded-xl"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <Icon 
                    size={18} 
                    className="text-foreground"
                    style={{ color: category.color }}
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{category.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {spent.toLocaleString("sv-SE")} kr av {category.monthlyLimit.toLocaleString("sv-SE")} kr
                  </p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {/* Progress bar */}
                <div className="h-2 w-full bg-foreground/10 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-500 ease-out",
                      isOverBudget 
                        ? "bg-red-500" 
                        : percentageUsed > 80 
                          ? "bg-orange-500" 
                          : "bg-primary"
                    )}
                    style={{ width: `${Math.min(percentageUsed, 100)}%` }}
                  />
                </div>
                
                {/* Status text */}
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-muted-foreground">
                    {percentageUsed.toFixed(0)}% använt
                  </span>
                  <span className={cn(
                    "text-xs font-medium",
                    isOverBudget 
                      ? "text-red-500" 
                      : remaining > 0 
                        ? "text-green-500" 
                        : "text-orange-500"
                  )}>
                    {isOverBudget 
                      ? `+${Math.abs(remaining).toLocaleString("sv-SE")} kr överskridet`
                      : remaining > 0 
                        ? `${remaining.toLocaleString("sv-SE")} kr kvar`
                        : "Budget uppnådd"
                    }
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
