import type { Alert, Incident } from '@/types/alerts'

export type AlertSeverityFilter = 'all' | 'critical' | 'high' | 'medium' | 'low'
export type AlertStatusFilter = 'all' | string

export interface EnrichedAlertView extends Alert {
  severity: string
  priority?: string
  alertTypeName: string
  alertTypeCategory?: string
  alertTypeDescription?: string
  recommendedAction?: string
  recommendedMissionType?: string
  requiresMission?: boolean
  requiresAcknowledgement?: boolean
  escalationLevel?: number
  markerColor?: string
}

export interface AlertSummaryCounts {
  total: number
  open: number
  critical: number
  high: number
  medium: number
  low: number
  resolved: number
  dismissed: number
}

export interface AlertFiltersState {
  severity: AlertSeverityFilter
  status: AlertStatusFilter
  search: string
}

export interface TimelineEntry {
  id: string
  timestamp: string
  label: string
  status?: string
  alertId?: string
  source: 'incident-timeline' | 'alert'
}

export interface ResponseStatusView {
  alertStatus: string
  incidentStatus?: string
  incidentStage?: string
  assignedRepairTeamId?: string | null
  assignedMissionId?: string | null
  assignedGeneratorId?: string | null
  assignedFuelTruckId?: string | null
  assignedBatteryUnitId?: string | null
  recommendedAction?: string
  recommendedResponsePlan?: string
  recommendedResources?: string[]
  requiresAcknowledgement?: boolean
  requiresMission?: boolean
  resolutionTimeMinutes?: number
  estimatedRecoveryTime?: number
  estimatedImpact?: string
}

export interface AlertDetailView {
  alert: EnrichedAlertView
  incident?: Incident
  relatedAlerts: EnrichedAlertView[]
  timeline: TimelineEntry[]
  response: ResponseStatusView
}

export interface AlertsCenterData {
  summary: AlertSummaryCounts
  statusOptions: string[]
  criticalAlerts: EnrichedAlertView[]
  filteredAlerts: EnrichedAlertView[]
  selectedAlertId: string | null
  detail?: AlertDetailView
  allEnriched: EnrichedAlertView[]
  incidents: Incident[]
}

export const OPEN_ALERT_STATUSES = new Set([
  'new',
  'active',
  'investigating',
  'acknowledged',
  'in progress',
  'mission assigned',
])

export const SEVERITY_ORDER: Record<string, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
}

export const PRIORITY_ORDER: Record<string, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
}
