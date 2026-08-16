import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { alertService } from '@/services/alertService'
import { aiService } from '@/services/aiService'
import { detectOperationalProblems, findRelatedRecommendation } from './problemDetection'
import { selectTopRisks, selectTopPredictions } from './aiCommandSelectors'

export function useOperationalProblems() {
  const alertsQuery = useQuery({
    queryKey: queryKeys.alerts.list(),
    queryFn: () => alertService.getAlerts(),
  })

  const incidentsQuery = useQuery({
    queryKey: queryKeys.alerts.incidents(),
    queryFn: () => alertService.getIncidents(),
  })

  const risksQuery = useQuery({
    queryKey: queryKeys.ai.riskAssessments(),
    queryFn: () => aiService.getRiskAssessments(),
  })

  const predictionsQuery = useQuery({
    queryKey: queryKeys.ai.predictions(),
    queryFn: () => aiService.getPredictions(),
  })

  const insightsQuery = useQuery({
    queryKey: queryKeys.ai.executiveInsights(),
    queryFn: () => aiService.getExecutiveInsights(),
  })

  const recommendationsQuery = useQuery({
    queryKey: queryKeys.ai.recommendations(),
    queryFn: () => aiService.getRecommendations(),
  })

  const isLoading =
    alertsQuery.isLoading ||
    incidentsQuery.isLoading ||
    risksQuery.isLoading ||
    predictionsQuery.isLoading ||
    insightsQuery.isLoading

  const isError =
    alertsQuery.isError ||
    incidentsQuery.isError ||
    risksQuery.isError ||
    predictionsQuery.isError ||
    insightsQuery.isError

  const problems = useMemo(() => {
    const risks = selectTopRisks(risksQuery.data)
    const predictions = selectTopPredictions(predictionsQuery.data)
    const allRecommendations = recommendationsQuery.data ?? []

    const detectedProblems = detectOperationalProblems({
      alerts: alertsQuery.data,
      incidents: incidentsQuery.data,
      risks,
      predictions,
      insights: insightsQuery.data,
    })

    // Link problems to related recommendations
    return detectedProblems.map((problem) => ({
      ...problem,
      relatedRecommendationId: findRelatedRecommendation(problem, allRecommendations),
    }))
  }, [
    alertsQuery.data,
    incidentsQuery.data,
    risksQuery.data,
    predictionsQuery.data,
    insightsQuery.data,
    recommendationsQuery.data,
  ])

  const refetch = () => {
    alertsQuery.refetch()
    incidentsQuery.refetch()
    risksQuery.refetch()
    predictionsQuery.refetch()
    insightsQuery.refetch()
    recommendationsQuery.refetch()
  }

  return {
    problems,
    isLoading,
    isError,
    refetch,
    recommendations: recommendationsQuery.data ?? [],
  }
}

export type { OperationalProblem } from './aiCommandTypes'
