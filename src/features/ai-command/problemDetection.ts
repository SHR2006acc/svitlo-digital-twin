import type { Alert, Incident } from '@/types/alerts'
import type { ExecutiveInsight, Recommendation } from '@/types/ai'
import { findRelatedRecommendationId } from './recommendationMatching'
import type {
  OperationalProblem,
  RiskAssessmentViewItem,
  PredictionViewItem,
} from './aiCommandTypes'
import { cityLabel, priorityRank } from './aiCommandSelectors'

const PRIORITY_MAP: Record<string, OperationalProblem['priority']> = {
  critical: 'critical',
  high: 'high',
  medium: 'medium',
  low: 'low',
}

function normalizePriority(value?: string): OperationalProblem['priority'] {
  if (!value) return 'low'
  const normalized = value.toLowerCase()
  return PRIORITY_MAP[normalized] ?? 'low'
}

function alertToProblem(alert: Alert, incidents?: Incident[]): OperationalProblem {
  // Find incident for this alert to get population data
  const incident = alert.incidentId && incidents 
    ? incidents.find((inc) => inc.incidentId === alert.incidentId)
    : undefined

  // Use incident population if alert population is 0 or missing
  const affectedPopulation = 
    (typeof alert.affectedPopulation === 'number' && alert.affectedPopulation > 0)
      ? alert.affectedPopulation
      : (typeof incident?.affectedPopulation === 'number' ? incident.affectedPopulation : undefined)

  return {
    id: `PROB-ALERT-${alert.id}`,
    type: 'alert',
    priority: normalizePriority(alert.status === 'Active' || alert.status === 'New' ? 'critical' : alert.status),
    assetId: alert.assetId,
    assetType: alert.assetType,
    cityId: alert.cityId,
    cityLabel: alert.cityName,
    title: `${alert.assetType} Alert — ${alert.assetId}`,
    description: alert.metric ? `${alert.metric} threshold exceeded` : 'Anomaly detected',
    metrics: {
      currentValue: typeof alert.currentValue === 'number' ? alert.currentValue : undefined,
      threshold: typeof alert.threshold === 'number' ? alert.threshold : undefined,
      riskScore:
        typeof alert.currentValue === 'number' && typeof alert.threshold === 'number' && alert.currentValue > alert.threshold
          ? alert.currentValue
          : undefined,
      affectedPopulation,
      estimatedRecoveryMinutes: typeof alert.resolutionTimeMinutes === 'number' ? alert.resolutionTimeMinutes : undefined,
    },
    sourceData: alert,
  }
}

function riskToProblem(risk: RiskAssessmentViewItem): OperationalProblem {
  return {
    id: `PROB-RISK-${risk.risk.id}`,
    type: 'risk',
    priority: normalizePriority(risk.risk.overallRisk ?? risk.risk.riskLevel),
    assetId: risk.risk.assetId,
    assetType: risk.risk.assetType,
    cityId: risk.risk.cityId,
    cityLabel: risk.cityLabel,
    title: `${risk.risk.assetType} Risk — ${risk.risk.assetId}`,
    description: risk.risk.primaryThreat ?? 'Infrastructure risk detected',
    metrics: {
      riskScore: typeof risk.risk.riskScore === 'number' ? risk.risk.riskScore : undefined,
      affectedPopulation:
        typeof risk.risk.estimatedPopulationAffected === 'number' ? risk.risk.estimatedPopulationAffected : undefined,
      estimatedRecoveryMinutes:
        typeof risk.risk.recommendedMitigation?.estimatedRecoveryMinutes === 'number'
          ? risk.risk.recommendedMitigation.estimatedRecoveryMinutes
          : undefined,
    },
    sourceData: risk,
  }
}

