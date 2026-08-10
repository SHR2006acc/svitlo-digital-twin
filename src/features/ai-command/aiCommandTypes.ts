import type {
  AiModel,
  ExecutiveInsight,
  Prediction,
  Recommendation,
  RiskAssessment,
  SimulationScenario,
} from '@/types/ai'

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
