import { BrainCircuit, Target } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Recommendation } from '@/types/ai'

interface DecisionOverviewProps {
  recommendation?: Recommendation
}

export function DecisionOverview({ recommendation }: DecisionOverviewProps) {
  if (!recommendation) {
    return (
      <Card>
        <EmptyState 
          title="No Recommendation Selected" 
          description="Select an AI recommendation to review the proposed response plan and reasoning."
          icon={Target}
        />
      </Card>
    )
  }

  return (
    <Card className="relative overflow-hidden">
      {/* Decorative background icon */}
      <BrainCircuit className="absolute -right-8 -top-8 w-48 h-48 text-svitlo-primary/5 -rotate-12 pointer-events-none" />

      <SectionHeader
        title="AI Prescriptive Recommendation"
        subtitle={`System recommendation for ${recommendation.assetType} — ${recommendation.assetId}`}
        icon={BrainCircuit}
      />

      <div className="mt-4 space-y-4 relative z-10">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={recommendation.priority || 'Medium'} />
          <StatusBadge status={recommendation.status || 'Proposed'} />
          <span className="text-xs font-mono text-svitlo-text-muted">{recommendation.id}</span>
        </div>

        <div>
          <h3 className="text-lg font-bold text-svitlo-text-primary leading-tight">
            {recommendation.recommendationType}
          </h3>
          <p className="text-sm text-svitlo-text-secondary mt-2 leading-relaxed max-w-3xl">
            {recommendation.decisionExplanation}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {recommendation.estimatedPopulationProtected != null && (
            <Metric 
              label="Population Protected" 
              value={recommendation.estimatedPopulationProtected.toLocaleString()} 
            />
          )}
          {recommendation.estimatedRecoveryTimeMinutes != null && (
            <Metric 
              label="Estimated Recovery" 
              value={`${recommendation.estimatedRecoveryTimeMinutes} min`} 
            />
          )}
          {recommendation.riskReductionPercentage != null && (
            <Metric 
              label="Risk Reduction" 
              value={`${recommendation.riskReductionPercentage}%`} 
              isPositive
            />
          )}
        </div>
      </div>
    </Card>
  )
}

function Metric({ label, value, isPositive }: { label: string; value: string; isPositive?: boolean }) {
  return (
    <div className="p-3 rounded-xl border border-svitlo-border bg-svitlo-background/40">
      <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">{label}</div>
      <div className={`text-base font-black mt-0.5 ${isPositive ? 'text-svitlo-success' : 'text-svitlo-text-primary'}`}>
        {value}
      </div>
    </div>
  )
}
