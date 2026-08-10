import { useState } from 'react'
import { Lightbulb } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { RecommendationViewItem } from '@/features/ai-command/aiCommandTypes'
import { RecommendationCard, RecommendationDetailCard } from './RecommendationCard'

interface RecommendationPanelProps {
  recommendations: RecommendationViewItem[]
}

export function RecommendationPanel({ recommendations }: RecommendationPanelProps) {
  const [selectedId, setSelectedId] = useState<string | undefined>(
    recommendations[0]?.recommendation.id,
  )

  const selected =
    recommendations.find((r) => r.recommendation.id === selectedId) ?? recommendations[0]

  return (
    <Card>
      <SectionHeader
        title="AI Recommendations"
        subtitle="Prioritised decision-support actions"
        icon={Lightbulb}
      />

      {recommendations.length === 0 ? (
        <EmptyState
          title="No recommendations"
          description="AI recommendations will appear here as the decision engine correlates telemetry, risk, and predictions."
          icon={Lightbulb}
        />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
          <div className="xl:col-span-2 space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {recommendations.map((item) => (
              <RecommendationCard
                key={item.recommendation.id}
                item={item}
                selected={selected?.recommendation.id === item.recommendation.id}
                onSelect={() => setSelectedId(item.recommendation.id)}
              />
            ))}
          </div>
          <div className="xl:col-span-3">
            {selected ? (
              <RecommendationDetailCard item={selected} />
            ) : (
              <EmptyState title="Select a recommendation" description="Inspect reasoning and expected impact." />
            )}
          </div>
        </div>
      )}
    </Card>
  )
}
