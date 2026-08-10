import {
  AlertTriangle,
  Crosshair,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { SituationAssessmentView } from '@/features/ai-command/aiCommandTypes'

interface SituationAssessmentProps {
  situation?: SituationAssessmentView
}

function severityTone(severity?: string, priority?: string): string {
  const key = (priority ?? severity ?? '').toLowerCase()
  if (key === 'critical') return 'border-svitlo-critical/40 bg-svitlo-critical/10'
  if (key === 'high') return 'border-svitlo-warning/35 bg-svitlo-warning/10'
  if (key === 'medium' || key === 'moderate') return 'border-svitlo-info/30 bg-svitlo-info/10'
  return 'border-svitlo-success/25 bg-svitlo-success/10'
}

export function SituationAssessment({ situation }: SituationAssessmentProps) {
  if (!situation) {
    return (
      <Card>
        <SectionHeader
          title="Executive AI Situation"
          subtitle="Primary situational assessment"
          icon={Sparkles}
        />
        <EmptyState
          title="No executive insight available"
          description="Executive AI insights will appear here when the decision engine produces situational assessments."
          icon={ShieldAlert}
        />
      </Card>
    )
  }

  const { insight, cityLabel, confidence } = situation
  const badge = insight.priority ?? insight.severity ?? 'Info'

  return (
    <Card
      className={`border ${severityTone(insight.severity, insight.priority)}`}
      hoverGlow={false}
    >
      <SectionHeader
        title="Executive AI Situation"
        subtitle="Highest-priority situational assessment"
        icon={Sparkles}
        extraRight={
          confidence != null ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-svitlo-primary/10 border border-svitlo-primary/40 text-svitlo-primary">
              {confidence.toFixed(1)}% Confidence
            </span>
          ) : undefined
        }
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={badge} />
          {insight.category && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-svitlo-background/60 border border-svitlo-border text-svitlo-text-secondary">
              {insight.category}
            </span>
          )}
          {insight.insightLevel && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-svitlo-background/60 border border-svitlo-border text-svitlo-text-muted">
              {insight.insightLevel}
            </span>
          )}
          {insight.trend && <TrendIndicator trend={insight.trend} />}
          {cityLabel && (
            <span className="text-xs text-svitlo-text-muted">Focus: {cityLabel}</span>
          )}
          <span className="text-[11px] text-svitlo-text-muted font-mono">{insight.id}</span>
        </div>

        <div>
          <h3 className="text-base sm:text-lg font-bold text-svitlo-text-primary leading-snug flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-svitlo-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span>{insight.title}</span>
          </h3>
          <p className="mt-2 text-sm text-svitlo-text-secondary leading-relaxed">
            {insight.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {insight.strategicImpact && (
            <InfoBlock
              icon={Target}
              label="Strategic Impact"
              value={insight.strategicImpact}
            />
          )}
          {insight.recommendedExecutiveAction && (
            <InfoBlock
              icon={Crosshair}
              label="Recommended Action"
              value={insight.recommendedExecutiveAction}
              accent
            />
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {insight.affectedPopulation != null && (
            <Stat label="Affected Population" value={insight.affectedPopulation.toLocaleString()} />
          )}
          {insight.estimatedPopulationProtected != null && (
            <Stat
              label="Population Protected"
              value={insight.estimatedPopulationProtected.toLocaleString()}
            />
          )}
          {insight.expectedRecoveryTimeMinutes != null && (
            <Stat label="Recovery Window" value={`${insight.expectedRecoveryTimeMinutes} min`} />
          )}
          {insight.estimatedEnergyRecoveredMWh != null && (
            <Stat label="Energy Recovered" value={`${insight.estimatedEnergyRecoveredMWh} MWh`} />
          )}
        </div>
      </div>
    </Card>
  )
}

function InfoBlock({
  icon: Icon,
  label,
  value,
  accent = false,
}: {
  icon: typeof Target
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div
      className={`rounded-xl border p-3.5 ${
        accent
          ? 'border-svitlo-primary/30 bg-svitlo-primary/5'
          : 'border-svitlo-border bg-svitlo-background/50'
      }`}
    >
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-svitlo-text-muted mb-1.5">
        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
        {label}
      </div>
      <p className="text-xs text-svitlo-text-primary leading-relaxed">{value}</p>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-svitlo-border bg-svitlo-background/40 px-3 py-2.5">
      <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-semibold">
        {label}
      </div>
      <div className="text-sm font-bold text-svitlo-text-primary mt-0.5">{value}</div>
    </div>
  )
}
