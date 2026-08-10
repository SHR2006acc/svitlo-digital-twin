import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { aiService } from '@/services/aiService'
import { useSimulationStore } from '@/store/useSimulationStore'
import { selectAiCommanderData } from './aiCommanderSelectors'
import type { EnrichedDecisionHistoryItem, EnrichedReasoningPlaybook, EnrichedResponsePlan } from './aiCommanderTypes'

export function useAiCommanderData() {
  const [selectedRecommendationId, setSelectedRecommendationId] = useState<string | null>(null)
  
  const { 
    activeScenarioId, 
    setActiveScenarioId, 
    simulationTime, 
    isPaused, 
    togglePause, 
    speedMultiplier, 
    setSpeedMultiplier, 
    resetSimulation,
    advanceTick
  } = useSimulationStore()

  // Queries
  const recommendationsQuery = useQuery({
    queryKey: queryKeys.ai.recommendations(),
    queryFn: () => aiService.getRecommendations(),
  })

  const responsePlansQuery = useQuery({
    queryKey: queryKeys.ai.responsePlans(),
    queryFn: () => aiService.getResponsePlans(),
  })

  const playbooksQuery = useQuery({
    queryKey: queryKeys.ai.reasoningPlaybooks(),
    queryFn: () => aiService.getReasoningPlaybooks(),
  })

  const historyQuery = useQuery({
    queryKey: queryKeys.ai.decisionHistory(),
    queryFn: () => aiService.getDecisionHistory(),
  })

  const scenariosQuery = useQuery({
    queryKey: queryKeys.ai.simulationScenarios(),
    queryFn: () => aiService.getSimulationScenarios(),
  })

  const isLoading =
    recommendationsQuery.isLoading ||
    responsePlansQuery.isLoading ||
    playbooksQuery.isLoading ||
    historyQuery.isLoading ||
    scenariosQuery.isLoading

  const isError =
    recommendationsQuery.isError ||
    responsePlansQuery.isError ||
    playbooksQuery.isError ||
    historyQuery.isError ||
    scenariosQuery.isError

  const data = useMemo(
    () =>
      selectAiCommanderData({
        recommendations: recommendationsQuery.data ?? [],
        responsePlans: (responsePlansQuery.data as EnrichedResponsePlan[]) ?? [],
        playbooks: (playbooksQuery.data as EnrichedReasoningPlaybook[]) ?? [],
        history: (historyQuery.data as EnrichedDecisionHistoryItem[]) ?? [],
        scenarios: scenariosQuery.data ?? [],
        selectedRecommendationId,
        activeScenarioId,
        simulationTime
      }),
    [
      recommendationsQuery.data,
      responsePlansQuery.data,
      playbooksQuery.data,
      historyQuery.data,
      scenariosQuery.data,
      selectedRecommendationId,
      activeScenarioId,
      simulationTime
    ],
  )

  const refetch = () => {
    recommendationsQuery.refetch()
    responsePlansQuery.refetch()
    playbooksQuery.refetch()
    historyQuery.refetch()
    scenariosQuery.refetch()
  }

  // Actions
  const handleSelectRecommendation = (id: string) => setSelectedRecommendationId(id)
  
  const handleSelectScenario = (id: string | null) => {
    setActiveScenarioId(id)
  }

  return {
    isLoading,
    isError,
    refetch,
    ...data,
    selectedRecommendationId,
    handleSelectRecommendation,
    // Simulation state/actions
    simulation: {
      activeScenarioId,
      simulationTime,
      isPaused,
      speedMultiplier,
      togglePause,
      setSpeedMultiplier,
      resetSimulation,
      advanceTick,
      handleSelectScenario
    }
  }
}
