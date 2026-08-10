import type { Alert } from '@/types/alerts'
import type { Recommendation } from '@/types/ai'
import type { ExecutiveDashboardSection, ForecastAnalyticsItem } from '@/types/analytics'
import type { Mission } from '@/types/missions'

export interface ExecutiveKpiItem {
  id: string
  title: string
  subtitle?: string
  value: string | number
  unit?: string
  status: 'Excellent' | 'Good' | 'Fair' | 'Watch' | 'Warning' | 'Critical' | string
  trend: 'Improving' | 'Stable' | 'Declining' | string
  change24Hours?: number
  confidence?: number
  category: 'hospitals' | 'incidents' | 'generators' | 'population' | 'shelters' | 'grid' | string
}

/** Alert enriched with AlertType severity, name, and recommended action */
export interface EnrichedAlert extends Alert {
  severity: string
  alertTypeName: string
  recommendedAction?: string
}

export interface DashboardData {
  kpis: ExecutiveKpiItem[]
  nationalOverview?: ExecutiveDashboardSection
  energyOverview?: ExecutiveDashboardSection
  operationsOverview?: ExecutiveDashboardSection
  resourceOverview?: ExecutiveDashboardSection
  populationOverview?: ExecutiveDashboardSection
  aiOverview?: ExecutiveDashboardSection
  topAlerts: EnrichedAlert[]
  topRecommendation?: Recommendation
  activeMissions: Mission[]
  forecasts: ForecastAnalyticsItem[]
  timelinePoints: { timestamp: string; produced: number; restored: number; lost: number }[]
}
