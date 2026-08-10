import { Activity } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { InsightFeedItem } from '@/features/ai-command/aiCommandTypes'

interface AiInsightFeedProps {
  insights: InsightFeedItem[]
}

function formatTimestamp(value?: string): string {
  if (!value) return '—'
  try {
    return new Intl.DateTimeFormat('en-GB', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export function AiInsightFeed({ insights }: AiInsightFeedProps) {
  return (
    <Card>
      <SectionHeader
        title="AI Insight Feed"
        subtitle="Operational priority ordered"
        icon={Activity}
      />

      {insights.length === 0 ? (
        <EmptyState
          title="No insights in feed"
          description="Executive insights will stream here as the AI command layer updates."
          icon={Activity}
        />
      ) : (
        <ul className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
          {insights.map(({ insight, cityLabel, confidence, timestamp }) => (
            <li
              key={insight.id}
              className="rounded-xl border border-svitlo-border bg-svitlo-background/45 p-3"
            >
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                {(insight.priority || insight.severity) && (
                  <StatusBadge status={insight.priority ?? insight.severity ?? 'Info'} />
                )}
                {insight.category && (
                  <span className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-semibold">
                    {insight.category}
                  </span>
                )}
                {insight.insightLevel && (
                  <span className="text-[10px] text-svitlo-text-muted">{insight.insightLevel}</span>
                )}
                <span className="text-[10px] text-svitlo-text-muted ml-auto">
                  {formatTimestamp(timestamp)}
                </span>
              </div>

              <h3 className="text-sm font-semibold text-svitlo-text-primary leading-snug">
                {insight.title}
              </h3>
              <p className="mt-1 text-xs text-svitlo-text-secondary leading-relaxed line-clamp-2">
                {insight.summary}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-svitlo-text-muted">
                {confidence != null && (
                  <span className="text-svitlo-primary font-semibold">
                    {confidence.toFixed(1)}% confidence
                  </span>
                )}
                {cityLabel && <span>{cityLabel}</span>}
                <span className="font-mono">{insight.id}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
