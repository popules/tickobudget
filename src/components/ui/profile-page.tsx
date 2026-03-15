import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { Button } from "./button"
import { Save, RotateCcw, Target, TrendingUp, Wallet } from "lucide-react"
import { cn } from "../../lib/utils"
import { BudgetSettingsStorage, DEFAULT_BUDGET_SETTINGS } from "../../lib/budget-settings"

interface ProfilePageProps {
  onSettingsUpdated: () => void
}

export function ProfilePage({ onSettingsUpdated }: ProfilePageProps) {
  const [settings, setSettings] = React.useState(BudgetSettingsStorage.getSettings())
  const [tempSettings, setTempSettings] = React.useState(settings)

  const handleSave = () => {
    BudgetSettingsStorage.saveSettings(tempSettings)
    setSettings(tempSettings)
    onSettingsUpdated()
  }

  const handleReset = () => {
    setTempSettings(DEFAULT_BUDGET_SETTINGS)
  }

  const availableForSpending = tempSettings.monthlyIncome - tempSettings.monthlyBudget - tempSettings.savingsTarget
  const isValid = availableForSpending >= 0 && tempSettings.paydayDay >= 1 && tempSettings.paydayDay <= 31

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-foreground">Profil & Budget</h1>
        <p className="text-base text-muted-foreground mt-1 font-light">
          Ställ in din månatliga budget och sparmål.
        </p>
      </div>

      {/* Quick Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
              <Wallet size={16} />
              Månadsinkomst
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-light text-foreground tracking-tighter">
              {tempSettings.monthlyIncome.toLocaleString('sv-SE')}<span className="text-lg text-muted-foreground"> kr</span>
            </span>
          </CardContent>
        </Card>
        
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
              <Target size={16} />
              Budget
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-light text-foreground tracking-tighter">
              {tempSettings.monthlyBudget.toLocaleString('sv-SE')}<span className="text-lg text-muted-foreground"> kr</span>
            </span>
          </CardContent>
        </Card>
        
        <Card className="bg-background/50 border-foreground/5 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
              <TrendingUp size={16} />
              Sparmål
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-light text-foreground tracking-tighter">
              {tempSettings.savingsTarget.toLocaleString('sv-SE')}<span className="text-lg text-muted-foreground"> kr</span>
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Settings Form */}
      <Card className="bg-background/50 border-foreground/5 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Budget-inställningar
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Monthly Income */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Månadsinkomst (netto)</label>
            <div className="relative">
              <input
                type="number"
                value={tempSettings.monthlyIncome}
                onChange={(e) => setTempSettings({...tempSettings, monthlyIncome: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 rounded-xl border border-foreground/10 bg-background/50 text-foreground placeholder-foreground/40 focus:outline-none focus:border-foreground/20 transition-colors"
                placeholder="0"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground">kr</span>
            </div>
            <p className="text-xs text-muted-foreground">Din inkomst efter skatt</p>
          </div>

          {/* Monthly Budget */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Månadsbudget</label>
            <div className="relative">
              <input
                type="number"
                value={tempSettings.monthlyBudget}
                onChange={(e) => setTempSettings({...tempSettings, monthlyBudget: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 rounded-xl border border-foreground/10 bg-background/50 text-foreground placeholder-foreground/40 focus:outline-none focus:border-foreground/20 transition-colors"
                placeholder="0"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground">kr</span>
            </div>
            <p className="text-xs text-muted-foreground">Fasta kostnader (hyra, räkningar, försäkringar etc)</p>
          </div>

          {/* Savings Target */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Sparmål</label>
            <div className="relative">
              <input
                type="number"
                value={tempSettings.savingsTarget}
                onChange={(e) => setTempSettings({...tempSettings, savingsTarget: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 rounded-xl border border-foreground/10 bg-background/50 text-foreground placeholder-foreground/40 focus:outline-none focus:border-foreground/20 transition-colors"
                placeholder="0"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground">kr</span>
            </div>
            <p className="text-xs text-muted-foreground">Hur mycket du vill spara varje månad</p>
          </div>

          {/* Payday */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Lönedag</label>
            <div className="relative">
              <input
                type="number"
                min="1"
                max="31"
                value={tempSettings.paydayDay}
                onChange={(e) => setTempSettings({...tempSettings, paydayDay: parseInt(e.target.value) || 25})}
                className="w-full px-4 py-3 rounded-xl border border-foreground/10 bg-background/50 text-foreground placeholder-foreground/40 focus:outline-none focus:border-foreground/20 transition-colors"
                placeholder="25"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground">dagen</span>
            </div>
            <p className="text-xs text-muted-foreground">Vilken dag i månaden du får lön (1-31)</p>
          </div>

          {/* Summary */}
          <div className={cn(
            "p-4 rounded-xl border",
            isValid 
              ? "bg-green-500/5 border-green-500/20" 
              : "bg-red-500/5 border-red-500/20"
          )}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Kvar att spendera:</span>
              <span className={cn(
                "text-lg font-bold",
                isValid ? "text-green-500" : "text-red-500"
              )}>
                {availableForSpending.toLocaleString('sv-SE')} kr
              </span>
            </div>
            <p className={cn(
              "text-xs mt-1",
              isValid ? "text-green-600" : "text-red-600"
            )}>
              {isValid 
                ? "✓ Budgeten är i balans" 
                : "⚠️ Kontrollera att alla värden är korrekta"
              }
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button 
              onClick={handleSave}
              disabled={!isValid}
              className="flex-1 rounded-xl"
            >
              <Save size={16} className="mr-2" />
              Spara inställningar
            </Button>
            <Button 
              variant="outline" 
              onClick={handleReset}
              className="rounded-xl"
            >
              <RotateCcw size={16} className="mr-2" />
              Återställ
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
