import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { analyticsService } from '@/services/analyticsService'

export function useAnalyticsData() {
  // Queries
  const dashboardKpisQuery = useQuery({
    queryKey: queryKeys.analytics.dashboardKpis(),
    queryFn: () => analyticsService.getDashboardKpis(),
  })

  const timelineAnalyticsQuery = useQuery({
    queryKey: queryKeys.analytics.timeline(),
    queryFn: () => analyticsService.getTimelineAnalytics(),
  })

  const forecastAnalyticsQuery = useQuery({
    queryKey: queryKeys.analytics.forecast(),
    queryFn: () => analyticsService.getForecastAnalytics(),
  })

  const infrastructureAnalyticsQuery = useQuery({
    queryKey: queryKeys.analytics.infrastructure(),
    queryFn: () => analyticsService.getInfrastructureAnalytics(),
  })

  const missionAnalyticsQuery = useQuery({
    queryKey: queryKeys.analytics.mission(),
    queryFn: () => analyticsService.getMissionAnalytics(),
  })

  const cityAnalyticsQuery = useQuery({
    queryKey: queryKeys.analytics.city(),
    queryFn: () => analyticsService.getCityAnalytics(),
  })

  const resourceAnalyticsQuery = useQuery({
    queryKey: queryKeys.analytics.resource(),
    queryFn: () => analyticsService.getResourceAnalytics(),
  })

  const isLoading = 
    dashboardKpisQuery.isLoading || 
    timelineAnalyticsQuery.isLoading || 
    forecastAnalyticsQuery.isLoading ||
    infrastructureAnalyticsQuery.isLoading ||
    missionAnalyticsQuery.isLoading ||
    cityAnalyticsQuery.isLoading ||
    resourceAnalyticsQuery.isLoading

  const isError = 
    dashboardKpisQuery.isError || 
    timelineAnalyticsQuery.isError || 
    forecastAnalyticsQuery.isError ||
    infrastructureAnalyticsQuery.isError ||
    missionAnalyticsQuery.isError ||
    cityAnalyticsQuery.isError ||
    resourceAnalyticsQuery.isError

  const data = useMemo(() => {
    const dashboardKpis = dashboardKpisQuery.data ?? []
    const timelineAnalytics = timelineAnalyticsQuery.data ?? []
    const forecastAnalytics = forecastAnalyticsQuery.data ?? []
    const infrastructureAnalytics = infrastructureAnalyticsQuery.data ?? []
    const missionAnalytics = missionAnalyticsQuery.data ?? []
    const cityAnalytics = cityAnalyticsQuery.data ?? []
    const resourceAnalytics = resourceAnalyticsQuery.data ?? []

    // Get primary infrastructure health timeline
    const infrastructureTimeline = timelineAnalytics.find(
      t => t.metric === 'Infrastructure Health' && t.timeRange === 'Last 6 Hours'
    )

    // Get primary infrastructure forecast
    const infrastructureForecast = forecastAnalytics.find(
      f => f.forecastMetric === 'Infrastructure Health' && f.forecastPeriod === 'Next 6 Hours'
    )

    // Calculate aggregate KPIs
    const overallHealth = dashboardKpis.find(k => k.title === 'National Infrastructure Health')
    const totalAssets = infrastructureAnalytics.reduce((sum, item) => sum + item.totalAssets, 0)
    const totalOperational = infrastructureAnalytics.reduce((sum, item) => sum + item.operationalAssets, 0)
    const totalMissions = missionAnalytics.reduce((sum, item) => sum + item.totalMissions, 0)
    const activeMissions = missionAnalytics.reduce((sum, item) => sum + item.activeMissions, 0)
    const totalResources = resourceAnalytics.reduce((sum, item) => sum + item.totalResources, 0)
    const availableResources = resourceAnalytics.reduce((sum, item) => sum + item.availableResources, 0)

    return {
      dashboardKpis,
      timelineAnalytics,
      forecastAnalytics,
      infrastructureAnalytics,
      missionAnalytics,
      cityAnalytics,
      resourceAnalytics,
      infrastructureTimeline,
      infrastructureForecast,
      aggregateKpis: {
        overallHealth,
        totalAssets,
        totalOperational,
        totalMissions,
        activeMissions,
        totalResources,
        availableResources,
      },
    }
  }, [
    dashboardKpisQuery.data,
    timelineAnalyticsQuery.data,
    forecastAnalyticsQuery.data,
    infrastructureAnalyticsQuery.data,
    missionAnalyticsQuery.data,
    cityAnalyticsQuery.data,
    resourceAnalyticsQuery.data,
  ])

  const refetch = () => {
    dashboardKpisQuery.refetch()
    timelineAnalyticsQuery.refetch()
    forecastAnalyticsQuery.refetch()
    infrastructureAnalyticsQuery.refetch()
    missionAnalyticsQuery.refetch()
    cityAnalyticsQuery.refetch()
    resourceAnalyticsQuery.refetch()
  }

  return {
    isLoading,
    isError,
    refetch,
    ...data,
  }
}
