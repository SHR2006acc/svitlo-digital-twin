import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { MissionRow } from './MissionRow'
import type { EnrichedMissionView } from '@/features/missions/missionTypes'

interface MissionTableProps {
  missions: EnrichedMissionView[]
  selectedMissionId: string | null
  onSelectMission: (id: string) => void
}

export function MissionTable({
  missions,
  selectedMissionId,
  onSelectMission,
}: MissionTableProps) {
  if (missions.length === 0) {
    return (
      <Card className="flex items-center justify-center p-8 text-center min-h-[320px]">
        <EmptyState
          title="No Missions Match Criteria"
          description="Try adjusting priority filters, status selections, city choices, or search term."
        />
      </Card>
    )
  }

  return (
    <div className="bg-svitlo-card/60 backdrop-blur-md border border-svitlo-border rounded-xl overflow-hidden shadow-glow">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" aria-label="Emergency Missions Table">
          <thead>
            <tr className="bg-svitlo-card/90 border-b border-svitlo-border text-[10px] font-bold text-svitlo-text-muted uppercase tracking-wider">
              <th scope="col" className="px-3 py-2.5">
                Mission ID
              </th>
              <th scope="col" className="px-3 py-2.5">
                Priority
              </th>
              <th scope="col" className="px-3 py-2.5">
                Title / Asset
              </th>
              <th scope="col" className="px-3 py-2.5">
                Location
              </th>
              <th scope="col" className="px-3 py-2.5">
                Stage & Progress
              </th>
              <th scope="col" className="px-3 py-2.5">
                Status
              </th>
              <th scope="col" className="px-3 py-2.5 text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-svitlo-border/30">
            {missions.map((m) => (
              <MissionRow
                key={m.id}
                mission={m}
                isSelected={selectedMissionId === m.id}
                onSelect={onSelectMission}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
