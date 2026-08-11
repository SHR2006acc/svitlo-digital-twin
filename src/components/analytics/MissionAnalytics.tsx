import { Target } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { MissionAnalyticsItem } from '@/types/analytics'

interface MissionAnalyticsProps {
  data: MissionAnalyticsItem[]
}

export function MissionAnalytics({ data }: MissionAnalyticsProps) {
  if (!data || data.length === 0) {
    return (
      <Card>
        <SectionHeader title="Mission Analytics" subtitle="No data available" icon={Target} />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Mission Analytics"
        subtitle={`${data.length} mission categories`}
        icon={Target}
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
                  {item.missionCategory}
                </div>
                {item.description && (
                  <div className="text-[10px] text-svitlo-text-muted mt-0.5">
                    {item.description}
                  </div>
                )}
              </div>
              {item.trend && <TrendIndicator trend={item.trend as 'Improving' | 'Stable' | 'Declining'} />}
            </div>

            {/* Mission Counts */}
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Total:</span> {item.totalMissions}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Active:</span> {item.activeMissions}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Completed:</span> {item.completedMissions}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Failed:</span> {item.failedMissions}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              {item.successRate !== undefined && (
                <div className="text-svitlo-text-secondary">
                  <span className="text-svitlo-text-muted">Success Rate:</span> {item.successRate.toFixed(1)}%
                </div>
              )}
              {item.averageResponseTimeMinutes !== undefined && (
                <div className="text-svitlo-text-secondary">
                  <span className="text-svitlo-text-muted">Avg Response:</span> {item.averageResponseTimeMinutes.toFixed(1)}m
                </div>
              )}
              {item.averageDurationMinutes !== undefined && (
                <div className="text-svitlo-text-secondary">
                  <span className="text-svitlo-text-muted">Avg Duration:</span> {item.averageDurationMinutes.toFixed(1)}m
                </div>
              )}
              {item.averageConfidence !== undefined && (
                <div className="text-svitlo-text-secondary">
                  <span className="text-svitlo-text-muted">Confidence:</span> {item.averageConfidence.toFixed(1)}%
                </div>
              )}
            </div>

            {/* Impact Metrics */}
            {(item.populationProtected !== undefined || item.energyRestoredMWh !== undefined) && (
              <div className="flex gap-3 text-[10px] text-svitlo-text-muted">
                {item.populationProtected !== undefined && (
                  <span>Protected: {item.populationProtected.toLocaleString()}</span>
                )}
                {item.energyRestoredMWh !== undefined && (
                  <span>Energy: {item.energyRestoredMWh.toFixed(1)} MWh</span>
                )}
              </div>
            )}

            {/* Changes */}
            {item.change24Hours !== undefined && (
              <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/50 text-[10px] text-svitlo-text-muted">
                <span>24h: {item.change24Hours > 0 ? '+' : ''}{item.change24Hours.toFixed(1)}%</span>
                {item.change7Days !== undefined && (
                  <span>7d: {item.change7Days > 0 ? '+' : ''}{item.change7Days.toFixed(1)}%</span>
                )}
                {item.change30Days !== undefined && (
                  <span>30d: {item.change30Days > 0 ? '+' : ''}{item.change30Days.toFixed(1)}%</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
