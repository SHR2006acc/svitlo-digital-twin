import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import {
  AiSummary,
  AlertSummary,
  DashboardGreeting,
  EnergyOverview,
  ForecastSummary,
  KpiGrid,
  MissionSummary,
  OperationalSnapshot,
  QuickActions,
} from '@/components/dashboard'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useDashboardData } from '@/features/dashboard/useDashboardData'

export default function HomePage() {
  const {
    isLoading,
    isError,
    refetch,
    kpis,
    timelinePoints,
    topAlerts,
    topRecommendation,
    activeMissions,
    forecasts,
    nationalOverview,
    infrastructureOverview,
    energyOverview,
    operationsOverview,
    populationOverview,
    aiOverview,
  } = useDashboardData()

  if (isLoading) {
    return (
      <AppShell pageTitle="Home">
        <PageContainer>
          <div className="space-y-6">
            <Skeleton className="h-32 w-full" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-36 w-full" />
              ))}
            </div>
            <Skeleton className="h-44 w-full" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Skeleton className="h-80 lg:col-span-2 w-full" />
              <Skeleton className="h-80 w-full" />
            </div>
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  if (isError) {
    return (
      <AppShell pageTitle="Home">
        <PageContainer>
          <div className="py-12">
            <ErrorState
              message="Unable to connect to operational telemetry and analytics services."
              onRetry={refetch}
            />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  const nm = nationalOverview?.metrics as Record<string, number> | undefined
  const em = energyOverview?.metrics as Record<string, number> | undefined

  return (
    <AppShell pageTitle="Home">
      <PageContainer>
        <div className="space-y-6">
          {/* 1. Executive Greeting / National Readiness */}
          <DashboardGreeting
            nationalReadiness={nm?.nationalInfrastructureHealth ?? 76.7}
            nationalRiskLevel={nm?.gridDisruptionRiskScore ?? 37.5}
            gridStability={em?.gridStability ?? 86.4}
            status={nationalOverview?.status ?? 'Watch'}
          />

          {/* 2. Executive KPI Cards (6 cards) */}
          <KpiGrid kpis={kpis} />

          {/* 3. AI Situation Summary */}
          <AiSummary
            recommendation={topRecommendation}
            aiConfidence={
              typeof aiOverview?.metrics === 'object' && aiOverview?.metrics !== null
                ? (aiOverview.metrics as Record<string, number>).overallAiConfidence ?? 90.3
                : 90.3
            }
          />

          {/* 4 & 5. Energy Overview & Critical Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <EnergyOverview
                timelinePoints={timelinePoints}
                metrics={
                  em as unknown as {
                    energyProducedMWh?: number
                    energyRestoredMWh?: number
                    energyLostMWh?: number
                    gridStability?: number
                  }
                }
                status={energyOverview?.status}
                trend={energyOverview?.trend}
                change24Hours={energyOverview?.change24Hours}
              />
            </div>
            <div>
              <AlertSummary alerts={topAlerts} />
            </div>
          </div>

          {/* 6, 7 & 8. Forecast Summary, Mission Summary, Operational Snapshot */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ForecastSummary forecasts={forecasts} />
            <MissionSummary
              activeMissions={activeMissions}
              operationsMetrics={operationsOverview?.metrics as Record<string, number> | undefined}
            />
            <OperationalSnapshot
              nationalOverview={nationalOverview}
              infrastructureOverview={infrastructureOverview}
              populationOverview={populationOverview}
              aiOverview={aiOverview}
            />
          </div>

          {/* 9. Quick Actions */}
          <QuickActions />
        </div>
      </PageContainer>
    </AppShell>
  )
}
