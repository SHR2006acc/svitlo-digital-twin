import { ArrowRight, Bot, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { Recommendation } from '@/types/ai'

interface AiSummaryProps {
  recommendation?: Recommendation
  aiConfidence?: number
}

export function AiSummary({ recommendation, aiConfidence = 90.3 }: AiSummaryProps) {
  const title = recommendation?.recommendationType
    ? `${recommendation.recommendationType} — ${recommendation.assetType} (${recommendation.assetId})`
    : 'Dispatch Generator Unit G-102 to Odesa City Hospital'
  const description =
    recommendation?.decisionExplanation ||
    'Grid frequency instability predicts potential main substation failure within 4 hours. Odesa City Hospital battery backup is currently at 35% capacity. Dispatching backup generator G-102 will secure power for 450 critical beds.'
  const expectedImpact = recommendation?.estimatedLivesSaved
    ? `Estimated ${recommendation.estimatedLivesSaved} lives protected within ${recommendation.estimatedTimeWindowHours ?? 4}h window`
    : 'Prevents blackouts at critical medical infrastructure'
  const confidence = recommendation?.overallConfidence ?? aiConfidence
  const priority = recommendation?.priority || 'High'

  return (
    <Card className="h-full bg-gradient-to-br from-svitlo-card/90 via-svitlo-secondary-bg/80 to-svitlo-card/90 border-svitlo-primary/30">
      <SectionHeader
        title="AI Situation Summary"
        subtitle="Decision Engine recommendation"
        icon={Sparkles}
        actionLink="/ai-command"
        actionLabel="AI Command"
        extraRight={
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-svitlo-primary/10 border border-svitlo-primary/40 text-svitlo-primary">
            <Bot className="w-3.5 h-3.5" aria-hidden="true" />
            {confidence}% Confidence
          </span>
        }
      />

      <div className="space-y-4">
        {/* Priority & Title */}
        <div className="p-3.5 rounded-xl bg-svitlo-background/60 border border-svitlo-border">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-svitlo-critical/15 text-svitlo-critical border border-svitlo-critical/30">
              {priority} Priority Action
            </span>
            <span className="text-xs text-svitlo-text-muted">AI-REC-001</span>
          </div>
          <h3 className="text-sm font-bold text-svitlo-text-primary flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-svitlo-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span>{title}</span>
          </h3>
        </div>

        {/* Reasoning / Context */}
        <p className="text-xs text-svitlo-text-secondary leading-relaxed pl-1">
          {description}
        </p>

        {/* Expected Impact */}
        <div className="flex items-center gap-2 text-xs text-svitlo-success bg-svitlo-success/10 border border-svitlo-success/20 p-2.5 rounded-xl font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Impact: {expectedImpact}</span>
        </div>

        {/* Action Link */}
        <div className="pt-2">
          <Link
            to="/ai-command"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-button bg-svitlo-primary text-svitlo-background font-bold text-xs hover:bg-svitlo-primary/90 transition-colors shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary"
          >
            <span>Review AI Recommendation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  )
}
