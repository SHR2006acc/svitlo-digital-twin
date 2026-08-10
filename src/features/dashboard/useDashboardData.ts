import { useQuery } from '@tanstack/react-query'
import { aiService } from '@/services/aiService'
import { alertService } from '@/services/alertService'
import { analyticsService } from '@/services/analyticsService'
import { missionService } from '@/services/missionService'
import { queryKeys } from '@/constants/queryKeys'
import {
  selectActiveMissions,
  selectEnrichedAlerts,
  selectExecutiveKpis,
  selectTimelinePoints,
  selectTopForecasts,
  selectTopRecommendation,
} from './dashboardSelectors'

export function useDashboardData() {
  const execQuery = useQuery({
    queryKey: queryKeys.analytics.executiveDashboard(),
    queryFn: () => analyticsService.getExecutiveDashboard(),
  })

  const timelineQuery = useQuery({
    queryKey: queryKeys.analytics.timeline(),
    queryFn: () => analyticsService.getTimelineAnalytics(),
  })

  const forecastQuery = useQuery({
    queryKey: queryKeys.analytics.forecast(),
    queryFn: () => analyticsService.getForecastAnalytics(),
  })

  const alertsQuery = useQuery({
    queryKey: queryKeys.alerts.list(),
    queryFn: () => alertService.getAlerts(),
  })

  const alertTypesQuery = useQuery({
    queryKey: queryKeys.alerts.types(),
    queryFn: () => alertService.getAlertTypes(),
  })

  const incidentsQuery = useQuery({
    queryKey: queryKeys.alerts.incidents(),
    queryFn: () => alertService.getIncidents(),
  })

  const aiQuery = useQuery({
    queryKey: queryKeys.ai.recommendations(),
    queryFn: () => aiService.getRecommendations(),
  })

  const aiInsightsQuery = useQuery({
    queryKey: queryKeys.ai.executiveInsights(),
    queryFn: () => aiService.getExecutiveInsights(),
  })

  const missionsQuery = useQuery({
    queryKey: queryKeys.missions.list(),
    queryFn: () => missionService.getMissions(),
  })

  const isLoading =
    execQuery.isLoading ||
    timelineQuery.isLoading ||
    forecastQuery.isLoading ||
    alertsQuery.isLoading ||
    alertTypesQuery.isLoading ||
    aiQuery.isLoading ||
    missionsQuery.isLoading

  const isError =
    execQuery.isError ||
    timelineQuery.isError ||
    forecastQuery.isError ||
    alertsQuery.isError ||
    aiQuery.isError ||
    missionsQuery.isError

  const kpis = selectExecutiveKpis(execQuery.data, incidentsQuery.data)
  const timelinePoints = selectTimelinePoints(timelineQuery.data)
  const topAlerts = selectEnrichedAlerts(alertsQuery.data, alertTypesQuery.data, 4)
  const topRecommendation = selectTopRecommendation(aiQuery.data)
  const activeMissions = selectActiveMissions(missionsQuery.data, 3)
  const forecasts = selectTopForecasts(forecastQuery.data, 3)
  const sections = execQuery.data?.sections || []

  return {
    isLoading,
    isError,
    refetch: () => {
      execQuery.refetch()
      timelineQuery.refetch()
      forecastQuery.refetch()
      alertsQuery.refetch()
      alertTypesQuery.refetch()
      incidentsQuery.refetch()
      aiQuery.refetch()
      aiInsightsQuery.refetch()
      missionsQuery.refetch()
    },
    kpis,
    timelinePoints,
    topAlerts,
    topRecommendation,
    activeMissions,
    forecasts,
    topInsight: aiInsightsQuery.data?.[0],
    nationalOverview: sections.find((s) => s.id === 'EXS-001'),
    infrastructureOverview: sections.find((s) => s.id === 'EXS-002'),
    energyOverview: sections.find((s) => s.id === 'EXS-003'),
    operationsOverview: sections.find((s) => s.id === 'EXS-004'),
    missionOverview: sections.find((s) => s.id === 'EXS-005'),
    resourceOverview: sections.find((s) => s.id === 'EXS-006'),
    populationOverview: sections.find((s) => s.id === 'EXS-007'),
    aiOverview: sections.find((s) => s.id === 'EXS-008'),
  }
}
