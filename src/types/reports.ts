export interface BaseReport {
  id: string
  reportNumber?: string
  reportVersion?: string
  reportType?: string
  reportCategory?: string
  title: string
  summary: string
  description?: string
  generatedAt: string
  reportPeriod?: string
  estimatedReadingTime?: string
  status?: string
  priority?: string
  confidence?: number
  tags?: string[]
  sourceDatasets?: string[]
  createdAt?: string
}

export interface ReportMetadata {
  version: string
  schemaVersion: string
  reportEngineVersion: string
  generatedAt: string
  defaultLanguage: string
  defaultTimezone: string
  supportedLanguages: string[]
  supportedReportTypes: string[]
  supportedExportFormats: string[]
  supportedTemplates: string[]
  supportedPriorities?: string[]
  supportedStatuses?: string[]
  supportedPeriods?: string[]
  supportedSections?: string[]
  retentionPolicy?: Record<string, number>
  archivePolicy?: Record<string, unknown>
  defaultSorting?: Record<string, string>
  refreshIntervalSeconds?: number
  reportCounts?: Record<string, number>
  sourceDatasets?: string[]
  lastUpdated?: string
}

export interface ExecutiveBriefingReport extends BaseReport {
  author?: string
  executiveSummary?: string
  keyRiskHighlights?: string[]
  recommendedActions?: string[]
  overallStatus?: 'Critical' | 'Warning' | 'Stable' | 'Normal' | string
  pdfAvailable?: boolean
}

export interface DailyOperationalReport extends BaseReport {
  reportDate?: string
  totalIncidentsResolved?: number
  totalMissionsCompleted?: number
  fuelDistributedLiters?: number
  gridUptimePercentage?: number
}

export interface IncidentReport extends BaseReport {
  incidentId?: string
  rootCause?: string
  totalDowntimeHours?: number
  affectedPopulation?: number
  lessonsLearned?: string[]
}

export interface MissionReport extends BaseReport {
  missionId?: string
  outcome?: 'Success' | 'Partial Success' | 'Failed' | string
  durationHours?: number
  resourcesDeployedCount?: number
  costActual?: number
}

export interface InfrastructureReport extends BaseReport {
  assetCategory?: string
  totalAssetsAssessed?: number
  criticalAssetsCount?: number
  recommendedCapitalExpenditure?: number
}

export interface RecoveryReport extends BaseReport {
  regionName?: string
  recoveryPercentage?: number
  estimatedCompletionDate?: string
}

export interface ForecastReport extends BaseReport {
  forecastId?: string
  forecastHorizonHours?: number
  predictedRiskAreas?: string[]
}

export interface AiDecisionReport extends BaseReport {
  decisionId?: string
  recommendationId?: string
  confidenceScore?: number
  humanDecision?: 'Approved' | 'Rejected' | 'Modified' | string
  outcomeEvaluation?: string
}
