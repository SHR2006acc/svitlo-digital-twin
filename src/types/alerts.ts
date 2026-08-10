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
  status: 'New' | 'Investigating' | 'Acknowledged' | 'In Progress' | 'Resolved' | 'Dismissed'
  metric: string
  currentValue: number
  expectedValue: number
  threshold: number
  trend: 'increasing' | 'decreasing' | 'stable'
  detectedBy: string
  assignedMissionId?: string | null
  assignedRepairTeamId?: string | null
  assignedGeneratorId?: string | null
  assignedFuelTruckId?: string | null
  assignedBatteryUnitId?: string | null
  estimatedImpact?: string
  affectedPopulation?: number
  latitude?: number
  longitude?: number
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
  [key: string]: unknown
}

export interface Incident {
  id?: string
  incidentId?: string
  title: string
  description: string
  category?: string
  severity: 'low' | 'medium' | 'high' | 'critical' | string
  status: 'Open' | 'Investigating' | 'Contained' | 'Resolved' | 'Closed' | string
  cityId?: string
  cityName?: string
  affectedCities?: string[]
  primaryAssetId?: string
  affectedAssets?: string[]
  affectedAssetIds?: string[]
  createdAt?: string
  updatedAt?: string
  resolvedAt?: string | null
  assignedMissionIds?: string[]
  riskScore?: number
  [key: string]: unknown
}
