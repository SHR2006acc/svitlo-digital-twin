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

export interface ExecutiveInsight {
  id: string
  title: string
  summary: string
  insightLevel?: string
  category?: 'Grid Risk' | 'Resource Bottleneck' | 'Weather Threat' | 'Medical Impact' | 'Mission Efficiency' | string
  priority?: 'Low' | 'Medium' | 'High' | 'Critical' | string
  severity?: 'low' | 'medium' | 'high' | 'critical' | string
  overallConfidence?: number
  confidenceScore?: number
  confidenceBreakdown?: RecommendationConfidenceBreakdown
  trend?: string
  recommendedFocus?: string
  strategicImpact?: string
  recommendedExecutiveAction?: string
  expectedRecoveryTimeMinutes?: number
  estimatedEconomicImpact?: number
  estimatedEnergyRecoveredMWh?: number
  estimatedPopulationProtected?: number
  affectedPopulation?: number
  cityId?: string
  affectedCities?: string[]
  affectedAssets?: string[]
  supportingPredictions?: string[]
  supportingRiskAssessments?: string[]
  supportingRecommendations?: string[]
  generatedAt?: string
  createdAt?: string
  updatedAt?: string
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
  predictionCategory?: string
  predictionStatus?: string
  timeframeHours?: number
  predictedFailureTime?: string
  predictedStartTime?: string
  predictedPeakTime?: string
  predictedEndTime?: string
  failureProbabilityPercentage?: number
  probability?: number
  overallConfidence?: number
  severity?: 'low' | 'medium' | 'high' | 'critical' | 'moderate' | string
  keyDrivers?: string[]
  decisionExplanation?: string
  recommendedAction?: string
  estimatedDurationMinutes?: number
  estimatedPopulationAffected?: number
  estimatedEnergyLossMWh?: number
  estimatedEconomicImpact?: number
  createdAt?: string
  updatedAt?: string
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
  status?: 'Pending' | 'Pending Approval' | 'Proposed' | 'Approved' | 'Rejected' | 'Executed' | string
  overallConfidence?: number
  confidenceBreakdown?: RecommendationConfidenceBreakdown
  decisionExplanation?: string
  reasoningPlaybookId?: string
  estimatedLivesSaved?: number
  estimatedTimeWindowHours?: number
  estimatedRecoveryTimeMinutes?: number
  estimatedEnergyRecoveredMWh?: number
  estimatedPopulationProtected?: number
  estimatedEconomicBenefit?: number
  estimatedOperationalCost?: number
  riskReductionPercentage?: number
  createdAt?: string
  updatedAt?: string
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

export interface RiskMitigation {
  primaryMitigation?: string
  secondaryMitigation?: string
  emergencyMitigation?: string
  estimatedRecoveryMinutes?: number
  estimatedCost?: number
  expectedRiskReduction?: number
  missionRecommendation?: string
  resourceRecommendation?: string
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
  riskTrend?: string
  riskExplanation?: string
  primaryThreat?: string
  contributingFactors?: string[]
  recommendedPriority?: string
  recommendedMitigation?: RiskMitigation
  assessedAt?: string
  createdAt?: string
  updatedAt?: string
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
  affectedPopulation?: number
  active?: boolean
  [key: string]: unknown
}
