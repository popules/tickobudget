import { Home, PieChart, Target, Settings, CreditCard } from "lucide-react";
import { cn } from "../../lib/utils";
import { useApp } from "../../contexts/AppContext";
import { TickoLogo } from "../ui/ticko-logo";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className, ...props }: SidebarProps) {
  const { currentPage, setCurrentPage } = useApp()

  return (
    <div
      className={cn(
        "pb-12 h-screen border-r border-foreground/5 bg-card/50 backdrop-blur-xl w-64 flex flex-col",
        className
      )}
      {...props}
    >
      <div className="space-y-4 py-4 flex-1">
        <div className="px-3 py-2">
          <div className="mb-2 px-4 py-4">
            <TickoLogo />
          </div>
          <div className="space-y-1 mt-6">
            <SidebarButton 
              icon={<Home size={20} />} 
              label="Översikt" 
              active={currentPage === 'overview'} 
              onClick={() => setCurrentPage('overview')}
            />
            <SidebarButton 
              icon={<Target size={20} />} 
              label="Utmaningar" 
              active={currentPage === 'challenges'}
              onClick={() => setCurrentPage('challenges')}
            />
            <SidebarButton 
              icon={<PieChart size={20} />} 
              label="Analys" 
              active={currentPage === 'analytics'}
              onClick={() => setCurrentPage('analytics')}
            />
            <SidebarButton 
              icon={<CreditCard size={20} />} 
              label="Transaktioner" 
              active={currentPage === 'transactions'}
              onClick={() => setCurrentPage('transactions')}
            />
          </div>
        </div>
      </div>
      <div className="px-3 py-2 mt-auto">
        <SidebarButton 
          icon={<Settings size={20} />} 
          label="Inställningar" 
          active={currentPage === 'settings'}
          onClick={() => setCurrentPage('settings')}
        />
      </div>
    </div>
  );
}

function SidebarButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all hover:bg-foreground/5",
        active ? "bg-primary/10 text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {icon}
      {label}
    </button>
  );
}
