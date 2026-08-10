import type {
  AiModel,
  ExecutiveInsight,
  Prediction,
  Recommendation,
  RiskAssessment,
  SimulationScenario,
} from '@/types/ai'
import type {
  AiCommandData,
  AiCommandHeaderView,
  AiSystemStatus,
  InsightFeedItem,
  PredictionViewItem,
  RecommendationViewItem,
  RecommendedActionItem,
  RiskAssessmentViewItem,
  SituationAssessmentView,
} from './aiCommandTypes'
import { CITY_LABELS } from './aiCommandTypes'

const PRIORITY_ORDER: Record<string, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  moderate: 2,
  low: 1,
  minimal: 0,
}

const RISK_ORDER: Record<string, number> = {
  critical: 4,
  high: 3,
  moderate: 2,
  medium: 2,
  low: 1,
  minimal: 0,
  stable: 0,
}

export function cityLabel(cityId?: string): string | undefined {
  if (!cityId) return undefined
  return CITY_LABELS[cityId] ?? cityId
}

export function priorityRank(value?: string): number {
  if (!value) return 0
  return PRIORITY_ORDER[value.toLowerCase()] ?? 0
}

export function riskRank(value?: string): number {
  if (!value) return 0
  return RISK_ORDER[value.toLowerCase()] ?? 0
}

function parseTimestamp(value?: string): number {
  if (!value) return 0
  const t = Date.parse(value)
  return Number.isNaN(t) ? 0 : t
}

function insightConfidence(insight: ExecutiveInsight): number | undefined {
  return insight.overallConfidence ?? insight.confidenceScore
}

function insightTimestamp(insight: ExecutiveInsight): string | undefined {
  return insight.updatedAt ?? insight.createdAt ?? insight.generatedAt
}

export function selectSystemStatus(models?: AiModel[]): AiSystemStatus {
  const list = models ?? []
  const activeModelCount = list.filter((m) => (m.status ?? '').toLowerCase() === 'active').length
  const maintenanceModelCount = list.filter((m) => (m.status ?? '').toLowerCase() === 'maintenance').length
  const totalModelCount = list.length

  let systemLabel: AiSystemStatus['systemLabel'] = 'Offline'
  if (totalModelCount === 0) {
    systemLabel = 'Offline'
  } else if (activeModelCount === 0) {
    systemLabel = 'Degraded'
  } else if (maintenanceModelCount > 0 && activeModelCount < totalModelCount) {
    systemLabel = 'Degraded'
  } else {
    systemLabel = 'Operational'
  }

  return { activeModelCount, totalModelCount, maintenanceModelCount, systemLabel }
}

export function selectRunningSimulations(scenarios?: SimulationScenario[]): SimulationScenario[] {
  if (!scenarios) return []
  return scenarios.filter((s) => (s.status ?? '').toLowerCase() === 'running')
}

export function selectPrimarySituation(insights?: ExecutiveInsight[]): SituationAssessmentView | undefined {
  if (!insights || insights.length === 0) return undefined

  const sorted = [...insights].sort((a, b) => {
    const byPriority = priorityRank(b.priority ?? b.severity) - priorityRank(a.priority ?? a.severity)
    if (byPriority !== 0) return byPriority
    const byConfidence = (insightConfidence(b) ?? 0) - (insightConfidence(a) ?? 0)
    if (byConfidence !== 0) return byConfidence
    return parseTimestamp(insightTimestamp(b)) - parseTimestamp(insightTimestamp(a))
  })

  const insight = sorted[0]
  return {
    insight,
    cityLabel: cityLabel(insight.cityId),
    confidence: insightConfidence(insight),
  }
}

