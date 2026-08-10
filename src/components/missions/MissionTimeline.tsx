import { CheckCircle2, Clock, User } from 'lucide-react'
import type { MissionTimelineEvent } from '@/types/missions'

interface MissionTimelineProps {
  timeline: MissionTimelineEvent[]
}

export function MissionTimeline({ timeline }: MissionTimelineProps) {
  if (timeline.length === 0) {
    return (
      <div className="p-4 text-center text-xs text-svitlo-text-muted bg-svitlo-background/30 rounded-lg border border-svitlo-border/40">
        No recorded timeline events for this mission.
      </div>
    )
  }

  return (
    <ol className="space-y-3 relative border-l border-svitlo-border/60 ml-2.5 pl-4" aria-label="Mission Event Timeline">
      {timeline.map((event) => (
        <li key={event.id} className="relative group">
          {/* Node Icon */}
          <span className="absolute -left-[23px] top-0.5 w-4 h-4 rounded-full bg-svitlo-card border border-svitlo-primary flex items-center justify-center text-svitlo-primary">
            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          </span>

          <div className="bg-svitlo-background/40 border border-svitlo-border/50 rounded-lg p-2.5 space-y-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold text-svitlo-text-primary">
                {event.stage || event.event || 'Timeline Event'}
              </span>
              <span className="flex items-center gap-1 text-[10px] font-mono text-svitlo-text-muted">
                <Clock className="w-3 h-3" aria-hidden="true" />
                {new Date(event.timestamp).toLocaleString()}
              </span>
            </div>

            {(event.details || event.description || event.notes) && (
              <p className="text-[11px] text-svitlo-text-secondary leading-relaxed">
                {event.details || event.description || event.notes}
              </p>
            )}

            <div className="flex items-center gap-3 text-[10px] text-svitlo-text-muted pt-1 border-t border-svitlo-border/30 flex-wrap">
              {(event.author || event.performedBy) && (
                <span className="flex items-center gap-1">
                  <User className="w-2.5 h-2.5 text-svitlo-primary" aria-hidden="true" />
                  {event.author || event.performedBy}
                </span>
              )}
              {event.status && (
                <span className="px-1.5 py-0.2 rounded border border-svitlo-border/50 bg-svitlo-background/60 font-semibold">
                  {event.status}
                </span>
              )}
              {event.progressPercentage !== undefined && (
                <span className="font-mono">{event.progressPercentage}% Complete</span>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
