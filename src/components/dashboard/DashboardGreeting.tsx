import { Activity, ShieldAlert, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'

interface DashboardGreetingProps {
  nationalReadiness?: number
  nationalRiskLevel?: number
  gridStability?: number
  status?: string
}

export function DashboardGreeting({
  nationalReadiness = 76.7,
  nationalRiskLevel = 37.5,
  gridStability = 86.4,
  status = 'Watch',
}: DashboardGreetingProps) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Card className="mb-6 bg-gradient-to-r from-svitlo-secondary-bg/90 via-svitlo-card/80 to-svitlo-secondary-bg/90 border-svitlo-primary/20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-svitlo-primary uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              National Operations Command
            </span>
            <span className="text-svitlo-border" aria-hidden="true">•</span>
            <span className="text-xs text-svitlo-text-muted">{currentDate}</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-svitlo-text-primary tracking-tight">
            Emergency Command Center
          </h1>
          <p className="text-xs text-svitlo-text-secondary mt-0.5">
            Real-time national infrastructure readiness & predictive AI situational awareness
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-svitlo-background/60 border border-svitlo-border">
            <Sparkles className="w-4 h-4 text-svitlo-success" aria-hidden="true" />
            <div>
              <div className="text-[10px] text-svitlo-text-muted font-medium uppercase">Readiness</div>
              <div className="text-xs font-bold text-svitlo-success">{nationalReadiness}%</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-svitlo-background/60 border border-svitlo-border">
            <ShieldAlert className="w-4 h-4 text-svitlo-warning" aria-hidden="true" />
            <div>
              <div className="text-[10px] text-svitlo-text-muted font-medium uppercase">National Risk</div>
              <div className="text-xs font-bold text-svitlo-warning">{nationalRiskLevel}% Index</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-svitlo-background/60 border border-svitlo-border">
            <Activity className="w-4 h-4 text-svitlo-primary" aria-hidden="true" />
            <div>
              <div className="text-[10px] text-svitlo-text-muted font-medium uppercase">Grid Stability</div>
              <div className="text-xs font-bold text-svitlo-primary">{gridStability}%</div>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div className="text-[10px] text-svitlo-text-muted font-medium uppercase mb-1">Status</div>
            <StatusBadge status={status} />
          </div>
        </div>
      </div>
    </Card>
  )
}