export function selectTopRecommendations(
  recommendations?: Recommendation[],
  limit = 6,
): RecommendationViewItem[] {
  if (!recommendations || recommendations.length === 0) return []

  const statusWeight = (status?: string) => {
    const s = (status ?? '').toLowerCase()
    if (s === 'pending' || s === 'pending approval' || s === 'proposed') return 3
    if (s === 'approved') return 2
    if (s === 'executed') return 1
    return 0
  }

  return [...recommendations]
    .sort((a, b) => {
      const byPriority = priorityRank(b.priority ?? b.severity) - priorityRank(a.priority ?? a.severity)
      if (byPriority !== 0) return byPriority
      const byStatus = statusWeight(b.status) - statusWeight(a.status)
      if (byStatus !== 0) return byStatus
      return (b.overallConfidence ?? 0) - (a.overallConfidence ?? 0)
    })
    .slice(0, limit)
    .map((recommendation) => {
      const impactParts: string[] = []
      if (recommendation.estimatedPopulationProtected != null) {
        impactParts.push(
          `${recommendation.estimatedPopulationProtected.toLocaleString()} population protected`,
        )
      }
      if (recommendation.estimatedRecoveryTimeMinutes != null) {
        impactParts.push(`${recommendation.estimatedRecoveryTimeMinutes} min recovery`)
      }
      if (recommendation.estimatedEnergyRecoveredMWh != null) {
        impactParts.push(`${recommendation.estimatedEnergyRecoveredMWh} MWh recovered`)
      }
      if (recommendation.riskReductionPercentage != null) {
        impactParts.push(`${recommendation.riskReductionPercentage}% risk reduction`)
      }

      return {
        recommendation,
        cityLabel: cityLabel(recommendation.cityId),
        title: `${recommendation.recommendationType} — ${recommendation.assetType} (${recommendation.assetId})`,
        impactSummary: impactParts.length > 0 ? impactParts.join(' · ') : undefined,
      }
    })
}

export function selectTopRisks(risks?: RiskAssessment[], limit = 5): RiskAssessmentViewItem[] {
  if (!risks || risks.length === 0) return []

  return [...risks]
    .sort((a, b) => {
      const byRisk =
        riskRank(b.overallRisk ?? b.riskLevel) - riskRank(a.overallRisk ?? a.riskLevel)
      if (byRisk !== 0) return byRisk
      return (b.riskScore ?? 0) - (a.riskScore ?? 0)
    })
    .slice(0, limit)
    .map((risk) => ({
      risk,
      cityLabel: cityLabel(risk.cityId),
      riskLabel: risk.overallRisk ?? risk.riskLevel ?? 'Unknown',
      mitigationPrimary: risk.recommendedMitigation?.primaryMitigation,
    }))
}

export function selectTopPredictions(predictions?: Prediction[], limit = 5): PredictionViewItem[] {
  if (!predictions || predictions.length === 0) return []

  const statusWeight = (status?: string) => {
    const s = (status ?? '').toLowerCase()
    if (s === 'escalated') return 3
    if (s === 'active') return 2
    if (s === 'monitoring') return 1
    return 0
  }

  return [...predictions]
    .filter((p) => {
      const s = (p.predictionStatus ?? '').toLowerCase()
      return s === 'active' || s === 'escalated' || s === 'monitoring' || !p.predictionStatus
    })
    .sort((a, b) => {
      const byStatus = statusWeight(b.predictionStatus) - statusWeight(a.predictionStatus)
      if (byStatus !== 0) return byStatus
      const bySeverity = priorityRank(b.severity) - priorityRank(a.severity)
      if (bySeverity !== 0) return bySeverity
      const probA = a.probability ?? a.failureProbabilityPercentage ?? 0
      const probB = b.probability ?? b.failureProbabilityPercentage ?? 0
      return probB - probA
    })
    .slice(0, limit)
    .map((prediction) => ({
      prediction,
      cityLabel: cityLabel(prediction.cityId),
      confidence: prediction.overallConfidence,
      probability: prediction.probability ?? prediction.failureProbabilityPercentage,
    }))
}

export function selectInsightFeed(insights?: ExecutiveInsight[], limit = 8): InsightFeedItem[] {
  if (!insights || insights.length === 0) return []

  return [...insights]
    .sort((a, b) => {
      const byPriority = priorityRank(b.priority ?? b.severity) - priorityRank(a.priority ?? a.severity)
      if (byPriority !== 0) return byPriority
      return parseTimestamp(insightTimestamp(b)) - parseTimestamp(insightTimestamp(a))
    })
    .slice(0, limit)
    .map((insight) => ({
      insight,
      cityLabel: cityLabel(insight.cityId),
      confidence: insightConfidence(insight),
      timestamp: insightTimestamp(insight),
    }))
}

