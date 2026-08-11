import { BookOpen, Clock, Target } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { EnrichedReasoningPlaybook } from '@/features/ai-commander/aiCommanderTypes'

interface ReasoningPanelProps {
  playbook?: EnrichedReasoningPlaybook
}

export function ReasoningPanel({ playbook }: ReasoningPanelProps) {
  if (!playbook) {
    return (
      <Card>
        <EmptyState 
          title="No Reasoning Playbook Available" 
          description="The selected recommendation does not have an associated reasoning playbook."
          icon={BookOpen}
        />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="AI Reasoning & Explainability"
        subtitle={playbook.name || playbook.title || playbook.id}
        icon={BookOpen}
      />

      {/* Playbook Overview */}
      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-svitlo-primary" aria-hidden="true" />
            Trigger Condition
          </h4>
          <p className="text-sm text-svitlo-text-secondary leading-relaxed">
            {playbook.trigger || 'Not specified'}
          </p>
        </div>

        {playbook.category && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2">
              Category
            </h4>
            <StatusBadge status={playbook.category} />
          </div>
        )}

        {playbook.supportedIncidentTypes && playbook.supportedIncidentTypes.length > 0 && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2">
              Supported Incident Types
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {playbook.supportedIncidentTypes.map((type) => (
                <span key={type} className="px-2 py-0.5 rounded-md bg-svitlo-card border border-svitlo-border text-[10px] text-svitlo-text-secondary font-medium">
                  {type}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Analysis Steps */}
      {playbook.analysisSteps && playbook.analysisSteps.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-3 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-svitlo-primary" aria-hidden="true" />
            Analysis Steps
          </h4>
          <div className="space-y-2">
            {playbook.analysisSteps.map((step) => (
              <div 
                key={step.stepNumber} 
                className="flex gap-3 p-3 rounded-xl border border-svitlo-border bg-svitlo-background/20"
              >
                <div className="w-6 h-6 rounded-lg bg-svitlo-primary/10 flex items-center justify-center text-[10px] font-bold text-svitlo-primary shrink-0">
                  {step.stepNumber}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-svitlo-text-primary">{step.title}</div>
                  <div className="text-[10px] text-svitlo-text-muted mt-0.5 leading-relaxed">
                    {step.description}
                  </div>
                  {step.estimatedExecutionTimeMilliseconds && (
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-svitlo-text-muted">
                      <Clock className="w-3 h-3" />
                      <span>{step.estimatedExecutionTimeMilliseconds}ms</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Decision Criteria */}
      {playbook.decisionCriteria && playbook.decisionCriteria.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-3">
            Decision Criteria
          </h4>
          <div className="space-y-1.5">
            {playbook.decisionCriteria.map((criterion, index) => (
              <div key={index} className="flex items-center gap-2 text-xs text-svitlo-text-secondary">
                <div className="w-1.5 h-1.5 rounded-full bg-svitlo-success" />
                {criterion}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confidence Calculation */}
      {playbook.confidenceCalculation && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2">
            Confidence Calculation
          </h4>
          <p className="text-xs text-svitlo-text-secondary leading-relaxed italic">
            "{playbook.confidenceCalculation}"
          </p>
        </div>
      )}
    </Card>
  )
}
