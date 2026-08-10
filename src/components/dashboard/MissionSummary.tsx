import { Compass, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { Mission } from '@/types/missions'

interface MissionSummaryProps {
  activeMissions: Mission[]
  operationsMetrics?: Record<string, number>
}

const PRIORITY_BADGE: Record<string, string> = {
  critical: 'bg-svitlo-critical/15 border-svitlo-critical/30 text-svitlo-critical',
  high: 'bg-svitlo-warning/15 border-svitlo-warning/30 text-svitlo-warning',
  medium: 'bg-svitlo-info/15 border-svitlo-info/30 text-svitlo-info',
  low: 'bg-svitlo-card border-svitlo-border text-svitlo-text-muted',
}

export function MissionSummary({ activeMissions, operationsMetrics }: MissionSummaryProps) {
  const totalActive = operationsMetrics?.activeMissions ?? activeMissions.length
  const totalCompleted = operationsMetrics?.completedMissions ?? 16
  const successRate = operationsMetrics?.missionSuccessRate ?? 66.7

  return (
    <Card className="h-full">
      <SectionHeader
        title="Mission Execution"
        subtitle="Active field operations status"
        icon={Compass}
        actionLink="/missions"
        actionLabel="Missions"
      />

      {/* Executive summary strip */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        {[
          { label: 'Active', value: totalActive, accent: 'text-svitlo-info' },
          { label: 'Completed', value: totalCompleted, accent: 'text-svitlo-success' },
          { label: 'Success Rate', value: `${successRate}%`, accent: successRate < 70 ? 'text-svitlo-critical' : 'text-svitlo-success' },
        ].map((s) => (
          <div key={s.label} className="flex flex-col gap-0.5 p-2.5 rounded-xl bg-svitlo-background/60 border border-svitlo-border text-center">
            <span className="text-[10px] font-semibold text-svitlo-text-muted uppercase tracking-wide">{s.label}</span>
            <span className={`text-xl font-extrabold font-mono ${s.accent}`}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* Active missions list */}
      {activeMissions.length === 0 ? (
        <EmptyState
          title="No active missions"
          description="Dispatched field missions will appear here."
          icon={Compass}
        />
      ) : (
        <div className="space-y-2">
          {activeMissions.map((m) => {
            const priorityKey = (m.priority ?? 'medium').toLowerCase()
            const badgeClass = PRIORITY_BADGE[priorityKey] ?? PRIORITY_BADGE['medium']
            return (
              <div
                key={m.id}
                className="flex items-start gap-3 p-3 rounded-xl bg-svitlo-background/60 border border-svitlo-border hover:border-svitlo-primary/20 transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-svitlo-primary" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${badgeClass}`}>
                      {m.priority}
                    </span>
                    <StatusBadge status={m.status} className="text-[10px]" />
                  </div>
                  <p className="text-[12px] font-semibold text-svitlo-text-primary mt-0.5 truncate">{m.title}</p>
                  <p className="text-[11px] text-svitlo-text-muted">{m.cityName}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-svitlo-border/60">
        <Link
          to="/missions"
          className="text-xs font-semibold text-svitlo-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary rounded"
        >
          View all missions →
        </Link>
      </div>
    </Card>
  )
}
