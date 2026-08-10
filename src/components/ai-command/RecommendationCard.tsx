import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  MapPin,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { RecommendationViewItem } from '@/features/ai-command/aiCommandTypes'

interface RecommendationCardProps {
  item: RecommendationViewItem
  selected?: boolean
  onSelect?: () => void
}

function priorityRoute(priority?: string): string {
  const p = (priority ?? '').toLowerCase()
  if (p === 'critical' || p === 'high') return '/alerts'
  if (p === 'medium') return '/missions'
  return '/infrastructure'
}

export function RecommendationCard({ item, selected = false, onSelect }: RecommendationCardProps) {
  const { recommendation, cityLabel, title, impactSummary } = item
  const confidence =
    recommendation.overallConfidence != null
      ? `${recommendation.overallConfidence.toFixed(1)}%`
      : undefined

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left rounded-xl border p-3.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
        selected
          ? 'border-svitlo-primary/50 bg-svitlo-primary/10 shadow-glow'
          : 'border-svitlo-border bg-svitlo-background/45 hover:border-svitlo-primary/30 hover:bg-svitlo-primary/5'
      }`}
      aria-pressed={selected}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {recommendation.priority && <StatusBadge status={recommendation.priority} />}
            {recommendation.status && <StatusBadge status={recommendation.status} />}
            <span className="text-[10px] font-mono text-svitlo-text-muted">{recommendation.id}</span>
          </div>
          <h3 className="text-sm font-bold text-svitlo-text-primary leading-snug">{title}</h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-svitlo-text-muted">
            {cityLabel && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" aria-hidden="true" />
                {cityLabel}
              </span>
            )}
            {confidence && (
              <span className="inline-flex items-center gap-1 text-svitlo-primary font-semibold">
                <BrainCircuit className="w-3 h-3" aria-hidden="true" />
                {confidence}
              </span>
            )}
          </div>
        </div>
      </div>

      {selected && (
        <div className="mt-3 space-y-3 border-t border-svitlo-border/60 pt-3">
          {recommendation.decisionExplanation && (
            <p className="text-xs text-svitlo-text-secondary leading-relaxed">
              {recommendation.decisionExplanation}
            </p>
          )}

          {impactSummary && (
            <div className="flex items-start gap-2 text-xs text-svitlo-success bg-svitlo-success/10 border border-svitlo-success/20 p-2.5 rounded-xl">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Expected impact: {impactSummary}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2 text-[11px] text-svitlo-text-muted">
            {recommendation.estimatedRecoveryTimeMinutes != null && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-svitlo-border bg-svitlo-card/60">
                <Clock3 className="w-3 h-3" aria-hidden="true" />
                {recommendation.estimatedRecoveryTimeMinutes} min
              </span>
            )}
            {recommendation.assetId && (
              <span className="px-2 py-1 rounded-lg border border-svitlo-border bg-svitlo-card/60 font-mono">
                {recommendation.assetId}
              </span>
            )}
          </div>

          <Link
            to={priorityRoute(recommendation.priority)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-svitlo-primary hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            Open related module
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </button>
  )
}

export function RecommendationDetailCard({ item }: { item: RecommendationViewItem }) {
  const { recommendation, cityLabel, title, impactSummary } = item

  return (
    <Card hoverGlow={false} className="h-full">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {recommendation.priority && <StatusBadge status={recommendation.priority} />}
          {recommendation.status && <StatusBadge status={recommendation.status} />}
          {recommendation.severity && (
            <span className="text-[11px] uppercase tracking-wider text-svitlo-text-muted">
              Severity: {recommendation.severity}
            </span>
          )}
        </div>

        <div>
          <h3 className="text-base font-bold text-svitlo-text-primary leading-snug">{title}</h3>
          <p className="text-[11px] text-svitlo-text-muted mt-1 font-mono">{recommendation.id}</p>
        </div>

        {recommendation.overallConfidence != null && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-svitlo-primary/10 border border-svitlo-primary/35 text-svitlo-primary">
            {recommendation.overallConfidence.toFixed(1)}% overall confidence
          </div>
        )}

        {recommendation.decisionExplanation && (
          <div>
            <h4 className="text-[10px] uppercase tracking-wider font-semibold text-svitlo-text-muted mb-1.5">
              Decision Explanation
            </h4>
            <p className="text-xs text-svitlo-text-secondary leading-relaxed">
              {recommendation.decisionExplanation}
            </p>
          </div>
        )}

        {impactSummary && (
          <div className="flex items-start gap-2 text-xs text-svitlo-success bg-svitlo-success/10 border border-svitlo-success/20 p-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{impactSummary}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          {cityLabel && <Meta label="City" value={cityLabel} />}
          <Meta label="Asset" value={recommendation.assetId} />
          {recommendation.incidentId && <Meta label="Incident" value={recommendation.incidentId} />}
          {recommendation.alertId && <Meta label="Alert" value={recommendation.alertId} />}
        </div>

        <div className="pt-1 flex flex-wrap gap-2">
          <Link
            to="/missions"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-button bg-svitlo-primary text-svitlo-background text-xs font-bold hover:bg-svitlo-primary/90"
          >
            Review Missions
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/digital-twin"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-button border border-svitlo-border text-xs font-semibold text-svitlo-text-secondary hover:border-svitlo-primary/40 hover:text-svitlo-primary"
          >
            Open Digital Twin
          </Link>
        </div>
      </div>
    </Card>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-svitlo-border bg-svitlo-background/40 px-2.5 py-2">
      <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted">{label}</div>
      <div className="font-semibold text-svitlo-text-primary mt-0.5 truncate">{value}</div>
    </div>
  )
}
