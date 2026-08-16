import type {
  AiModel,
  ExecutiveInsight,
  Prediction,
  Recommendation,
  RiskAssessment,
  SimulationScenario,
} from '@/types/ai'
import type { Alert } from '@/types/alerts'

/** Known city ID → display name (from infrastructure cities dataset). */
export const CITY_LABELS: Record<string, string> = {
  'CTY-KYV': 'Kyiv',
  'CTY-KHA': 'Kharkiv',
  'CTY-DNI': 'Dnipro',
  'CTY-ODE': 'Odesa',
  'CTY-ZAP': 'Zaporizhzhia',
  'CTY-LVI': 'Lviv',
  'CTY-MYK': 'Mykolaiv',
  'CTY-CHE': 'Chernihiv',
  'CTY-SUM': 'Sumy',
  'CTY-KHE': 'Kherson',
}

export interface AiSystemStatus {
  activeModelCount: number
  totalModelCount: number
  maintenanceModelCount: number
  systemLabel: 'Operational' | 'Degraded' | 'Offline'
}

export interface AiCommandHeaderView {
  systemStatus: AiSystemStatus
  runningSimulations: SimulationScenario[]
  overallConfidence?: number
  lastUpdated?: string
  pendingRecommendationCount: number
  criticalInsightCount: number
  criticalRiskCount: number
}

export interface SituationAssessmentView {
  insight: ExecutiveInsight
  cityLabel?: string
  confidence?: number
}

export interface RecommendationViewItem {
  recommendation: Recommendation
  cityLabel?: string
  title: string
  impactSummary?: string
}

export interface RiskAssessmentViewItem {
  risk: RiskAssessment
  cityLabel?: string
  riskLabel: string
  mitigationPrimary?: string
}

export interface PredictionViewItem {
  prediction: Prediction
  cityLabel?: string
  confidence?: number
  probability?: number
}

export interface InsightFeedItem {
  insight: ExecutiveInsight
  cityLabel?: string
  confidence?: number
  timestamp?: string
}

export interface RecommendedActionItem {
  id: string
  label: string
  description: string
  to: string
}

export interface AiCommandData {
  header: AiCommandHeaderView
  situation?: SituationAssessmentView
  recommendations: RecommendationViewItem[]
  risks: RiskAssessmentViewItem[]
  predictions: PredictionViewItem[]
  insightFeed: InsightFeedItem[]
  recommendedActions: RecommendedActionItem[]
  models: AiModel[]
}

// AI Analysis State Machine Types
export type AIAnalysisState =
  | 'idle'
  | 'selected'
  | 'analyzing'
  | 'complete'
  | 'reviewing'
  | 'approved'
  | 'rejected'
  | 'error'

export type AnalysisStage =
  | 'telemetry'
  | 'risk'
  | 'resources'
  | 'prediction'
  | 'recommendation'

export interface OperationalProblem {
  id: string
  type: 'alert' | 'risk' | 'prediction' | 'insight'
  priority: 'critical' | 'high' | 'medium' | 'low'
  assetId: string
  assetType: string
  cityId: string
  cityLabel?: string
  title: string
  description: string
  metrics: ProblemMetrics
  relatedRecommendationId?: string
  sourceData: Alert | RiskAssessmentViewItem | PredictionViewItem | ExecutiveInsight
}

export interface ProblemMetrics {
  riskScore?: number
  currentValue?: number
  threshold?: number
  batteryLevel?: number
  powerDemand?: number
  predictedFailureMinutes?: number
  affectedPopulation?: number
  estimatedRecoveryMinutes?: number
  [key: string]: number | undefined
}

export interface AIAnalysisContext {
  problem: OperationalProblem
  state: AIAnalysisState
  currentStage: AnalysisStage
  progress: number
  startedAt?: Date
  completedAt?: Date
  error?: string
  generatedRecommendation?: RecommendationViewItem
}

export interface AnalysisStageConfig {
  label: string
  duration: number
}
