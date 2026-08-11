import { ArrowRight, CheckCircle, XCircle, Clock, AlertTriangle } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Link } from 'react-router-dom'
import type { Recommendation } from '@/types/ai'
import type { EnrichedResponsePlan } from '@/features/ai-commander/aiCommanderTypes'

interface DecisionWorkflowProps {
  recommendation?: Recommendation
  responsePlan?: EnrichedResponsePlan
}

export function DecisionWorkflow({ recommendation, responsePlan }: DecisionWorkflowProps) {
  if (!recommendation) {
    return (
      <Card>
        <div className="p-6 text-center">
          <AlertTriangle className="w-8 h-8 text-svitlo-warning mx-auto mb-2" />
          <p className="text-sm text-svitlo-text-secondary">No recommendation selected</p>
        </div>
      </Card>
    )
  }

  const status = recommendation.status || 'Pending'
  const isPending = status.toLowerCase().includes('pending')
  const isApproved = status.toLowerCase().includes('approved')
  const isRejected = status.toLowerCase().includes('rejected')

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Human Decision Workflow"
        subtitle="Review and approve AI recommendations"
        icon={CheckCircle}
      />

      {/* Current Status */}
      <div className="flex items-center justify-between p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold mb-1">
            Current Status
          </div>
          <StatusBadge status={status} />
        </div>
        {recommendation.overallConfidence && (
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold mb-1">
              AI Confidence
            </div>
            <div className="text-lg font-black text-svitlo-primary">
              {recommendation.overallConfidence.toFixed(1)}%
            </div>
          </div>
        )}
      </div>

      {/* Recommendation Summary */}
      <div className="space-y-3">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2">
            Recommended Action
          </h4>
          <p className="text-sm text-svitlo-text-secondary leading-relaxed">
            {recommendation.recommendationType || 'Not specified'}
          </p>
        </div>

        {recommendation.decisionExplanation && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2">
              AI Explanation
            </h4>
            <p className="text-xs text-svitlo-text-muted leading-relaxed italic">
              "{recommendation.decisionExplanation}"
            </p>
          </div>
        )}

        {recommendation.estimatedRecoveryTimeMinutes && (
          <div className="flex items-center gap-2 text-xs text-svitlo-text-secondary">
            <Clock className="w-3.5 h-3.5 text-svitlo-warning" />
            <span>Est. Recovery: {recommendation.estimatedRecoveryTimeMinutes} min</span>
          </div>
        )}
      </div>

      {/* Decision Actions */}
      {isPending && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted">
            Your Decision
          </h4>
          <div className="space-y-2">
            <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-svitlo-success hover:bg-svitlo-success/90 text-white text-sm font-bold transition-colors">
              <CheckCircle className="w-4 h-4" />
              Approve & Deploy
            </button>
            <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-svitlo-critical text-svitlo-critical hover:bg-svitlo-critical/10 text-sm font-bold transition-colors">
              <XCircle className="w-4 h-4" />
              Reject
            </button>
            <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-svitlo-border text-svitlo-text-secondary hover:border-svitlo-primary/50 text-sm font-bold transition-colors">
              <Clock className="w-4 h-4" />
              Defer for Review
            </button>
          </div>
        </div>
      )}

      {isApproved && (
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-svitlo-success/10 border border-svitlo-success/30">
            <div className="flex items-center gap-2 text-xs font-bold text-svitlo-success">
              <CheckCircle className="w-4 h-4" />
              Recommendation Approved
            </div>
          </div>
          
          {/* Mission Handoff */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted">
              Mission Handoff
            </h4>
            {responsePlan?.recommendedMissionSequence && responsePlan.recommendedMissionSequence.length > 0 ? (
              <Link to="/missions">
                <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-svitlo-primary hover:bg-svitlo-primary/90 text-white text-sm font-bold transition-colors">
                  <ArrowRight className="w-4 h-4" />
                  Continue to Mission Coordination
                </button>
              </Link>
            ) : (
              <Link to="/missions">
                <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-svitlo-border text-svitlo-text-secondary hover:border-svitlo-primary/50 text-sm font-bold transition-colors">
                  <ArrowRight className="w-4 h-4" />
                  View Missions
                </button>
              </Link>
            )}
          </div>
        </div>
      )}

      {isRejected && (
        <div className="p-3 rounded-lg bg-svitlo-critical/10 border border-svitlo-critical/30">
          <div className="flex items-center gap-2 text-xs font-bold text-svitlo-critical">
            <XCircle className="w-4 h-4" />
            Recommendation Rejected
          </div>
        </div>
      )}

      {/* Required Approvals */}
      {responsePlan?.requiredApprovals && responsePlan.requiredApprovals.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2">
            Required Approvals
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {responsePlan.requiredApprovals.map((approval) => (
              <span key={approval} className="px-2 py-0.5 rounded-md bg-svitlo-warning/10 border border-svitlo-warning/30 text-[10px] text-svitlo-warning font-medium">
                {approval}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}
