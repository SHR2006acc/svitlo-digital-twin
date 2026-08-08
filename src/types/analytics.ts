export interface KpiHistoryPoint {
  timestamp: string
  value: number
}

export interface DashboardKpi {
  id: string
  title: string
  description: string
  value: number
  unit: string
  benchmark?: number
  target?: number
  status: 'Excellent' | 'Good' | 'Fair' | 'Warning' | 'Critical'
  trend: 'Improving' | 'Stable' | 'Declining'
  change24Hours: number
  change7Days: number
  change30Days: number
  confidence: number
  history: KpiHistoryPoint[]
}

export interface CityAnalytics {
  id?: string
  cityId: string
  cityName: string
  region?: string
  population?: number
  overallHealth?: number
  overallHealthScore?: number
  overallRisk?: number
  overallReadiness?: number
  overallConfidence?: number
  activeIncidentsCount?: number
  populationProtected?: number
  gridStabilityIndex?: number
  status?: string
  trend?: string
  lastUpdated?: string
  [key: string]: unknown
}

export interface InfrastructureAnalyticsItem {
  id: string
  assetType: string
  totalAssets: number
  operationalAssets: number
  offlineAssets: number
  criticalAssets: number
  averageHealth: number
  averageRisk: number
  averageConfidence: number
  availability: number
  utilization: number
  benchmark: number
  target: number
  trend: string
  change24Hours: number
  change7Days: number
  change30Days: number
  history: KpiHistoryPoint[]
  sourceDatasets?: string[]
  visualization?: Record<string, unknown>
  displayPriority?: number
  lastUpdated?: string
  hospitalMetrics?: Record<string, number>
  shelterMetrics?: Record<string, number>
  powerGridMetrics?: Record<string, number>
  logisticsMetrics?: Record<string, number>
}

export type InfrastructureAnalytics = InfrastructureAnalyticsItem[]

export interface MissionAnalyticsItem {
  id: string
  missionCategory: string
  description?: string
  totalMissions: number
  activeMissions: number
  completedMissions: number
  failedMissions: number
  cancelledMissions?: number
  pendingMissions?: number
  successRate: number
  completionRate?: number
  failureRate?: number
  averageDurationMinutes?: number
  averageResponseTimeMinutes: number
  averageRecoveryTimeMinutes?: number
  averageTravelDistanceKm?: number
  averageFuelConsumptionLiters?: number
  averageOperationalCost?: number
  averagePersonnelAssigned?: number
  averageConfidence?: number
  averageRiskReduction?: number
  populationProtected?: number
  energyRestoredMWh?: number
  economicImpactAvoided?: number
  overallConfidence?: number
  resourceUtilization?: Record<string, unknown>
  benchmark?: number
  target?: number
  status?: string
  trend?: string
  change24Hours?: number
  change7Days?: number
  change30Days?: number
  history?: KpiHistoryPoint[]
  sourceDatasets?: string[]
  visualization?: Record<string, unknown>
  displayPriority?: number
  lastUpdated?: string
}

export type MissionAnalytics = MissionAnalyticsItem[]

export interface ResourceAnalyticsItem {
  id: string
  resourceType: string
  description?: string
  totalResources: number
  availableResources: number
  busyResources: number
  maintenanceResources?: number
  offlineResources?: number
  availabilityRate?: number
  utilizationRate?: number
  deploymentRate?: number
  averageHealth?: number
  averageEfficiency?: number
  averageMissionCount?: number
  averageMissionDuration?: number
  averageTravelDistanceKm?: number
  averageFuelConsumptionLiters?: number
  averageOperationalCost?: number
  averageRecoveryContribution?: number
  averageResponseTimeMinutes?: number
  overallConfidence?: number
  utilizationMetrics?: Record<string, unknown>
  history?: KpiHistoryPoint[]
  sourceDatasets?: string[]
  visualization?: Record<string, unknown>
  displayPriority?: number
  lastUpdated?: string
}

export type ResourceAnalytics = ResourceAnalyticsItem[]

export interface AiAnalyticsOverview {
  kpis: DashboardKpi[]
  [key: string]: unknown
}

export type AiAnalytics = AiAnalyticsOverview

export interface TimelineAnalyticsItem {
  id: string
  metric: string
  timeRange: string
  labels: string[]
  values: number[]
  history?: KpiHistoryPoint[]
  [key: string]: unknown
}

export type TimelineAnalytics = TimelineAnalyticsItem[]

export interface ForecastAnalyticsItem {
  id: string
  forecastMetric: string
  forecastPeriod: string
  currentValue: number
  forecastValue: number
  expectedMinimum: number
  expectedMaximum: number
  confidence: number
  benchmark?: number
  target?: number
  trend?: string
  expectedChange?: number
  forecastReason?: string
  supportingPredictions?: string[]
  supportingRiskAssessments?: string[]
  supportingRecommendations?: string[]
  history?: KpiHistoryPoint[]
  [key: string]: unknown
}

export type ForecastAnalytics = ForecastAnalyticsItem[]

export interface ExecutiveDashboardSection {
  id: string
  title: string
  description: string
  priority?: string
  status?: string
  overallConfidence?: number
  benchmark?: number
  target?: number
  trend?: string
  change24Hours?: number
  change7Days?: number
  change30Days?: number
  history?: KpiHistoryPoint[]
  [key: string]: unknown
}

export interface ExecutiveDashboardOverview {
  sections: ExecutiveDashboardSection[]
  [key: string]: unknown
}

export type ExecutiveDashboardAnalytics = ExecutiveDashboardOverview

