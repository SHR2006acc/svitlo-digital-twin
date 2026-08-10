export interface Alert {
  id: string
  alertTypeId: string
  incidentId?: string | null
  assetId: string
  assetType: string
  cityId: string
  cityName: string
  telemetryId?: string | null
  timestamp: string
  status:
    | 'New'
    | 'Active'
    | 'Investigating'
    | 'Acknowledged'
    | 'In Progress'
    | 'Mission Assigned'
    | 'Resolved'
    | 'Dismissed'
    | string
  metric: string
  currentValue: number
  expectedValue: number
  threshold: number
  trend: 'increasing' | 'decreasing' | 'stable' | string
  detectedBy: string
  assignedMissionId?: string | null
  assignedRepairTeamId?: string | null
  assignedGeneratorId?: string | null
  assignedFuelTruckId?: string | null
  assignedBatteryUnitId?: string | null
  estimatedImpact?: string
  affectedPopulation?: number
  estimatedEnergyLoss?: number
  estimatedEconomicImpact?: number
  resolutionTimeMinutes?: number
  latitude?: number
  longitude?: number
  parentAlertId?: string | null
  childAlertIds?: string[]
  cascadeLevel?: number
  cascadeRootId?: string | null
  eventSequence?: number
  incidentRole?: string
  [key: string]: unknown
}

export interface AlertType {
  id: string
  code?: string
  name?: string
  title?: string
  category: string
  description: string
  defaultSeverity?: 'low' | 'medium' | 'high' | 'critical' | string
  severity?: 'low' | 'medium' | 'high' | 'critical' | string
  priority?: string
  recommendedAction?: string
  recommendedMissionType?: string
  requiresMission?: boolean
  requiresAcknowledgement?: boolean
  escalationLevel?: number
  markerColor?: string
  [key: string]: unknown
}

export interface IncidentTimelineEvent {
  timestamp: string
  event: string
  status?: string
  alertId?: string
  [key: string]: unknown
}

export interface Incident {
  id?: string
  incidentId?: string
  title: string
  description: string
  rootCause?: string
  category?: string
  severity: 'low' | 'medium' | 'high' | 'critical' | string
  priority?: string
  status:
    | 'Open'
    | 'Detected'
    | 'Investigating'
    | 'Resources Dispatched'
    | 'Mitigation In Progress'
    | 'Contained'
    | 'Resolved'
    | 'Closed'
    | string
  cityId?: string
  cityName?: string
  affectedCities?: string[]
  primaryAssetId?: string
  affectedAssets?: string[]
  affectedAssetIds?: string[]
  relatedAlerts?: string[]
  timeline?: IncidentTimelineEvent[]
  recommendedResponsePlan?: string
  estimatedRecoveryTime?: number
  affectedPopulation?: number
  estimatedEconomicImpact?: number
  estimatedEnergyLoss?: number
  currentStage?: string
  rootCauseAnalysis?: string
  recommendedResources?: string[]
  confidenceScore?: number
  createdAt?: string
  updatedAt?: string
  resolvedAt?: string | null
  assignedMissionIds?: string[]
  riskScore?: number
  [key: string]: unknown
}
