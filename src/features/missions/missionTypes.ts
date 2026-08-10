import type {
  Mission,
  MissionPlaybook,
  MissionTimelineEvent,
  MissionType,
  ResourceAssignment,
} from '@/types/missions'

export type MissionPriorityFilter = 'all' | 'critical' | 'high' | 'medium' | 'low'
export type MissionStatusFilter = 'all' | string

export interface EnrichedMissionView extends Mission {
  typeName?: string
  typeCategory?: string
  playbookName?: string
  assignedResourceNames?: string[]
  durationMinutes?: number
}

export interface MissionSummaryCounts {
  total: number
  active: number
  pendingApproval: number
  executing: number
  completed: number
  cancelled: number
}

export interface MissionFiltersState {
  priority: MissionPriorityFilter
  status: MissionStatusFilter
  cityId: string
  search: string
}

export interface MissionDetailView {
  mission: EnrichedMissionView
  playbook?: MissionPlaybook
  type?: MissionType
  timeline: MissionTimelineEvent[]
  resourceAssignments: ResourceAssignment[]
  relatedIncidentId?: string
  triggerAlertId?: string
}
