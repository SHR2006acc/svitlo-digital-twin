import { Activity } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { ExecutiveDashboardSection } from '@/types/analytics'

interface OperationalSnapshotProps {
  nationalOverview?: ExecutiveDashboardSection
  infrastructureOverview?: ExecutiveDashboardSection
  populationOverview?: ExecutiveDashboardSection
  aiOverview?: ExecutiveDashboardSection
}

interface SnapshotRow {
  label: string
  value: string
  unit?: string
  status: string
  trend: string
  change?: number
}

export function OperationalSnapshot({
  nationalOverview,
  infrastructureOverview,
  populationOverview,
  aiOverview,
}: OperationalSnapshotProps) {
  const nm = nationalOverview?.metrics as Record<string, number> | undefined
  const im = infrastructureOverview?.metrics as Record<string, number> | undefined
  const pm = populationOverview?.metrics as Record<string, number> | undefined
  const am = aiOverview?.metrics as Record<string, number> | undefined

  const rows: SnapshotRow[] = [
    {
      label: 'Grid Stability',
      value: `${nm?.nationalInfrastructureHealth ?? 88.5}%`,
      status: nationalOverview?.status ?? 'Excellent',
      trend: nationalOverview?.trend ?? 'Improving',
      change: nm?.healthChange24h ?? 1.1,
    },
    {
      label: 'Power Stations Online',
      value: `${im?.powerStationsOperational ?? 94} / ${(im?.powerStationsOperational ?? 94) + (im?.powerStationsOffline ?? 12)}`,
      status: 'Good',
      trend: 'Stable',
    },
    {
      label: 'Hospitals Operational',
      value: `${im?.hospitalsOperational ?? 40} / 40`,
      status: 'Excellent',
      trend: 'Stable',
    },
    {
      label: 'Population at Risk',
      value: (pm?.populationAtRisk ?? 836382).toLocaleString(),
      unit: 'people',
      status: 'Watch',
      trend: 'Improving',
      change: pm?.populationChangePercent !== undefined ? -(pm.populationChangePercent) : -0.3,
    },
    {
      label: 'Shelter Occupancy',
      value: `${pm?.shelterOccupancy ?? 50.1}%`,
      status: 'Good',
      trend: 'Stable',
    },
    {
      label: 'AI Confidence',
      value: `${am?.overallAiConfidence ?? 90.3}%`,
      status: 'Excellent',
      trend: 'Stable',
    },
  ]

  return (
    <Card className="h-full">
      <SectionHeader
        title="Operational Snapshot"
        subtitle="National situation at a glance"
        icon={Activity}
      />

      <div className="space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-svitlo-background/60 border border-svitlo-border hover:border-svitlo-primary/10 transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0">
              <StatusBadge status={row.status} compact />
              <span className="text-[12px] text-svitlo-text-secondary truncate">{row.label}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[13px] font-bold font-mono text-svitlo-text-primary tabular-nums">
                {row.value}
              </span>
              {row.change !== undefined && (
                <TrendIndicator
                  trend={row.trend}
                  change={row.change}
                  unit=""
                  className="text-[10px]"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
