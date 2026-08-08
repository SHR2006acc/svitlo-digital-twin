import aiDecisionReportsData from '../../mock-data/08-reports/ai-decision-reports.json'
import dailyOperationalReportsData from '../../mock-data/08-reports/daily-operational-reports.json'
import executiveBriefingsData from '../../mock-data/08-reports/executive-briefings.json'
import forecastReportsData from '../../mock-data/08-reports/forecast-reports.json'
import incidentReportsData from '../../mock-data/08-reports/incident-reports.json'
import infrastructureReportsData from '../../mock-data/08-reports/infrastructure-reports.json'
import missionReportsData from '../../mock-data/08-reports/mission-reports.json'
import recoveryReportsData from '../../mock-data/08-reports/recovery-reports.json'
import reportMetadataData from '../../mock-data/08-reports/report-metadata.json'

import type {
  AiDecisionReport,
  DailyOperationalReport,
  ExecutiveBriefingReport,
  ForecastReport,
  IncidentReport,
  InfrastructureReport,
  MissionReport,
  RecoveryReport,
  ReportMetadata,
} from '@/types/reports'

export const reportService = {
  async getReportMetadata(): Promise<ReportMetadata> {
    return reportMetadataData as ReportMetadata
  },

  async getExecutiveBriefings(): Promise<ExecutiveBriefingReport[]> {
    return executiveBriefingsData as ExecutiveBriefingReport[]
  },

  async getDailyOperationalReports(): Promise<DailyOperationalReport[]> {
    return dailyOperationalReportsData as DailyOperationalReport[]
  },

  async getIncidentReports(): Promise<IncidentReport[]> {
    return incidentReportsData as IncidentReport[]
  },

  async getMissionReports(): Promise<MissionReport[]> {
    return missionReportsData as MissionReport[]
  },

  async getInfrastructureReports(): Promise<InfrastructureReport[]> {
    return infrastructureReportsData as InfrastructureReport[]
  },

  async getRecoveryReports(): Promise<RecoveryReport[]> {
    return recoveryReportsData as RecoveryReport[]
  },

  async getForecastReports(): Promise<ForecastReport[]> {
    return forecastReportsData as ForecastReport[]
  },

  async getAiDecisionReports(): Promise<AiDecisionReport[]> {
    return aiDecisionReportsData as AiDecisionReport[]
  },
}
