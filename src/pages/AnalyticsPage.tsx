import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAnalyticsData } from '@/features/analytics/useAnalyticsData'
import {
  AnalyticsHeader,
  AnalyticsKPIs,
  TimelineChart,
  InfrastructureAnalytics,
  MissionAnalytics,
  CityAnalytics,
  ForecastAnalytics,
} from '@/components/analytics'

export default function AnalyticsPage() {
  const {
    isLoading,
    isError,
    refetch,
    dashboardKpis,
    infrastructureTimeline,
    infrastructureAnalytics,
    missionAnalytics,
    cityAnalytics,
    forecastAnalytics,
  } = useAnalyticsData()

  if (isLoading) {
    return (
      <AppShell pageTitle="Analytics">
        <PageContainer>
          <div className="space-y-6">
            <Skeleton className="h-20" />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Skeleton className="h-80" />
              <Skeleton className="h-80" />
            </div>
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  if (isError) {
    return (
      <AppShell pageTitle="Analytics">
        <PageContainer>
          <div className="py-12">
            <ErrorState
              message="Unable to load analytics data (KPIs, timeline, forecasts, infrastructure, missions, cities)."
              onRetry={refetch}
            />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="Analytics">
      <PageContainer>
        <div className="space-y-6">
          {/* Header */}
          <AnalyticsHeader />

          {/* KPI Cards */}
          <AnalyticsKPIs kpis={dashboardKpis} />

          {/* Timeline Chart */}
          <TimelineChart data={infrastructureTimeline ?? null} />

          {/* Analytics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Infrastructure Analytics */}
            <InfrastructureAnalytics data={infrastructureAnalytics} />

            {/* Mission Analytics */}
            <MissionAnalytics data={missionAnalytics} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* City Analytics */}
            <CityAnalytics data={cityAnalytics} />

            {/* Forecast Analytics */}
            <ForecastAnalytics data={forecastAnalytics} />
          </div>
        </div>
      </PageContainer>
    </AppShell>
  )
}
