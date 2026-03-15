interface LogoProps {
  className?: string
}

export function TickoLogo({ className }: LogoProps) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <svg 
        width="32" 
        height="32" 
        viewBox="0 0 32 32" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Wallet/Plånbok */}
        <rect x="6" y="10" width="20" height="16" rx="2" fill="#10b981" stroke="#059669" strokeWidth="1"/>
        <rect x="6" y="10" width="20" height="4" rx="2" fill="#059669"/>
        
        {/* Coin coming out (income) */}
        <circle cx="24" cy="8" r="3" fill="#facc15" stroke="#eab308" strokeWidth="1"/>
        <path d="M24 6L24 10M22 8L26 8" stroke="#eab308" strokeWidth="1" strokeLinecap="round"/>
        
        {/* Coin going in (expense) */}
        <circle cx="8" cy="24" r="3" fill="#facc15" stroke="#eab308" strokeWidth="1"/>
        <path d="M8 22L8 26M6 24L10 24" stroke="#eab308" strokeWidth="1" strokeLinecap="round"/>
      </svg>
      <span className="text-2xl font-bold text-foreground">ticko</span>
    </div>
  )
}
