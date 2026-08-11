import { Activity } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { DashboardKpi } from '@/types/analytics'

interface AnalyticsKPIsProps {
  kpis: DashboardKpi[]
}

export function AnalyticsKPIs({ kpis }: AnalyticsKPIsProps) {
  const primaryKpis = kpis.slice(0, 4)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      {primaryKpis.map((kpi) => (
        <Card key={kpi.id} className="p-4 space-y-3" hoverGlow={false}>
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-lg bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
              <Activity className="w-5 h-5" />
            </div>
            <TrendIndicator trend={kpi.trend} />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
              {kpi.title}
            </div>
            <div className="text-2xl font-black text-svitlo-text-primary">
              {kpi.value.toFixed(1)}{kpi.unit}
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-svitlo-text-muted">
              24h: {kpi.change24Hours > 0 ? '+' : ''}{kpi.change24Hours.toFixed(1)}%
            </span>
            <span className={`font-bold ${
              kpi.status === 'Excellent' || kpi.status === 'Good' 
                ? 'text-svitlo-success' 
                : kpi.status === 'Warning' || kpi.status === 'Critical'
                ? 'text-svitlo-critical'
                : 'text-svitlo-warning'
            }`}>
              {kpi.status}
            </span>
          </div>
        </Card>
      ))}
    </div>
  )
}
