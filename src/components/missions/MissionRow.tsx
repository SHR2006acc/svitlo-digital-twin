import { ChevronRight, MapPin, Shield } from 'lucide-react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { EnrichedMissionView } from '@/features/missions/missionTypes'

interface MissionRowProps {
  mission: EnrichedMissionView
  isSelected: boolean
  onSelect: (id: string) => void
}

function PriorityBadge({ priority }: { priority: string }) {
  const p = priority.toLowerCase()
  const cls =
    p === 'critical'
      ? 'bg-svitlo-critical/15 text-svitlo-critical border-svitlo-critical/30'
      : p === 'high'
        ? 'bg-orange-500/15 text-orange-400 border-orange-500/30'
        : p === 'medium'
          ? 'bg-svitlo-warning/15 text-svitlo-warning border-svitlo-warning/30'
          : 'bg-svitlo-info/15 text-svitlo-info border-svitlo-info/30'

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${cls}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full bg-current ${p === 'critical' ? 'animate-pulse' : ''}`}
        aria-hidden="true"
      />
      {priority}
    </span>
  )
}

export function MissionRow({ mission, isSelected, onSelect }: MissionRowProps) {
  return (
    <tr
      onClick={() => onSelect(mission.id)}
      className={`cursor-pointer transition-colors border-b border-svitlo-border/40 hover:bg-svitlo-card/80 ${
        isSelected ? 'bg-svitlo-primary/10 border-l-4 border-l-svitlo-primary' : ''
      }`}
    >
      {/* Mission ID & Type */}
      <td className="px-3 py-3 font-mono text-xs text-svitlo-text-primary whitespace-nowrap">
        <div className="font-bold">{mission.id}</div>
        <div className="text-[10px] text-svitlo-text-muted font-sans truncate max-w-[120px]">
          {mission.typeName}
        </div>
      </td>

      {/* Priority */}
      <td className="px-3 py-3 whitespace-nowrap">
        <PriorityBadge priority={mission.priority} />
      </td>

      {/* Title & Description */}
      <td className="px-3 py-3 min-w-[200px]">
        <div className="text-xs font-bold text-svitlo-text-primary leading-snug truncate">
          {mission.title}
        </div>
        <div className="text-[10px] text-svitlo-text-muted truncate max-w-[280px]">
          {mission.description}
        </div>
      </td>

      {/* City & Destination Asset */}
      <td className="px-3 py-3 text-xs whitespace-nowrap">
        <div className="flex items-center gap-1 text-svitlo-text-primary font-medium">
          <MapPin className="w-3 h-3 text-svitlo-primary shrink-0" aria-hidden="true" />
          <span>{mission.cityName}</span>
        </div>
        {mission.destinationAssetId && (
          <div className="text-[10px] text-svitlo-text-muted font-mono pl-4">
            {mission.destinationAssetType ? `${mission.destinationAssetType} ` : ''}
            {mission.destinationAssetId}
          </div>
        )}
      </td>

      {/* Stage & Progress */}
      <td className="px-3 py-3 text-xs whitespace-nowrap">
        <div className="flex items-center gap-1 text-svitlo-text-secondary text-[11px]">
          <Shield className="w-3 h-3 text-svitlo-text-muted shrink-0" aria-hidden="true" />
          <span>{mission.currentStage}</span>
        </div>
        {mission.progressPercentage !== undefined && (
          <div className="w-20 bg-svitlo-background/60 h-1.5 rounded-full overflow-hidden mt-1 border border-svitlo-border/40">
            <div
              className="bg-svitlo-primary h-full transition-all duration-300"
              style={{ width: `${mission.progressPercentage}%` }}
            />
          </div>
        )}
      </td>

      {/* Status */}
      <td className="px-3 py-3 whitespace-nowrap">
        <StatusBadge status={mission.status} />
      </td>

      {/* Select button / arrow */}
      <td className="px-3 py-3 text-right whitespace-nowrap">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onSelect(mission.id)
          }}
          className="p-1 rounded-lg text-svitlo-text-muted hover:text-svitlo-primary hover:bg-svitlo-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary"
          aria-label={`Select mission ${mission.id}`}
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </td>
    </tr>
  )
}
