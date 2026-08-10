import type { 
  Recommendation, 
  SimulationScenario 
} from '@/types/ai'
import type { 
  AiCommanderData, 
  EnrichedDecisionHistoryItem, 
  EnrichedReasoningPlaybook, 
  EnrichedResponsePlan 
} from './aiCommanderTypes'

export function selectAiCommanderData(input: {
  recommendations: Recommendation[]
  responsePlans: EnrichedResponsePlan[]
  playbooks: EnrichedReasoningPlaybook[]
  history: EnrichedDecisionHistoryItem[]
  scenarios: SimulationScenario[]
  selectedRecommendationId: string | null
  activeScenarioId: string | null
  simulationTime?: string
}): AiCommanderData {
  const { 
    recommendations, 
    responsePlans, 
    playbooks, 
    history, 
    scenarios, 
    selectedRecommendationId,
    activeScenarioId,
    simulationTime
  } = input

  // 1. Find the selected recommendation or default to the first "Pending" or first in list
  const selectedRecommendation = selectedRecommendationId 
    ? recommendations.find(r => r.id === selectedRecommendationId)
    : recommendations.find(r => r.status?.toLowerCase().includes('pending')) ?? recommendations[0]

  // 2. Find the associated response plan
  // In JSON, recommendations link to responsePlans via recommendation.responsePlanId 
  // OR responsePlans link to recommendations via responsePlan.recommendationId
  let responsePlan = responsePlans.find(p => p.recommendationId === selectedRecommendation?.id)
  if (!responsePlan && selectedRecommendation?.responsePlanId) {
    responsePlan = responsePlans.find(p => p.id === selectedRecommendation.responsePlanId)
  }

  // 3. Find the reasoning playbook
  // Recommendation has reasoningPlaybookId
  const reasoningPlaybook = playbooks.find(pb => pb.id === selectedRecommendation?.reasoningPlaybookId)

  // 4. Filter and sort history
  const sortedHistory = [...history]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10)

  // 5. Active scenario
  const activeScenario = scenarios.find(s => s.id === activeScenarioId)

  // 6. Header
  const header = {
    activeScenariosCount: scenarios.filter(s => s.status?.toLowerCase() === 'running').length,
    pendingDecisionsCount: recommendations.filter(r => r.status?.toLowerCase().includes('pending')).length,
    systemConfidence: selectedRecommendation?.overallConfidence ?? 0,
    lastSimulationTick: simulationTime
  }

  return {
    header,
    selectedRecommendation,
    responsePlan,
    reasoningPlaybook,
    decisionHistory: sortedHistory,
    scenarios,
    activeScenario
  }
}
