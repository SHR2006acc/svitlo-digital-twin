import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { reportService } from '@/services/reportService'

export function useReportsData() {
  // Queries
  const reportMetadataQuery = useQuery({
    queryKey: queryKeys.reports.metadata(),
    queryFn: () => reportService.getReportMetadata(),
  })

  const executiveBriefingsQuery = useQuery({
    queryKey: queryKeys.reports.executiveBriefings(),
    queryFn: () => reportService.getExecutiveBriefings(),
  })

  const dailyOperationalReportsQuery = useQuery({
    queryKey: queryKeys.reports.dailyOperational(),
    queryFn: () => reportService.getDailyOperationalReports(),
  })

  const incidentReportsQuery = useQuery({
    queryKey: queryKeys.reports.incident(),
    queryFn: () => reportService.getIncidentReports(),
  })

  const missionReportsQuery = useQuery({
    queryKey: queryKeys.reports.mission(),
    queryFn: () => reportService.getMissionReports(),
  })

  const infrastructureReportsQuery = useQuery({
    queryKey: queryKeys.reports.infrastructure(),
    queryFn: () => reportService.getInfrastructureReports(),
  })

  const recoveryReportsQuery = useQuery({
    queryKey: queryKeys.reports.recovery(),
    queryFn: () => reportService.getRecoveryReports(),
  })

  const forecastReportsQuery = useQuery({
    queryKey: queryKeys.reports.forecast(),
    queryFn: () => reportService.getForecastReports(),
  })

  const aiDecisionReportsQuery = useQuery({
    queryKey: queryKeys.reports.aiDecision(),
    queryFn: () => reportService.getAiDecisionReports(),
  })

  const isLoading = 
    reportMetadataQuery.isLoading || 
    executiveBriefingsQuery.isLoading || 
    dailyOperationalReportsQuery.isLoading ||
    incidentReportsQuery.isLoading ||
    missionReportsQuery.isLoading ||
    infrastructureReportsQuery.isLoading ||
    recoveryReportsQuery.isLoading ||
    forecastReportsQuery.isLoading ||
    aiDecisionReportsQuery.isLoading

  const isError = 
    reportMetadataQuery.isError || 
    executiveBriefingsQuery.isError || 
    dailyOperationalReportsQuery.isError ||
    incidentReportsQuery.isError ||
    missionReportsQuery.isError ||
    infrastructureReportsQuery.isError ||
    recoveryReportsQuery.isError ||
    forecastReportsQuery.isError ||
    aiDecisionReportsQuery.isError

  const data = useMemo(() => {
    const reportMetadata = reportMetadataQuery.data
    const executiveBriefings = executiveBriefingsQuery.data ?? []
    const dailyOperationalReports = dailyOperationalReportsQuery.data ?? []
    const incidentReports = incidentReportsQuery.data ?? []
    const missionReports = missionReportsQuery.data ?? []
    const infrastructureReports = infrastructureReportsQuery.data ?? []
    const recoveryReports = recoveryReportsQuery.data ?? []
    const forecastReports = forecastReportsQuery.data ?? []
    const aiDecisionReports = aiDecisionReportsQuery.data ?? []

    // Calculate total report counts
    const totalReports = 
      executiveBriefings.length +
      dailyOperationalReports.length +
      incidentReports.length +
      missionReports.length +
      infrastructureReports.length +
      recoveryReports.length +
      forecastReports.length +
      aiDecisionReports.length

    return {
      reportMetadata,
      executiveBriefings,
      dailyOperationalReports,
      incidentReports,
      missionReports,
      infrastructureReports,
      recoveryReports,
      forecastReports,
      aiDecisionReports,
      totalReports,
    }
  }, [
    reportMetadataQuery.data,
    executiveBriefingsQuery.data,
    dailyOperationalReportsQuery.data,
    incidentReportsQuery.data,
    missionReportsQuery.data,
    infrastructureReportsQuery.data,
    recoveryReportsQuery.data,
    forecastReportsQuery.data,
    aiDecisionReportsQuery.data,
  ])

  const refetch = () => {
    reportMetadataQuery.refetch()
    executiveBriefingsQuery.refetch()
    dailyOperationalReportsQuery.refetch()
    incidentReportsQuery.refetch()
    missionReportsQuery.refetch()
    infrastructureReportsQuery.refetch()
    recoveryReportsQuery.refetch()
    forecastReportsQuery.refetch()
    aiDecisionReportsQuery.refetch()
  }

  return {
    isLoading,
    isError,
    refetch,
    ...data,
  }
}