function predictionToProblem(prediction: PredictionViewItem): OperationalProblem {
  return {
    id: `PROB-PRED-${prediction.prediction.id}`,
    type: 'prediction',
    priority: normalizePriority(prediction.prediction.severity),
    assetId: prediction.prediction.assetId,
    assetType: prediction.prediction.assetType,
    cityId: prediction.prediction.cityId,
    cityLabel: prediction.cityLabel,
    title: `${prediction.prediction.assetType} Prediction — ${prediction.prediction.assetId}`,
    description: prediction.prediction.predictionType ?? 'Predictive analysis',
    metrics: {
      riskScore: typeof prediction.probability === 'number' ? prediction.probability : undefined,
      currentValue:
        typeof prediction.prediction.failureProbabilityPercentage === 'number'
          ? prediction.prediction.failureProbabilityPercentage
          : undefined,
      predictedFailureMinutes: prediction.prediction.predictedFailureTime
        ? Math.floor((new Date(prediction.prediction.predictedFailureTime).getTime() - Date.now()) / 60000)
        : undefined,
      affectedPopulation:
        typeof prediction.prediction.estimatedPopulationAffected === 'number'
          ? prediction.prediction.estimatedPopulationAffected
          : undefined,
      estimatedRecoveryMinutes:
        typeof prediction.prediction.estimatedDurationMinutes === 'number'
          ? prediction.prediction.estimatedDurationMinutes
          : undefined,
    },
    sourceData: prediction,
  }
}

function insightToProblem(insight: ExecutiveInsight): OperationalProblem {
  return {
    id: `PROB-INSIGHT-${insight.id}`,
    type: 'insight',
    priority: normalizePriority(insight.priority ?? insight.severity),
    assetId: insight.affectedAssets?.[0] ?? 'UNKNOWN',
    assetType: insight.category ?? 'General',
    cityId: insight.cityId ?? 'UNKNOWN',
    cityLabel: cityLabel(insight.cityId),
    title: insight.title,
    description: insight.summary,
    metrics: {
      riskScore: typeof insight.overallConfidence === 'number' ? insight.overallConfidence : undefined,
      affectedPopulation:
        typeof insight.affectedPopulation === 'number' ? insight.affectedPopulation : undefined,
      estimatedRecoveryMinutes:
        typeof insight.expectedRecoveryTimeMinutes === 'number' ? insight.expectedRecoveryTimeMinutes : undefined,
    },
    sourceData: insight,
  }
}

export function detectOperationalProblems(input: {
  alerts?: Alert[]
  incidents?: Incident[]
  risks?: RiskAssessmentViewItem[]
  predictions?: PredictionViewItem[]
  insights?: ExecutiveInsight[]
}): OperationalProblem[] {
  const problems: OperationalProblem[] = []

  // Convert alerts to problems
  if (input.alerts) {
    const activeAlerts = input.alerts.filter(
      (a) => a.status === 'Active' || a.status === 'New' || a.status === 'Investigating',
    )
    activeAlerts.forEach((alert) => problems.push(alertToProblem(alert, input.incidents)))
  }

  // Convert risks to problems
  if (input.risks) {
    const highRisks = input.risks.filter((r) => priorityRank(r.risk.overallRisk ?? r.risk.riskLevel) >= 2)
    highRisks.forEach((risk) => problems.push(riskToProblem(risk)))
  }

  // Convert predictions to problems
  if (input.predictions) {
    const activePredictions = input.predictions.filter(
      (p) =>
        !p.prediction.predictionStatus ||
        p.prediction.predictionStatus === 'active' ||
        p.prediction.predictionStatus === 'escalated',
    )
    activePredictions.forEach((prediction) => problems.push(predictionToProblem(prediction)))
  }

  // Convert insights to problems (only critical/high priority)
  if (input.insights) {
    const criticalInsights = input.insights.filter(
      (i) => priorityRank(i.priority ?? i.severity) >= 3,
    )
    criticalInsights.forEach((insight) => problems.push(insightToProblem(insight)))
  }

  // Sort by priority
  problems.sort((a, b) => priorityRank(b.priority) - priorityRank(a.priority))

  // Limit to top problems
  return problems.slice(0, 8)
}

export function findRelatedRecommendation(
  problem: OperationalProblem,
  recommendations: Recommendation[],
): string | undefined {
  return findRelatedRecommendationId(problem, recommendations)
}
