import aiModelsData from '../../mock-data/06-ai/ai-models.json'
import decisionHistoryData from '../../mock-data/06-ai/decision-history.json'
import executiveInsightsData from '../../mock-data/06-ai/executive-insights.json'
import modelPerformanceData from '../../mock-data/06-ai/model-performance.json'
import predictionsData from '../../mock-data/06-ai/predictions.json'
import reasoningPlaybooksData from '../../mock-data/06-ai/reasoning-playbooks.json'
import recommendationsData from '../../mock-data/06-ai/recommendations.json'
import responsePlansData from '../../mock-data/06-ai/response-plans.json'
import riskAssessmentsData from '../../mock-data/06-ai/risk-assessments.json'
import simulationScenariosData from '../../mock-data/06-ai/simulation-scenarios.json'

import type {
  AiModel,
  DecisionHistoryItem,
  ExecutiveInsight,
  ModelPerformance,
  Prediction,
  ReasoningPlaybook,
  Recommendation,
  ResponsePlan,
  RiskAssessment,
  SimulationScenario,
} from '@/types/ai'

export const aiService = {
  async getModels(): Promise<AiModel[]> {
    return aiModelsData as AiModel[]
  },

  async getDecisionHistory(): Promise<DecisionHistoryItem[]> {
    return decisionHistoryData as DecisionHistoryItem[]
  },

  async getExecutiveInsights(): Promise<ExecutiveInsight[]> {
    return executiveInsightsData as ExecutiveInsight[]
  },

  async getModelPerformance(): Promise<ModelPerformance[]> {
    return modelPerformanceData as ModelPerformance[]
  },

  async getPredictions(): Promise<Prediction[]> {
    return predictionsData as Prediction[]
  },

  async getReasoningPlaybooks(): Promise<ReasoningPlaybook[]> {
    return reasoningPlaybooksData as ReasoningPlaybook[]
  },

  async getRecommendations(): Promise<Recommendation[]> {
    return recommendationsData as Recommendation[]
  },

  async getRecommendationById(id: string): Promise<Recommendation | undefined> {
    const list = await this.getRecommendations()
    return list.find((item) => item.id === id)
  },

  async getResponsePlans(): Promise<ResponsePlan[]> {
    return responsePlansData as ResponsePlan[]
  },

  async getRiskAssessments(): Promise<RiskAssessment[]> {
    return riskAssessmentsData as RiskAssessment[]
  },

  async getSimulationScenarios(): Promise<SimulationScenario[]> {
    return simulationScenariosData as SimulationScenario[]
  },
}
