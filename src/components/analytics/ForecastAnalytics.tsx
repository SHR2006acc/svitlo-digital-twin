import { TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { ForecastAnalyticsItem } from '@/types/analytics'

interface ForecastAnalyticsProps {
  data: ForecastAnalyticsItem[]
}

export function ForecastAnalytics({ data }: ForecastAnalyticsProps) {
  if (!data || data.length === 0) {
    return (
      <Card>
        <SectionHeader title="Forecast Analytics" subtitle="No data available" icon={TrendingUp} />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Forecast Analytics"
        subtitle={`${data.length} forecasts`}
        icon={TrendingUp}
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
                  {item.forecastMetric}
                </div>
                <div className="text-[10px] text-svitlo-text-muted mt-0.5">
                  {item.forecastPeriod}
                </div>
              </div>
              {item.trend && <TrendIndicator trend={item.trend as 'Improving' | 'Stable' | 'Declining'} />}
            </div>

            {/* Current vs Forecast */}
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Current:</span> {item.currentValue.toFixed(1)}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Forecast:</span> {item.forecastValue.toFixed(1)}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Min:</span> {item.expectedMinimum.toFixed(1)}
              </div>
              <div className="text-svitlo-text-secondary">
                <span className="text-svitlo-text-muted">Max:</span> {item.expectedMaximum.toFixed(1)}
              </div>
            </div>

            {/* Expected Change */}
            {item.expectedChange !== undefined && (
              <div className="text-[10px] text-svitlo-text-secondary">
                Expected Change: {item.expectedChange > 0 ? '+' : ''}{item.expectedChange.toFixed(1)}
              </div>
            )}

            {/* Confidence */}
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-svitlo-text-muted">Confidence:</span>
              <span className={`font-bold ${
                item.confidence >= 80 ? 'text-svitlo-success' : 
                item.confidence >= 60 ? 'text-svitlo-warning' : 'text-svitlo-critical'
              }`}>
                {item.confidence.toFixed(1)}%
              </span>
            </div>

            {/* Forecast Reason */}
            {item.forecastReason && (
              <div className="text-[10px] text-svitlo-text-secondary pt-2 border-t border-svitlo-border/50">
                {item.forecastReason}
              </div>
            )}

            {/* Supporting Data */}
            {(item.supportingPredictions && item.supportingPredictions.length > 0) || (item.supportingRiskAssessments && item.supportingRiskAssessments.length > 0) ? (
              <div className="flex gap-3 text-[10px] text-svitlo-text-muted">
                {item.supportingPredictions && item.supportingPredictions.length > 0 && (
                  <span>{item.supportingPredictions.length} predictions</span>
                )}
                {item.supportingRiskAssessments && item.supportingRiskAssessments.length > 0 && (
                  <span>{item.supportingRiskAssessments.length} risk assessments</span>
                )}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  )
}
