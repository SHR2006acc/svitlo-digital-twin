import aiAnalyticsData from '../../mock-data/07-analytics/ai-analytics.json'
import cityAnalyticsData from '../../mock-data/07-analytics/city-analytics.json'
import dashboardKpisData from '../../mock-data/07-analytics/dashboard-kpis.json'
import executiveDashboardData from '../../mock-data/07-analytics/executive-dashboard.json'
import forecastAnalyticsData from '../../mock-data/07-analytics/forecast-analytics.json'
import infrastructureAnalyticsData from '../../mock-data/07-analytics/infrastructure-analytics.json'
import missionAnalyticsData from '../../mock-data/07-analytics/mission-analytics.json'
import resourceAnalyticsData from '../../mock-data/07-analytics/resource-analytics.json'
import timelineAnalyticsData from '../../mock-data/07-analytics/timeline-analytics.json'

import type {
  AiAnalytics,
  CityAnalytics,
  DashboardKpi,
  ExecutiveDashboardAnalytics,
  ForecastAnalytics,
  InfrastructureAnalytics,
  MissionAnalytics,
  ResourceAnalytics,
  TimelineAnalytics,
} from '@/types/analytics'

export const analyticsService = {
  async getDashboardKpis(): Promise<DashboardKpi[]> {
    return dashboardKpisData as DashboardKpi[]
  },

  async getCityAnalytics(): Promise<CityAnalytics[]> {
    return cityAnalyticsData as CityAnalytics[]
  },

  async getInfrastructureAnalytics(): Promise<InfrastructureAnalytics> {
    return infrastructureAnalyticsData as InfrastructureAnalytics
  },

  async getMissionAnalytics(): Promise<MissionAnalytics> {
    return missionAnalyticsData as MissionAnalytics
  },

  async getResourceAnalytics(): Promise<ResourceAnalytics> {
    return resourceAnalyticsData as ResourceAnalytics
  },

  async getAiAnalytics(): Promise<AiAnalytics> {
    return aiAnalyticsData as AiAnalytics
  },

  async getTimelineAnalytics(): Promise<TimelineAnalytics> {
    return timelineAnalyticsData as TimelineAnalytics
  },

  async getForecastAnalytics(): Promise<ForecastAnalytics> {
    return forecastAnalyticsData as ForecastAnalytics
  },

  async getExecutiveDashboard(): Promise<ExecutiveDashboardAnalytics> {
    return executiveDashboardData as ExecutiveDashboardAnalytics
  },
}