export function selectOverallConfidence(
  situation?: SituationAssessmentView,
  recommendations?: Recommendation[],
  risks?: RiskAssessment[],
): number | undefined {
  if (situation?.confidence != null) return situation.confidence

  const samples: number[] = []
  recommendations?.slice(0, 10).forEach((r) => {
    if (r.overallConfidence != null) samples.push(r.overallConfidence)
  })
  risks?.slice(0, 10).forEach((r) => {
    if (r.overallConfidence != null) samples.push(r.overallConfidence)
  })

  if (samples.length === 0) return undefined
  const avg = samples.reduce((sum, n) => sum + n, 0) / samples.length
  return Math.round(avg * 10) / 10
}

export function selectLastUpdated(
  insights?: ExecutiveInsight[],
  recommendations?: Recommendation[],
  risks?: RiskAssessment[],
  predictions?: Prediction[],
): string | undefined {
  const stamps = [
    ...(insights ?? []).map((i) => insightTimestamp(i)),
    ...(recommendations ?? []).map((r) => r.updatedAt ?? r.createdAt),
    ...(risks ?? []).map((r) => r.updatedAt ?? r.createdAt ?? r.assessedAt),
    ...(predictions ?? []).map((p) => p.updatedAt ?? p.createdAt),
  ].filter(Boolean) as string[]

  if (stamps.length === 0) return undefined
  return stamps.sort((a, b) => parseTimestamp(b) - parseTimestamp(a))[0]
}

export function selectRecommendedActions(): RecommendedActionItem[] {
  return [
    {
      id: 'action-twin',
      label: 'Review Digital Twin',
      description: 'Inspect geospatial infrastructure and asset status',
      to: '/digital-twin',
    },
    {
      id: 'action-alerts',
      label: 'Review Alerts',
      description: 'Triage active alerts and incident cascades',
      to: '/alerts',
    },
    {
      id: 'action-infra',
      label: 'Review Infrastructure',
      description: 'Assess hospitals, grid assets, and shelters',
      to: '/infrastructure',
    },
    {
      id: 'action-missions',
      label: 'Review Missions',
      description: 'Coordinate field response and mission groups',
      to: '/missions',
    },
    {
      id: 'action-analytics',
      label: 'Review Analytics',
      description: 'Open detailed forecasts and operational KPIs',
      to: '/analytics',
    },
  ]
}

export function selectAiCommandData(input: {
  models?: AiModel[]
  insights?: ExecutiveInsight[]
  recommendations?: Recommendation[]
  risks?: RiskAssessment[]
  predictions?: Prediction[]
  scenarios?: SimulationScenario[]
}): AiCommandData {
  const situation = selectPrimarySituation(input.insights)
  const recommendations = selectTopRecommendations(input.recommendations)
  const risks = selectTopRisks(input.risks)
  const predictions = selectTopPredictions(input.predictions)
  const insightFeed = selectInsightFeed(input.insights)
  const systemStatus = selectSystemStatus(input.models)
  const runningSimulations = selectRunningSimulations(input.scenarios)

  const criticalInsightCount = (input.insights ?? []).filter(
    (i) => priorityRank(i.priority ?? i.severity) >= 4,
  ).length
  const criticalRiskCount = (input.risks ?? []).filter(
    (r) => riskRank(r.overallRisk ?? r.riskLevel) >= 4,
  ).length
  const pendingRecommendationCount = (input.recommendations ?? []).filter((r) => {
    const s = (r.status ?? '').toLowerCase()
    return s === 'pending' || s === 'pending approval' || s === 'proposed'
  }).length

  const header: AiCommandHeaderView = {
    systemStatus,
    runningSimulations,
    overallConfidence: selectOverallConfidence(situation, input.recommendations, input.risks),
    lastUpdated: selectLastUpdated(
      input.insights,
      input.recommendations,
      input.risks,
      input.predictions,
    ),
    pendingRecommendationCount,
    criticalInsightCount,
    criticalRiskCount,
  }

  return {
    header,
    situation,
    recommendations,
    risks,
    predictions,
    insightFeed,
    recommendedActions: selectRecommendedActions(),
    models: input.models ?? [],
  }
}
