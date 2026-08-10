import { Compass, CheckCircle2, Clock, PlayCircle, AlertOctagon, XCircle } from 'lucide-react'
import type { MissionSummaryCounts } from '@/features/missions/missionTypes'

interface MissionStatsProps {
  summary: MissionSummaryCounts
}

interface StatTileProps {
  label: string
  value: number
  icon: React.ComponentType<{ className?: string }>
  colorClass: string
  glowClass: string
}

function StatTile({ label, value, icon: Icon, colorClass, glowClass }: StatTileProps) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${glowClass} bg-svitlo-card/60 backdrop-blur-sm`}
    >
      <div className={`p-2 rounded-lg ${colorClass} shrink-0`}>
        <Icon className="w-4 h-4" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <div className="text-xl font-extrabold font-mono text-svitlo-text-primary leading-tight">
          {value}
        </div>
        <div className="text-[10px] font-semibold text-svitlo-text-muted uppercase tracking-wider">
          {label}
        </div>
      </div>
    </div>
  )
}

export function MissionStats({ summary }: MissionStatsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <StatTile
        label="Total Missions"
        value={summary.total}
        icon={Compass}
        colorClass="bg-svitlo-primary/10 text-svitlo-primary"
        glowClass="border-svitlo-primary/20"
      />
      <StatTile
        label="Active"
        value={summary.active}
        icon={PlayCircle}
        colorClass="bg-svitlo-warning/10 text-svitlo-warning"
        glowClass="border-svitlo-warning/25"
      />
      <StatTile
        label="Executing"
        value={summary.executing}
        icon={Clock}
        colorClass="bg-svitlo-info/10 text-svitlo-info"
        glowClass="border-svitlo-info/20"
      />
      <StatTile
        label="Pending Approval"
        value={summary.pendingApproval}
        icon={AlertOctagon}
        colorClass="bg-orange-500/10 text-orange-400"
        glowClass="border-orange-500/20"
      />
      <StatTile
        label="Completed"
        value={summary.completed}
        icon={CheckCircle2}
        colorClass="bg-svitlo-success/10 text-svitlo-success"
        glowClass="border-svitlo-success/20"
      />
      <StatTile
        label="Cancelled"
        value={summary.cancelled}
        icon={XCircle}
        colorClass="bg-svitlo-text-muted/10 text-svitlo-text-muted"
        glowClass="border-svitlo-border"
      />
    </div>
  )
}
