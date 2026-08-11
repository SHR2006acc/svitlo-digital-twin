import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useReportsData } from '@/features/reports/useReportsData'
import {
  ReportsHeader,
  ReportCategoryOverview,
  IncidentReportsList,
  MissionReportsList,
  AiDecisionReportsList,
  ExecutiveBriefingsList,
} from '@/components/reports'

export default function ReportsPage() {
  const {
    isLoading,
    isError,
    refetch,
    reportMetadata,
    incidentReports,
    missionReports,
    aiDecisionReports,
    executiveBriefings,
    totalReports,
  } = useReportsData()

  if (isLoading) {
    return (
      <AppShell pageTitle="Reports">
        <PageContainer>
          <div className="space-y-6">
            <Skeleton className="h-20" />
            <Skeleton className="h-32" />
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
      <AppShell pageTitle="Reports">
        <PageContainer>
          <div className="py-12">
            <ErrorState
              message="Unable to load reports data (incident reports, mission reports, AI decision reports, executive briefings)."
              onRetry={refetch}
            />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="Reports">
      <PageContainer>
        <div className="space-y-6">
          {/* Header */}
          <ReportsHeader 
            totalReports={totalReports} 
            lastUpdate={reportMetadata?.lastUpdated} 
          />

          {/* Report Category Overview */}
          <ReportCategoryOverview reportMetadata={reportMetadata} />

          {/* Reports Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Incident Reports */}
            <IncidentReportsList reports={incidentReports} />

            {/* Mission Reports */}
            <MissionReportsList reports={missionReports} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* AI Decision Reports */}
            <AiDecisionReportsList reports={aiDecisionReports} />

            {/* Executive Briefings */}
            <ExecutiveBriefingsList reports={executiveBriefings} />
          </div>
        </div>
      </PageContainer>
    </AppShell>
  )
}
