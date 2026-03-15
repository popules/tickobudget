import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { BUDGET_CATEGORIES } from "../../lib/expenses"

interface CategoryChartProps {
  categorySpending: Record<string, number>
  totalExpenses: number
}

export function CategoryChart({ categorySpending, totalExpenses }: CategoryChartProps) {
  if (totalExpenses === 0) {
    return (
      <Card className="bg-background/50 border-foreground/5 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Fördelning
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground text-sm">Inga utgifter denna månad</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Calculate angles for pie chart
  let currentAngle = -90 // Start from top
  const segments = BUDGET_CATEGORIES.map(category => {
    const amount = categorySpending[category.id] || 0
    const percentage = (amount / totalExpenses) * 100
    const angle = (percentage / 100) * 360
    
    const startAngle = currentAngle
    const endAngle = currentAngle + angle
    currentAngle = endAngle

    return {
      category,
      amount,
      percentage,
      startAngle,
      endAngle
    }
  }).filter(segment => segment.amount > 0)

  // Create SVG path for pie segment
  const createPiePath = (startAngle: number, endAngle: number, innerRadius: number, outerRadius: number) => {
    const startAngleRad = (startAngle * Math.PI) / 180
    const endAngleRad = (endAngle * Math.PI) / 180

    const x1 = Math.cos(startAngleRad) * innerRadius
    const y1 = Math.sin(startAngleRad) * innerRadius
    const x2 = Math.cos(startAngleRad) * outerRadius
    const y2 = Math.sin(startAngleRad) * outerRadius
    const x3 = Math.cos(endAngleRad) * outerRadius
    const y3 = Math.sin(endAngleRad) * outerRadius
    const x4 = Math.cos(endAngleRad) * innerRadius
    const y4 = Math.sin(endAngleRad) * innerRadius

    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0

    return `
      M ${x1} ${y1}
      L ${x2} ${y2}
      A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x3} ${y3}
      L ${x4} ${y4}
      A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x1} ${y1}
      Z
    `
  }

  return (
    <Card className="bg-background/50 border-foreground/5 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
          Fördelning per Kategori
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Pie Chart */}
          <div className="flex justify-center">
            <svg width="200" height="200" viewBox="-100 -100 200 200" className="transform -rotate-90">
              {segments.map((segment) => (
                <path
                  key={segment.category.id}
                  d={createPiePath(segment.startAngle, segment.endAngle, 60, 80)}
                  fill={segment.category.color}
                  className="transform rotate-90 origin-center"
                  style={{ transformOrigin: 'center' }}
                />
              ))}
            </svg>
          </div>

          {/* Legend */}
          <div className="space-y-2">
            {segments.map((segment) => (
              <div key={segment.category.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: segment.category.color }}
                  />
                  <span className="text-sm text-foreground">{segment.category.label}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">
                    {segment.amount.toLocaleString("sv-SE")} kr
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {segment.percentage.toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
