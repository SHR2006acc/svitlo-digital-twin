export interface AiModel {
  id: string
  name: string
  version: string
  type?: string
  description: string
  accuracy?: number
  lastTrained?: string
  status?: 'active' | 'training' | 'deprecated' | string
  [key: string]: unknown
}

export interface DecisionHistoryItem {
  id: string
  recommendationId?: string
  actionTaken?: 'Approved' | 'Rejected' | 'Modified' | 'Deferred' | string
  coordinatorId?: string
  timestamp?: string
  rationale?: string
  resultingMissionId?: string | null
  [key: string]: unknown
}

export interface ExecutiveInsight {
  id: string
  title: string
  summary: string
  category?: 'Grid Risk' | 'Resource Bottleneck' | 'Weather Threat' | 'Medical Impact' | 'Mission Efficiency' | string
  severity?: 'low' | 'medium' | 'high' | 'critical' | string
  recommendedFocus?: string
  confidenceScore?: number
  generatedAt?: string
  [key: string]: unknown
}

export interface ModelPerformance {
  id: string
  modelId: string
  metricName?: string
  score?: number
  evaluatedAt?: string
  [key: string]: unknown
}

export interface Prediction {
  id: string
  modelId: string
  assetId: string
  assetType: string
  cityId: string
  predictionType: string
  timeframeHours?: number
  predictedFailureTime?: string
  failureProbabilityPercentage?: number
  severity?: 'low' | 'medium' | 'high' | 'critical' | string
  keyDrivers?: string[]
  createdAt?: string
  [key: string]: unknown
}

export interface ReasoningPlaybook {
  id: string
  code?: string
  title?: string
  name?: string
  strategy?: string
  rules?: string[]
  [key: string]: unknown
}

export interface RecommendationConfidenceBreakdown {
  telemetryQuality?: number
  historicalSimilarity?: number
  resourceAvailability?: number
  weatherReliability?: number
  infrastructureHealth?: number
  missionSuccessPrediction?: number
  overallConfidence?: number
  [key: string]: unknown
}

export interface Recommendation {
  id: string
  modelId: string
  incidentId?: string | null
  alertId?: string | null
  predictionId?: string | null
  riskAssessmentId?: string | null
  missionGroupId?: string | null
  responsePlanId?: string | null
  cityId: string
  assetId: string
  assetType: string
  recommendationType: string
  priority?: 'Low' | 'Medium' | 'High' | 'Critical' | string
  severity?: 'low' | 'medium' | 'high' | 'critical' | string
  status?: 'Pending' | 'Approved' | 'Rejected' | 'Executed' | string
  overallConfidence?: number
  confidenceBreakdown?: RecommendationConfidenceBreakdown
  decisionExplanation?: string
  reasoningPlaybookId?: string
  estimatedLivesSaved?: number
  estimatedTimeWindowHours?: number
  [key: string]: unknown
}

export interface ResponsePlan {
  id: string
  title: string
  description: string
  cityId?: string
  incidentId?: string
  recommendedMissionPlaybookIds?: string[]
  estimatedDurationHours?: number
  estimatedCost?: number
  createdAt?: string
  [key: string]: unknown
}

export interface RiskAssessment {
  id: string
  modelId?: string
  assetId: string
  assetType: string
  cityId: string
  riskScore?: number
  riskLevel?: 'Stable' | 'Low' | 'Medium' | 'High' | 'Critical' | string
  overallRisk?: string
  primaryThreat?: string
  contributingFactors?: string[]
  assessedAt?: string
  overallConfidence?: number
  confidenceBreakdown?: Record<string, number>
  [key: string]: unknown
}

export interface SimulationScenario {
  id: string
  code?: string
  name?: string
  title?: string
  description: string
  category: string
  difficulty?: string
  status?: string
  severityMultiplier?: number
  impactedCities?: string[]
  affectedCities?: string[]
  affectedAssetTypes?: string[]
  affectedAssets?: string[]
  active?: boolean
  [key: string]: unknown
}
