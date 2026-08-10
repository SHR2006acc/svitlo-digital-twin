import { Link } from 'react-router-dom'
import { ArrowRight, ShieldAlert } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TrendIndicator } from '@/components/ui/TrendIndicator'
import type { RiskAssessmentViewItem } from '@/features/ai-command/aiCommandTypes'

interface RiskAssessmentProps {
  risks: RiskAssessmentViewItem[]
}

function riskTone(label: string): string {
  const key = label.toLowerCase()
  if (key === 'critical') return 'border-svitlo-critical/35 bg-svitlo-critical/10'
  if (key === 'high') return 'border-svitlo-warning/30 bg-svitlo-warning/10'
  if (key === 'moderate' || key === 'medium') return 'border-svitlo-info/25 bg-svitlo-info/10'
  return 'border-svitlo-border bg-svitlo-background/40'
}

export function RiskAssessmentPanel({ risks }: RiskAssessmentProps) {
  return (
    <Card>
      <SectionHeader
        title="Risk Assessment"
        subtitle="Highest-risk assets and domains"
        icon={ShieldAlert}
        actionLink="/infrastructure"
        actionLabel="Infrastructure"
      />

      {risks.length === 0 ? (
        <EmptyState
          title="No risk assessments"
          description="Asset risk profiles will appear here when the risk engine completes evaluations."
          icon={ShieldAlert}
        />
      ) : (
        <div className="space-y-3">
          {risks.map(({ risk, cityLabel, riskLabel, mitigationPrimary }) => (
            <article
              key={risk.id}
              className={`rounded-xl border p-3.5 ${riskTone(riskLabel)}`}
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <StatusBadge status={riskLabel} />
                {risk.recommendedPriority && (
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-svitlo-text-muted">
                    Priority: {risk.recommendedPriority}
                  </span>
                )}
                {risk.riskTrend && <TrendIndicator trend={risk.riskTrend} />}
                <span className="text-[10px] font-mono text-svitlo-text-muted ml-auto">
                  {risk.id}
                </span>
              </div>

              <h3 className="text-sm font-bold text-svitlo-text-primary">
                {risk.assetType} · {risk.assetId}
                {cityLabel ? ` · ${cityLabel}` : ''}
              </h3>

              <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-svitlo-text-muted">
                {risk.riskScore != null && (
                  <span>
                    Risk score:{' '}
                    <strong className="text-svitlo-text-primary">{risk.riskScore}</strong>
                  </span>
                )}
                {risk.overallConfidence != null && (
                  <span>
                    Confidence:{' '}
                    <strong className="text-svitlo-primary">
                      {risk.overallConfidence.toFixed(1)}%
                    </strong>
                  </span>
                )}
              </div>

              {risk.riskExplanation && (
                <p className="mt-2 text-xs text-svitlo-text-secondary leading-relaxed">
                  {risk.riskExplanation}
                </p>
              )}

              {mitigationPrimary && (
                <p className="mt-2 text-xs text-svitlo-text-primary bg-svitlo-background/50 border border-svitlo-border rounded-lg px-2.5 py-2">
                  <span className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-semibold block mb-1">
                    Primary Mitigation
                  </span>
                  {mitigationPrimary}
                </p>
              )}
            </article>
          ))}

          <Link
            to="/digital-twin"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-svitlo-primary hover:underline"
          >
            Inspect assets on Digital Twin
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </Card>
  )
}
