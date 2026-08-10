import { CheckCircle2, ClipboardList, Info, Layers, ListChecks } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { EnrichedResponsePlan } from '@/features/ai-commander/aiCommanderTypes'

interface ResponsePlanVisualizerProps {
  responsePlan?: EnrichedResponsePlan
}

export function ResponsePlanVisualizer({ responsePlan }: ResponsePlanVisualizerProps) {
  if (!responsePlan) {
    return (
      <Card>
        <EmptyState 
          title="No Response Plan Available" 
          description="The selected recommendation does not have a linked response plan in the current operational dataset."
          icon={Layers}
        />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Tactical Response Plan"
        subtitle={responsePlan.title}
        icon={ClipboardList}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Plan Overview */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-svitlo-primary" />
              Strategic Objective
            </h4>
            <p className="text-sm text-svitlo-text-secondary leading-relaxed">
              {responsePlan.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-3 flex items-center gap-1.5">
              <ListChecks className="w-3.5 h-3.5 text-svitlo-primary" />
              Mission Sequence
            </h4>
            <div className="space-y-2">
              {responsePlan.recommendedMissionSequence?.map((mission) => (
                <div 
                  key={mission.missionId} 
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-svitlo-border bg-svitlo-background/20"
                >
                  <div className="w-6 h-6 rounded-lg bg-svitlo-primary/10 flex items-center justify-center text-[10px] font-bold text-svitlo-primary">
                    {mission.order}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-svitlo-text-primary truncate">{mission.title}</div>
                    <div className="text-[10px] text-svitlo-text-muted">{mission.missionId}</div>
                  </div>
                  <StatusBadge status={mission.status} />
                </div>
              ))}
              {!responsePlan.recommendedMissionSequence && (
                <p className="text-xs text-svitlo-text-muted italic">No specific mission sequence defined.</p>
              )}
            </div>
          </div>

          {responsePlan.recommendedResources && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted mb-2">Required Resources</h4>
              <div className="flex flex-wrap gap-1.5">
                {responsePlan.recommendedResources.map((res) => (
                  <span key={res} className="px-2 py-0.5 rounded-md bg-svitlo-card border border-svitlo-border text-[10px] text-svitlo-text-secondary font-medium">
                    {res}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Comparison / Alternative Plans */}
        <div className="lg:col-span-5 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-svitlo-primary" />
            Strategy Comparison
          </h4>
          
          <div className="space-y-3">
            {responsePlan.alternativePlans?.map((plan, idx) => (
              <div 
                key={plan.label}
                className={`p-3 rounded-xl border transition-all ${
                  idx === 0 
                    ? 'bg-svitlo-primary/5 border-svitlo-primary/30 shadow-sm' 
                    : 'bg-svitlo-background/20 border-svitlo-border'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="text-xs font-bold text-svitlo-text-primary flex items-center gap-1.5">
                    {idx === 0 && <CheckCircle2 className="w-3.5 h-3.5 text-svitlo-success" />}
                    {plan.label}
                  </div>
                  <div className="text-[10px] font-bold text-svitlo-primary bg-svitlo-primary/10 px-1.5 py-0.5 rounded">
                    {plan.confidence.toFixed(1)}%
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-svitlo-text-muted mb-2">
                  <div>Recovery: <span className="text-svitlo-text-secondary font-semibold">{plan.estimatedRecovery}</span></div>
                  <div>Cost: <span className="text-svitlo-text-secondary font-semibold">${plan.estimatedCost?.toLocaleString()}</span></div>
                </div>
                <p className="text-[10px] text-svitlo-text-secondary leading-relaxed italic">
                  "{plan.reasonForRanking}"
                </p>
              </div>
            ))}
            {!responsePlan.alternativePlans && (
              <div className="text-xs text-svitlo-text-muted p-4 rounded-xl border border-dashed border-svitlo-border text-center">
                No alternative strategies evaluated for this situation.
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
