import { MapPin } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { CityAnalytics } from '@/types/analytics'

interface CityAnalyticsProps {
  data: CityAnalytics[]
}

export function CityAnalytics({ data }: CityAnalyticsProps) {
  if (!data || data.length === 0) {
    return (
      <Card>
        <SectionHeader title="City Analytics" subtitle="No data available" icon={MapPin} />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="City Analytics"
        subtitle={`${data.length} cities`}
        icon={MapPin}
      />

      <div className="space-y-3 max-h-[500px] overflow-y-auto">
        {data.map((item) => (
          <div 
            key={item.id || item.cityId} 
            className="p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-3"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="text-sm font-bold text-svitlo-text-primary">
                  {item.cityName}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-svitlo-text-muted mt-0.5">
                  {item.region && <span>{item.region}</span>}
                  {item.population && <span>• {item.population.toLocaleString()}</span>}
                </div>
              </div>
              {item.trend && <TrendIndicator trend={item.trend as 'Improving' | 'Stable' | 'Declining'} />}
            </div>

            {/* Health & Risk Metrics */}
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              {item.overallHealth !== undefined && (
                <div className="text-svitlo-text-secondary">
                  <span className="text-svitlo-text-muted">Health:</span> {item.overallHealth.toFixed(1)}
                </div>
              )}
              {item.overallRisk !== undefined && (
                <div className="text-svitlo-text-secondary">
                  <span className="text-svitlo-text-muted">Risk:</span> {item.overallRisk.toFixed(1)}
                </div>
              )}
              {item.overallReadiness !== undefined && (
                <div className="text-svitlo-text-secondary">
                  <span className="text-svitlo-text-muted">Readiness:</span> {item.overallReadiness.toFixed(1)}
                </div>
              )}
              {item.overallConfidence !== undefined && (
                <div className="text-svitlo-text-secondary">
                  <span className="text-svitlo-text-muted">Confidence:</span> {item.overallConfidence.toFixed(1)}%
                </div>
              )}
            </div>

            {/* Additional Metrics */}
            {item.gridStabilityIndex !== undefined && (
              <div className="text-[10px] text-svitlo-text-secondary">
                Grid Stability: {item.gridStabilityIndex.toFixed(1)}
              </div>
            )}

            {item.activeIncidentsCount !== undefined && (
              <div className="text-[10px] text-svitlo-text-secondary">
                Active Incidents: {item.activeIncidentsCount}
              </div>
            )}

            {/* Status */}
            {item.status && (
              <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/50">
                <span className={`text-[10px] font-bold ${
                  item.status === 'Stable' || item.status === 'Good'
                    ? 'text-svitlo-success'
                    : item.status === 'Critical' || item.status === 'Warning'
                    ? 'text-svitlo-critical'
                    : 'text-svitlo-warning'
                }`}>
                  {item.status}
                </span>
                {item.lastUpdated && (
                  <span className="text-[10px] text-svitlo-text-muted">
                    Updated: {new Date(item.lastUpdated).toLocaleTimeString()}
                  </span>
                )}
              </div>
            )}

            {/* Changes */}
            {item.change24Hours !== undefined && item.change24Hours !== null && (
              <div className="flex items-center justify-between text-[10px] text-svitlo-text-muted">
                <span>24h: {(item.change24Hours as number) > 0 ? '+' : ''}{(item.change24Hours as number).toFixed(1)}%</span>
                {item.change7Days !== undefined && item.change7Days !== null && (
                  <span>7d: {(item.change7Days as number) > 0 ? '+' : ''}{(item.change7Days as number).toFixed(1)}%</span>
                )}
                {item.change30Days !== undefined && item.change30Days !== null && (
                  <span>30d: {(item.change30Days as number) > 0 ? '+' : ''}{(item.change30Days as number).toFixed(1)}%</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
