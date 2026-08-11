import { Building2 } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { InfrastructureAnalyticsItem } from '@/types/analytics'

interface InfrastructureAnalyticsProps {
  data: InfrastructureAnalyticsItem[]
}

export function InfrastructureAnalytics({ data }: InfrastructureAnalyticsProps) {
  if (!data || data.length === 0) {
    return (
      <Card>
        <SectionHeader title="Infrastructure Analytics" subtitle="No data available" icon={Building2} />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Infrastructure Analytics"
        subtitle={`${data.length} asset categories`}
        icon={Building2}
      />

      <div className="space-y-3 max-h-[500px] overflow-y-auto">
        {data.map((item) => (
          <div 
            key={item.id} 
            className="p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-3"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="text-sm font-bold text-svitlo-text-primary">
                  {item.assetType}
                </div>
                <div className="text-[10px] text-svitlo-text-muted">
                  {item.totalAssets} total assets
                </div>
              </div>
              <TrendIndicator trend={item.trend as 'Improving' | 'Stable' | 'Declining'} />
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Operational:</span> {item.operationalAssets}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Offline:</span> {item.offlineAssets}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Critical:</span> {item.criticalAssets}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Availability:</span> {item.availability.toFixed(1)}%
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Avg Health:</span> {item.averageHealth.toFixed(1)}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Avg Risk:</span> {item.averageRisk.toFixed(1)}
              </div>
            </div>

            {/* Utilization */}
            {item.utilization !== undefined && (
              <div className="text-[10px] text-svitlo-text-secondary">
                Utilization: {item.utilization.toFixed(1)}%
              </div>
            )}

            {/* Changes */}
            <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/50 text-[10px] text-svitlo-text-muted">
              <span>24h: {item.change24Hours > 0 ? '+' : ''}{item.change24Hours.toFixed(1)}%</span>
              <span>7d: {item.change7Days > 0 ? '+' : ''}{item.change7Days.toFixed(1)}%</span>
              <span>30d: {item.change30Days > 0 ? '+' : ''}{item.change30Days.toFixed(1)}%</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
