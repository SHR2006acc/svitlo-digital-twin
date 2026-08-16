import type { Alert } from '@/types/alerts'
import type { ExecutiveInsight, Recommendation } from '@/types/ai'
import type { OperationalProblem } from './aiCommandTypes'

export interface ProblemRelations {
  alertId?: string
  incidentId?: string
  predictionId?: string
  riskAssessmentId?: string
  supportingRecommendationIds?: string[]
  assetId: string
  assetType: string
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is string => typeof item === 'string')
}

export function extractProblemRelations(problem: OperationalProblem): ProblemRelations {
  const base = {
    assetId: problem.assetId,
    assetType: problem.assetType,
  }

  if (problem.type === 'alert') {
    const alert = problem.sourceData as Alert
    return {
      ...base,
      alertId: alert.id,
      incidentId: alert.incidentId ?? undefined,
    }
  }

  if (problem.type === 'prediction') {
    const prediction = (problem.sourceData as { prediction: { id: string; incidentId?: string | null } })
      .prediction
    return {
      ...base,
      predictionId: prediction.id,
      incidentId: prediction.incidentId ?? undefined,
    }
  }

  if (problem.type === 'risk') {
    const risk = (problem.sourceData as { risk: { id: string } }).risk
    return {
      ...base,
      riskAssessmentId: risk.id,
    }
  }

  if (problem.type === 'insight') {
    // Executive insights carry a real, explicit relationship to the recommendations
    // that produced them (`supportingRecommendations`). The insight's `category`
    // (e.g. "Population Safety") is a domain label, not an infrastructure asset
    // type, so it can never match a Recommendation.assetType via the asset-based
    // fallback tiers below — this explicit list is the only reliable relationship.
    const insight = problem.sourceData as ExecutiveInsight
    return {
      ...base,
      supportingRecommendationIds: asStringArray(insight.supportingRecommendations),
    }
  }

  return base
}

export function isActionableRecommendation(recommendation: Recommendation): boolean {
  const status = (recommendation.status ?? '').toLowerCase()
  return !['executed', 'rejected', 'completed', 'cancelled'].includes(status)
}

function getRecommendationScore(recommendation: Recommendation): number {
  let score = 0

  const status = (recommendation.status ?? '').toLowerCase()
  if (status === 'pending' || status === 'pending approval') score += 100
  else if (status === 'proposed') score += 80
  else if (status === 'approved') score += 60

  const priority = recommendation.priority ?? recommendation.severity
  const priorityLower = (priority ?? '').toLowerCase()
  if (priorityLower === 'critical') score += 50
  else if (priorityLower === 'high') score += 40
  else if (priorityLower === 'medium') score += 30

  if (recommendation.overallConfidence) score += recommendation.overallConfidence

  return score
}

/**
 * `supportingAlerts` / `supportingPredictions` / `supportingRiskAssessments` on a
 * Recommendation are the evidence trail used to justify ITS OWN asset's fix — they
 * frequently reference alerts/predictions/risks that occurred on OTHER assets within
 * the same cascading incident (e.g. a hospital recommendation citing the upstream
 * substation alert that triggered it). Matching on inclusion in those arrays alone,
 * without also confirming the recommendation targets the SAME asset as the problem,
 * pulls in recommendations for unrelated assets. Every tier below therefore requires
 * an asset match in addition to the relationship match, mirroring the incident tier.
 */
function sameAsset(recommendation: Recommendation, relations: ProblemRelations): boolean {
  return recommendation.assetId === relations.assetId && recommendation.assetType === relations.assetType
}

function recommendationMatchesAlert(
  recommendation: Recommendation,
  alertId: string,
  relations: ProblemRelations,
): boolean {
  if (!sameAsset(recommendation, relations)) return false
  if (recommendation.alertId === alertId) return true
  return asStringArray(recommendation.supportingAlerts).includes(alertId)
}

function recommendationMatchesPrediction(
  recommendation: Recommendation,
  predictionId: string,
  relations: ProblemRelations,
): boolean {
  if (!sameAsset(recommendation, relations)) return false
  if (recommendation.predictionId === predictionId) return true
  return asStringArray(recommendation.supportingPredictions).includes(predictionId)
}

function recommendationMatchesRiskAssessment(
  recommendation: Recommendation,
  riskAssessmentId: string,
  relations: ProblemRelations,
): boolean {
  if (!sameAsset(recommendation, relations)) return false
  if (recommendation.riskAssessmentId === riskAssessmentId) return true
  return asStringArray(recommendation.supportingRiskAssessments).includes(riskAssessmentId)
}

function pickBest(candidates: Recommendation[]): Recommendation | undefined {
  if (candidates.length === 0) return undefined
  return [...candidates].sort((a, b) => getRecommendationScore(b) - getRecommendationScore(a))[0]
}

interface MatchTier {
  tier: number
  candidates: Recommendation[]
}

/**
 * Resolve the best related recommendation for an operational problem using
 * explicit dataset relationships (alert/incident/asset/prediction/risk).
 */
export function findBestRecommendation(
  problem: OperationalProblem,
  recommendations: Recommendation[],
): Recommendation | undefined {
  const relations = extractProblemRelations(problem)
  const actionable = recommendations.filter(isActionableRecommendation)

  if (actionable.length === 0) return undefined

  const tiers: MatchTier[] = []

  if (relations.alertId) {
    tiers.push({
      tier: 1,
      candidates: actionable.filter((recommendation) =>
        recommendationMatchesAlert(recommendation, relations.alertId!, relations),
      ),
    })
  }

  if (relations.supportingRecommendationIds && relations.supportingRecommendationIds.length > 0) {
    tiers.push({
      tier: 1,
      candidates: actionable.filter((recommendation) =>
        relations.supportingRecommendationIds!.includes(recommendation.id),
      ),
    })
  }

  if (relations.incidentId) {
    tiers.push({
      tier: 2,
      candidates: actionable.filter(
        (recommendation) =>
          recommendation.incidentId === relations.incidentId &&
          recommendation.assetId === relations.assetId &&
          recommendation.assetType === relations.assetType,
      ),
    })
  }

  if (relations.predictionId) {
    tiers.push({
      tier: 4,
      candidates: actionable.filter((recommendation) =>
        recommendationMatchesPrediction(recommendation, relations.predictionId!, relations),
      ),
    })
  }

  if (relations.riskAssessmentId) {
    tiers.push({
      tier: 5,
      candidates: actionable.filter((recommendation) =>
        recommendationMatchesRiskAssessment(recommendation, relations.riskAssessmentId!, relations),
      ),
    })
  }

  tiers.push({
    tier: 6,
    candidates: actionable.filter(
      (recommendation) =>
        recommendation.assetId === relations.assetId &&
        recommendation.assetType === relations.assetType,
    ),
  })

  tiers.sort((a, b) => a.tier - b.tier)

  for (const { candidates } of tiers) {
    const best = pickBest(candidates)
    if (best) return best
  }

  return undefined
}

export function findRelatedRecommendationId(
  problem: OperationalProblem,
  recommendations: Recommendation[],
): string | undefined {
  return findBestRecommendation(problem, recommendations)?.id
}
