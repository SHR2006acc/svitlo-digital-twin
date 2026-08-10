import type { 
  DecisionHistoryItem, 
  ReasoningPlaybook, 
  Recommendation, 
  ResponsePlan, 
  SimulationScenario 
} from '@/types/ai'

/**
 * Extended Response Plan type with fields from JSON
 */
export interface EnrichedResponsePlan extends ResponsePlan {
  strategy?: string
  priority: string
  status: string
  overallConfidence: number
  estimatedDurationMinutes: number
  estimatedRecoveryMinutes?: number
  estimatedEnergyRecoveredMWh?: number
  estimatedPopulationProtected?: number
  estimatedEconomicImpact?: number
  estimatedOperationalCost?: number
  recommendedMissionSequence?: {
    order: number
    missionId: string
    title: string
    status: string
  }[]
  recommendedResources?: string[]
  recommendedPersonnel?: number
  recommendedPlaybooks?: string[]
  alternativePlans?: {
    label: string
    confidence: number
    estimatedRecovery: string
    estimatedCost: number
    reasonForRanking: string
  }[]
  fallbackStrategy?: string
  requiredApprovals?: string[]
  communicationPlan?: string
  weatherConsiderations?: string
  riskAssessmentSummary?: string
  optimizationScore?: number
  optimizationReason?: string
  successProbability?: number
  decisionExplanation?: string
}

/**
 * Extended Reasoning Playbook type with fields from JSON
 */
export interface EnrichedReasoningPlaybook extends ReasoningPlaybook {
  category?: string
  trigger?: string
  supportedIncidentTypes?: string[]
  analysisSteps?: {
    stepNumber: number
    title: string
    description: string
    requiredDataset?: string
    generatedOutput?: string
    estimatedExecutionTimeMilliseconds?: number
  }[]
  decisionCriteria?: string[]
  confidenceCalculation?: string
}

/**
 * Extended Decision History type with fields from JSON
 */
export interface EnrichedDecisionHistoryItem extends DecisionHistoryItem {
  decisionId: string
  modelId: string
  incidentId: string
  predictionId?: string
  riskAssessmentId?: string
  recommendationId?: string
  responsePlanId?: string | null
  missionGroupId?: string
  missionIds?: string[]
  operatorId: string
  reasoningPlaybookId?: string
  decisionType: string
  decisionTitle: string
  decisionDescription: string
  decisionStatus: string
  overallConfidence: number
  decisionExplanation: string
  operatorDecision: 'Approved' | 'Rejected' | 'Deferred' | string
  executionResult?: string
  success?: boolean
  accuracyScore?: number
  operatorFeedback?: string
  createdAt: string
}

/**
 * View model for the AI Commander Header
 */
export interface AiCommanderHeaderView {
  activeScenariosCount: number
  pendingDecisionsCount: number
  systemConfidence: number
  lastSimulationTick?: string
}

/**
 * Main View model for the AI Commander Page
 */
export interface AiCommanderData {
  header: AiCommanderHeaderView
  selectedRecommendation?: Recommendation
  responsePlan?: EnrichedResponsePlan
  reasoningPlaybook?: EnrichedReasoningPlaybook
  decisionHistory: EnrichedDecisionHistoryItem[]
  scenarios: SimulationScenario[]
  activeScenario?: SimulationScenario
}
