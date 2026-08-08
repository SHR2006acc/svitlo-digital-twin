import { Shield, User } from 'lucide-react'

export function UserMenu() {
  return (
    <div className="flex items-center gap-3 pl-2">
      <div className="relative">
        <div className="w-9 h-9 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/40 flex items-center justify-center text-svitlo-primary font-bold shadow-glow">
          <User className="w-4 h-4" aria-hidden="true" />
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-svitlo-success rounded-full border-2 border-svitlo-background" />
      </div>
      <div className="hidden md:block text-left">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-svitlo-text-primary">
          <span>Coordinator</span>
          <Shield className="w-3 h-3 text-svitlo-primary" aria-hidden="true" />
        </div>
        <div className="text-[11px] text-svitlo-text-muted font-mono">
          EOC-COMMAND-01
        </div>
      </div>
    </div>
  )
}
