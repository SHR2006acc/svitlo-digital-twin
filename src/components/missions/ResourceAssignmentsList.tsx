import { BatteryCharging, Clock, Truck, User, Wrench, Zap } from 'lucide-react'
import type { ResourceAssignment } from '@/types/missions'

interface ResourceAssignmentsListProps {
  assignments: ResourceAssignment[]
}

function getResourceIcon(typeStr: string) {
  const t = typeStr.toLowerCase()
  if (t.includes('generator')) return Zap
  if (t.includes('truck') || t.includes('vehicle') || t.includes('fuel')) return Truck
  if (t.includes('battery')) return BatteryCharging
  if (t.includes('team') || t.includes('crew') || t.includes('repair')) return Wrench
  return User
}

export function ResourceAssignmentsList({ assignments }: ResourceAssignmentsListProps) {
  if (assignments.length === 0) {
    return (
      <div className="p-4 text-center text-xs text-svitlo-text-muted bg-svitlo-background/30 rounded-lg border border-svitlo-border/40">
        No specific resource assignments linked to this mission.
      </div>
    )
  }

  return (
    <div className="space-y-2" aria-label="Assigned Operational Resources">
      {assignments.map((ra) => {
        const Icon = getResourceIcon(ra.resourceType)
        return (
          <div
            key={ra.id}
            className="flex items-start justify-between gap-3 p-2.5 rounded-lg bg-svitlo-background/40 border border-svitlo-border/50"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="p-1.5 rounded bg-svitlo-primary/10 border border-svitlo-primary/20 text-svitlo-primary shrink-0 mt-0.5">
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-svitlo-text-primary">
                  {ra.resourceName || ra.resourceId}
                </div>
                <div className="text-[10px] text-svitlo-text-muted font-mono">
                  ID: {ra.resourceId} • {ra.resourceType}
                </div>
                {ra.assignmentRole && (
                  <div className="text-[10px] text-svitlo-text-secondary mt-0.5">
                    Role: {ra.assignmentRole}
                  </div>
                )}
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border border-svitlo-border/60 text-svitlo-text-secondary bg-svitlo-background/60">
                {ra.status || ra.assignmentStatus || 'Assigned'}
              </span>
              {ra.assignedAt && (
                <div className="flex items-center justify-end gap-1 text-[9px] font-mono text-svitlo-text-muted mt-1">
                  <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                  {new Date(ra.assignedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
