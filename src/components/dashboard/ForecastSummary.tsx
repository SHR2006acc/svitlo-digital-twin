import { ArrowUpRight, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { ForecastAnalyticsItem } from '@/types/analytics'

interface ForecastSummaryProps {
  forecasts: ForecastAnalyticsItem[]
}

export function ForecastSummary({ forecasts }: ForecastSummaryProps) {
  return (
    <Card className="h-full">
      <SectionHeader
        title="Forecast Summary"
        subtitle="AI predictive horizon analysis"
        icon={TrendingUp}
        actionLink="/analytics"
        actionLabel="Analytics"
      />

      {forecasts.length === 0 ? (
        <EmptyState
          title="No forecast data"
          description="Predictive analytics will appear here as the AI engine generates forecasts."
          icon={TrendingUp}
        />
      ) : (
        <div className="space-y-3">
          {forecasts.map((forecast) => {
            const confidence = Math.round(forecast.confidence)
            const expectedChange = forecast.expectedChange ?? forecast.forecastValue - forecast.currentValue
            const changeDir = expectedChange >= 0 ? 'Improving' : 'Declining'

            return (
              <div
                key={forecast.id}
                className="p-3.5 rounded-xl bg-svitlo-background/60 border border-svitlo-border hover:border-svitlo-primary/20 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-svitlo-text-primary truncate">
                    {forecast.forecastMetric}
                  </span>
                  <span className="shrink-0 text-[10px] font-semibold text-svitlo-text-muted bg-svitlo-card border border-svitlo-border px-2 py-0.5 rounded-full">
                    {forecast.forecastPeriod}
                  </span>
                </div>

                {/* Value row */}
                <div className="flex items-end justify-between gap-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-extrabold font-mono text-svitlo-text-primary">
                      {typeof forecast.forecastValue === 'number'
                        ? Number.isInteger(forecast.forecastValue)
                          ? forecast.forecastValue.toLocaleString()
                          : forecast.forecastValue.toFixed(1)
                        : forecast.forecastValue}
                    </span>
                    <span className="text-xs text-svitlo-text-muted">forecast</span>
                  </div>
                  <TrendIndicator
                    trend={forecast.trend ?? changeDir}
                    change={typeof expectedChange === 'number' ? parseFloat(expectedChange.toFixed(1)) : undefined}
                    unit=""
                  />
                </div>

                {/* Confidence bar */}
                <div className="mt-2.5">
                  <div className="flex items-center justify-between text-[10px] text-svitlo-text-muted mb-1">
                    <span>AI Confidence</span>
                    <span className="font-semibold text-svitlo-primary">{confidence}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-svitlo-card border border-svitlo-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-svitlo-primary transition-all duration-700"
                      style={{ width: `${confidence}%` }}
                    />
                  </div>
                </div>

                {forecast.forecastReason && (
                  <p className="text-[11px] text-svitlo-text-muted mt-2 leading-relaxed">
                    {forecast.forecastReason}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-svitlo-border/60">
        <Link
          to="/analytics"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-svitlo-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary rounded"
        >
          <span>Full predictive analytics</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  )
}
