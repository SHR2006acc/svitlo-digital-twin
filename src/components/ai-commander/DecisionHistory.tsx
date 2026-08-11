import { History, CheckCircle, XCircle, Clock } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import type { EnrichedDecisionHistoryItem } from '@/features/ai-commander/aiCommanderTypes'

interface DecisionHistoryProps {
  history: EnrichedDecisionHistoryItem[]
}

export function DecisionHistory({ history }: DecisionHistoryProps) {
  if (!history || history.length === 0) {
    return (
      <Card>
        <EmptyState 
          title="No Decision History" 
          description="No historical decisions have been recorded yet."
          icon={History}
        />
      </Card>
    )
  }

  const getDecisionIcon = (decision: string) => {
    const lower = decision.toLowerCase()
    if (lower.includes('approved')) return CheckCircle
    if (lower.includes('rejected')) return XCircle
    return Clock
  }

  const getDecisionColor = (decision: string) => {
    const lower = decision.toLowerCase()
    if (lower.includes('approved')) return 'text-svitlo-success'
    if (lower.includes('rejected')) return 'text-svitlo-critical'
    return 'text-svitlo-warning'
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Decision History"
        subtitle="Audit trail of human decisions"
        icon={History}
      />

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {history.map((item) => {
          const DecisionIcon = getDecisionIcon(item.operatorDecision)
          const decisionColor = getDecisionColor(item.operatorDecision)
          
          return (
            <div 
              key={item.id} 
              className="p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-2"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-svitlo-text-primary truncate">
                    {item.decisionTitle || item.decisionType || 'Decision'}
                  </div>
                  <div className="text-[10px] text-svitlo-text-muted mt-0.5">
                    {item.id}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <DecisionIcon className={`w-4 h-4 ${decisionColor}`} />
                  <span className={`text-[10px] font-bold uppercase ${decisionColor}`}>
                    {item.operatorDecision}
                  </span>
                </div>
              </div>

              {/* Description */}
              {item.decisionDescription && (
                <p className="text-xs text-svitlo-text-secondary leading-relaxed line-clamp-2">
                  {item.decisionDescription}
                </p>
              )}

              {/* Details */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-svitlo-text-muted">
                {item.incidentId && (
                  <span>Incident: {item.incidentId}</span>
                )}
                {item.recommendationId && (
                  <span>REC: {item.recommendationId}</span>
                )}
                {item.responsePlanId && (
                  <span>Plan: {item.responsePlanId}</span>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/50">
                <div className="flex items-center gap-2">
                  {item.overallConfidence && (
                    <span className="text-[10px] text-svitlo-text-muted">
                      AI Confidence: {item.overallConfidence.toFixed(1)}%
                    </span>
                  )}
                  {item.accuracyScore !== undefined && (
                    <span className="text-[10px] text-svitlo-text-muted">
                      Accuracy: {item.accuracyScore.toFixed(1)}%
                    </span>
                  )}
                </div>
                {item.createdAt && (
                  <span className="text-[10px] text-svitlo-text-muted">
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                )}
              </div>

              {/* Outcome */}
              {item.executionResult && (
                <div className="text-[10px] text-svitlo-text-secondary italic">
                  Result: {item.executionResult}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Card>
  )
}
