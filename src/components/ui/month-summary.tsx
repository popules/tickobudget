import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { cn } from "../../lib/utils"

interface MonthSummaryProps {
  totalExpenses: number
  monthlyIncome: number
  monthlyBudget: number
  savingsTarget: number
  daysInMonth: number
  currentDay: number
  paydayDay: number
}

export function MonthSummary({
  totalExpenses,
  monthlyIncome,
  monthlyBudget,
  savingsTarget,
  daysInMonth,
  currentDay,
  paydayDay
}: MonthSummaryProps) {
  const availableForSpending = monthlyIncome - monthlyBudget - savingsTarget
  const remainingBudget = availableForSpending - totalExpenses
  const dailyBudget = availableForSpending / daysInMonth
  
  // Beräkna dagar kvar till nästa lön
  let daysUntilNextPayday = paydayDay - currentDay
  if (daysUntilNextPayday <= 0) {
    // Om vi har passerat lönedagen denna månad, räkna till nästa månad
    daysUntilNextPayday = daysInMonth - currentDay + paydayDay
  }
  
  // Beräkna realistisk daglig budget baserat på tid till nästa lön
  const realisticDailyBudget = remainingBudget / daysUntilNextPayday

  // Logiska meddelanden när inga utgifter finns
  const hasExpenses = totalExpenses > 0
  const expectedSpendingByNow = dailyBudget * currentDay
  const spendingVariance = hasExpenses ? totalExpenses - expectedSpendingByNow : 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Totala utgifter */}
      <Card className="bg-background/50 border-foreground/5 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Totala Utgifter
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <span className="block text-3xl font-light text-foreground tracking-tighter">
              {totalExpenses.toLocaleString("sv-SE")}<span className="text-lg text-muted-foreground"> kr</span>
            </span>
            <div className="text-xs text-muted-foreground">
              av {availableForSpending.toLocaleString("sv-SE")} kr budget
            </div>
            <div className="h-1.5 w-full bg-foreground/10 rounded-full overflow-hidden mt-2">
              <div 
                className={cn(
                  "h-full rounded-full transition-all duration-500 ease-out",
                  totalExpenses > availableForSpending 
                    ? "bg-red-500" 
                    : totalExpenses / availableForSpending > 0.8 
                      ? "bg-orange-500" 
                      : "bg-primary"
                )}
                style={{ width: `${Math.min((totalExpenses / availableForSpending) * 100, 100)}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Återstående budget */}
      <Card className="bg-background/50 border-foreground/5 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Återstående
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <span className={cn(
              "block text-3xl font-light tracking-tighter",
              remainingBudget >= 0 ? "text-green-500" : "text-red-500"
            )}>
              {Math.abs(remainingBudget).toLocaleString("sv-SE")}<span className="text-lg text-muted-foreground"> kr</span>
            </span>
            <div className="text-xs text-muted-foreground">
              {remainingBudget >= 0 ? "kvar att spendera" : "över budget"}
            </div>
            <div className="text-xs text-muted-foreground">
              {daysUntilNextPayday} dagar kvar att spendera
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daglig budget */}
      <Card className="bg-background/50 border-foreground/5 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Daglig Budget
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <span className="block text-3xl font-light text-foreground tracking-tighter">
              {Math.round(realisticDailyBudget).toLocaleString('sv-SE')}<span className="text-lg text-muted-foreground"> kr</span>
            </span>
            <div className="text-xs text-muted-foreground">
              {daysUntilNextPayday} dagar till nästa lön
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Avvikelse */}
      <Card className="bg-background/50 border-foreground/5 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Avvikelse
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {!hasExpenses ? (
              <>
                <span className="block text-3xl font-light text-muted-foreground tracking-tighter">
                  --<span className="text-lg text-muted-foreground"> kr</span>
                </span>
                <div className="text-xs text-muted-foreground">
                  Inga utgifter än
                </div>
              </>
            ) : (
              <>
                <span className={cn(
                  "block text-3xl font-light tracking-tighter",
                  spendingVariance <= 0 ? "text-green-500" : "text-orange-500"
                )}>
                  {spendingVariance <= 0 ? "-" : "+"}{Math.abs(spendingVariance).toLocaleString('sv-SE')}<span className="text-lg text-muted-foreground"> kr</span>
                </span>
                <div className="text-xs text-muted-foreground">
                  {spendingVariance <= 0 ? "under plan" : "över plan"}
                </div>
              </>
            )}
            <div className="text-xs text-muted-foreground mt-1">
              vid dag {currentDay} av {daysInMonth}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
