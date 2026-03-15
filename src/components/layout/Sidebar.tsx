import { Home, PieChart, Target, Settings, CreditCard } from "lucide-react";
import { cn } from "../../lib/utils";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className, ...props }: SidebarProps) {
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
          <h2 className="mb-2 px-4 text-2xl font-display font-extrabold tracking-tight text-foreground flex items-center gap-1.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary mt-0.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            ticko<span className="text-primary tracking-normal -ml-1 text-3xl leading-none">.</span>
          </h2>
          <div className="space-y-1 mt-6">
            <SidebarButton icon={<Home size={20} />} label="Dashboard" active />
            <SidebarButton icon={<Target size={20} />} label="Quests & Streaks" />
            <SidebarButton icon={<PieChart size={20} />} label="Analytics" />
            <SidebarButton icon={<CreditCard size={20} />} label="Transactions" />
          </div>
        </div>
      </div>
      <div className="px-3 py-2 mt-auto">
        <SidebarButton icon={<Settings size={20} />} label="Settings" />
      </div>
    </div>
  );
}

function SidebarButton({
  icon,
  label,
  active,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <button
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
