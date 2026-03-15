export interface BudgetSettings {
  monthlyIncome: number
  monthlyBudget: number
  savingsTarget: number
  paydayDay: number // 1-31, vilken dag i månaden du får lön
}

export const DEFAULT_BUDGET_SETTINGS: BudgetSettings = {
  monthlyIncome: 37500,
  monthlyBudget: 15000,
  savingsTarget: 10000,
  paydayDay: 25,
}

export class BudgetSettingsStorage {
  private static readonly STORAGE_KEY = "tickobudget_budget_settings"

  static getSettings(): BudgetSettings {
    if (typeof window === "undefined") return DEFAULT_BUDGET_SETTINGS
    
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Validate that required fields exist and are numbers
        if (parsed.monthlyIncome && parsed.monthlyBudget && parsed.savingsTarget && parsed.paydayDay) {
          return {
            monthlyIncome: Number(parsed.monthlyIncome),
            monthlyBudget: Number(parsed.monthlyBudget),
            savingsTarget: Number(parsed.savingsTarget),
            paydayDay: Number(parsed.paydayDay),
          }
        }
      }
    } catch {
      // If anything goes wrong, return defaults
    }
    
    return DEFAULT_BUDGET_SETTINGS
  }

  static saveSettings(settings: BudgetSettings): void {
    if (typeof window === "undefined") return
    
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Handle storage error silently
    }
  }

  static resetToDefaults(): void {
    this.saveSettings(DEFAULT_BUDGET_SETTINGS)
  }

  static getAvailableForSpending(): number {
    const settings = this.getSettings()
    return settings.monthlyIncome - settings.monthlyBudget - settings.savingsTarget
  }
}
