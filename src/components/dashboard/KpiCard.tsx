import { Activity, AlertTriangle, Building2, Cpu, Home, Users, Zap } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { ExecutiveKpiItem } from '@/features/dashboard/dashboardTypes'

interface KpiCardProps {
  kpi: ExecutiveKpiItem
}

export function KpiCard({ kpi }: KpiCardProps) {
  const getIcon = (category: string) => {
    switch (category) {
      case 'hospitals':
        return Building2
      case 'incidents':
        return AlertTriangle
      case 'generators':
        return Zap
      case 'population':
        return Users
      case 'shelters':
        return Home
      case 'grid':
        return Cpu
      default:
        return Activity
    }
  }

  const IconComponent = getIcon(kpi.category)

  return (
    <Card className="flex flex-col justify-between h-full group hover:border-svitlo-primary/40">
      {/* Top row: Icon, Category & Status */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/30 flex items-center justify-center text-svitlo-primary transition-transform group-hover:scale-105">
            <IconComponent className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-svitlo-text-primary group-hover:text-svitlo-primary transition-colors">
              {kpi.title}
            </h3>
            {kpi.subtitle && <p className="text-[11px] text-svitlo-text-muted">{kpi.subtitle}</p>}
          </div>
        </div>
        <StatusBadge status={kpi.status} />
      </div>

      {/* Center: Primary Metric Value */}
      <div className="my-2">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl md:text-3xl font-extrabold text-svitlo-text-primary tracking-tight font-mono">
            {kpi.value}
          </span>
          {kpi.unit && kpi.unit !== 'count' && (
            <span className="text-xs font-semibold text-svitlo-text-muted">{kpi.unit}</span>
          )}
        </div>
      </div>

      {/* Bottom row: Trend & Confidence */}
      <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/60 text-xs">
        <TrendIndicator trend={kpi.trend} change={kpi.change24Hours} />
        {kpi.confidence && (
          <span className="text-[11px] text-svitlo-text-muted">
            {kpi.confidence}% AI confidence
          </span>
        )}
      </div>
    </Card>
  )
}
