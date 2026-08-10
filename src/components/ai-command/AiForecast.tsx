import { Link } from 'react-router-dom'
import { ArrowRight, LineChart } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { PredictionViewItem } from '@/features/ai-command/aiCommandTypes'

interface AiForecastProps {
  predictions: PredictionViewItem[]
}

function formatTime(value?: string): string | undefined {
  if (!value) return undefined
  try {
    return new Intl.DateTimeFormat('en-GB', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export function AiForecast({ predictions }: AiForecastProps) {
  return (
    <Card>
      <SectionHeader
        title="AI Forecast / Prediction"
        subtitle="Active predictive signals"
        icon={LineChart}
        actionLink="/analytics"
        actionLabel="Full Analytics"
      />

      {predictions.length === 0 ? (
        <EmptyState
          title="No active predictions"
          description="Predictive failure and impact forecasts will appear here when models emit active signals."
          icon={LineChart}
        />
      ) : (
        <div className="space-y-3">
          {predictions.map(({ prediction, cityLabel, confidence, probability }) => (
            <article
              key={prediction.id}
              className="rounded-xl border border-svitlo-border bg-svitlo-background/45 p-3.5"
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {prediction.severity && <StatusBadge status={prediction.severity} />}
                {prediction.predictionStatus && (
                  <StatusBadge status={prediction.predictionStatus} />
                )}
                {prediction.predictionCategory && (
                  <span className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-semibold">
                    {prediction.predictionCategory}
                  </span>
                )}
                <span className="text-[10px] font-mono text-svitlo-text-muted ml-auto">
                  {prediction.id}
                </span>
              </div>

              <h3 className="text-sm font-bold text-svitlo-text-primary">
                {prediction.predictionType}
              </h3>
              <p className="text-[11px] text-svitlo-text-muted mt-1">
                {prediction.assetType} · {prediction.assetId}
                {cityLabel ? ` · ${cityLabel}` : ''}
              </p>

              <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-svitlo-text-muted">
                {confidence != null && (
                  <span>
                    Confidence:{' '}
                    <strong className="text-svitlo-primary">{confidence.toFixed(1)}%</strong>
                  </span>
                )}
                {probability != null && (
                  <span>
                    Probability:{' '}
                    <strong className="text-svitlo-warning">{probability.toFixed(1)}%</strong>
                  </span>
                )}
                {prediction.predictedPeakTime && (
                  <span>Peak: {formatTime(prediction.predictedPeakTime)}</span>
                )}
              </div>

              {prediction.decisionExplanation && (
                <p className="mt-2 text-xs text-svitlo-text-secondary leading-relaxed line-clamp-3">
                  {prediction.decisionExplanation}
                </p>
              )}

              {prediction.recommendedAction && (
                <p className="mt-2 text-xs font-medium text-svitlo-text-primary">
                  Recommended action: {prediction.recommendedAction}
                </p>
              )}
            </article>
          ))}

          <Link
            to="/analytics"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-svitlo-primary hover:underline"
          >
            Open detailed analytics & forecasts
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </Card>
  )
}
