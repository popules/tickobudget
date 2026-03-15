import * as React from 'react'
import { Layout } from './components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Button } from './components/ui/button'
import { ExpenseModal } from './components/ui/expense-modal'
import { ArrowRight } from 'lucide-react'

function App() {
  const [isExpenseModalOpen, setIsExpenseModalOpen] = React.useState(false)

  return (
    <Layout>
      <div className="flex flex-col gap-8">
        <header className="flex justify-between items-end pb-4 border-b border-foreground/5">
          <div>
            <h1 className="text-3xl font-medium tracking-tight text-foreground">Välkommen tillbaka.</h1>
            <p className="text-base text-muted-foreground mt-1 font-light">Du är på god väg att krossa månadens sparmål.</p>
          </div>
          <Button 
            className="rounded-full shadow-sm gap-2 px-6 font-medium tracking-wide"
            onClick={() => setIsExpenseModalOpen(true)}
          >
            Logga Utgift <ArrowRight size={16} />
          </Button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {/* Main Visual Metaphor Placeholder - Redesigned */}
          <Card className="md:col-span-2 row-span-2 overflow-hidden relative border-none bg-gradient-to-br from-background to-secondary/10">
            <CardHeader className="relative z-10 pb-0">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                Ekonomisk Hälsa
              </CardTitle>
            </CardHeader>
            <CardContent className="h-72 flex items-center justify-center relative z-10">
              <div className="relative flex items-center justify-center">
                {/* Outer sophisticated ring */}
                <svg className="w-48 h-48 transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="transparent"
                    className="text-foreground/5"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray="553"
                    strokeDashoffset="83" // 85% full
                    className="text-primary transition-all duration-1000 ease-out"
                  />
                </svg>
                {/* Inner content */}
                <div className="absolute text-center">
                 <span className="block text-5xl font-light text-foreground tracking-tighter">85<span className="text-2xl text-muted-foreground">%</span></span>
                 <span className="block text-xs font-medium text-primary mt-1 uppercase tracking-widest">I Balans</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Streaks - Redesigned for Scandinavian Minimalism */}
          <Card className="bg-background/50 border-foreground/5 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-light text-foreground tracking-tighter">4</span>
                <span className="text-base font-medium text-muted-foreground">dagar</span>
              </div>
              <p className="text-sm text-foreground/60 mt-2 font-light">Utan oplanerade utgifter. Bra momentum.</p>
            </CardContent>
          </Card>

          {/* Weekly Quest - Redesigned for Scandinavian Minimalism */}
          <Card className="bg-background/50 border-foreground/5 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                Mål: Hemmalagad Helg
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-end mb-3">
                <span className="text-3xl font-light text-foreground tracking-tighter">300<span className="text-lg text-muted-foreground">kr</span></span>
                <span className="text-sm font-medium text-muted-foreground">av 500 kr</span>
              </div>
              <div className="h-1.5 w-full bg-foreground/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary/80 w-[60%] rounded-full" />
              </div>
            </CardContent>
          </Card>
        </div>
        <ExpenseModal 
          isOpen={isExpenseModalOpen} 
          onClose={() => setIsExpenseModalOpen(false)} 
        />
      </div>
    </Layout>
  )
}

export default App
