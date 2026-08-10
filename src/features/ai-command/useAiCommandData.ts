import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { aiService } from '@/services/aiService'
import { selectAiCommandData } from './aiCommandSelectors'

export function useAiCommandData() {
  const modelsQuery = useQuery({
    queryKey: queryKeys.ai.models(),
    queryFn: () => aiService.getModels(),
  })

  const insightsQuery = useQuery({
    queryKey: queryKeys.ai.executiveInsights(),
    queryFn: () => aiService.getExecutiveInsights(),
  })

  const recommendationsQuery = useQuery({
    queryKey: queryKeys.ai.recommendations(),
    queryFn: () => aiService.getRecommendations(),
  })

  const risksQuery = useQuery({
    queryKey: queryKeys.ai.riskAssessments(),
    queryFn: () => aiService.getRiskAssessments(),
  })

  const predictionsQuery = useQuery({
    queryKey: queryKeys.ai.predictions(),
    queryFn: () => aiService.getPredictions(),
  })

  const scenariosQuery = useQuery({
    queryKey: queryKeys.ai.simulationScenarios(),
    queryFn: () => aiService.getSimulationScenarios(),
  })

  const isLoading =
    modelsQuery.isLoading ||
    insightsQuery.isLoading ||
    recommendationsQuery.isLoading ||
    risksQuery.isLoading ||
    predictionsQuery.isLoading ||
    scenariosQuery.isLoading

  const isError =
    modelsQuery.isError ||
    insightsQuery.isError ||
    recommendationsQuery.isError ||
    risksQuery.isError ||
    predictionsQuery.isError ||
    scenariosQuery.isError

  const data = useMemo(
    () =>
      selectAiCommandData({
        models: modelsQuery.data,
        insights: insightsQuery.data,
        recommendations: recommendationsQuery.data,
        risks: risksQuery.data,
        predictions: predictionsQuery.data,
        scenarios: scenariosQuery.data,
      }),
    [
      modelsQuery.data,
      insightsQuery.data,
      recommendationsQuery.data,
      risksQuery.data,
      predictionsQuery.data,
      scenariosQuery.data,
    ],
  )

  const refetch = () => {
    modelsQuery.refetch()
    insightsQuery.refetch()
    recommendationsQuery.refetch()
    risksQuery.refetch()
    predictionsQuery.refetch()
    scenariosQuery.refetch()
  }

  return {
    isLoading,
    isError,
    refetch,
    ...data,
  }
}
