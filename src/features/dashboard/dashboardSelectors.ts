import type { Alert, AlertType, Incident } from '@/types/alerts'
import type { Recommendation } from '@/types/ai'
import type { ExecutiveDashboardAnalytics, ForecastAnalytics, TimelineAnalytics } from '@/types/analytics'
import type { Mission } from '@/types/missions'
import type { EnrichedAlert, ExecutiveKpiItem } from './dashboardTypes'

export function selectExecutiveKpis(
  execData?: ExecutiveDashboardAnalytics,
  incidents?: Incident[],
): ExecutiveKpiItem[] {
  const sections = execData?.sections || []
  const nationalSection = sections.find((s) => s.id === 'EXS-001')
  const infraSection = sections.find((s) => s.id === 'EXS-002')
  const resourceSection = sections.find((s) => s.id === 'EXS-006')
  const popSection = sections.find((s) => s.id === 'EXS-007')

  const activeIncidentsCount = incidents?.filter((i) => i.status === 'Ongoing' || i.status === 'Active').length ?? 24

  return [
    {
      id: 'kpi-hospitals',
      title: 'Critical Hospitals',
      subtitle: 'Operational & Backup Power',
      value: (infraSection?.metrics as Record<string, number>)?.hospitalsOperational ?? 40,
      unit: 'operational',
      status: 'Excellent',
      trend: 'Stable',
      change24Hours: 0,
      confidence: 94.5,
      category: 'hospitals',
    },
    {
      id: 'kpi-incidents',
      title: 'Active Incidents',
      subtitle: 'Ongoing Grid Disruptions',
      value: activeIncidentsCount,
      unit: 'incidents',
      status: activeIncidentsCount > 20 ? 'Warning' : 'Good',
      trend: 'Improving',
      change24Hours: -2,
      confidence: 88.0,
      category: 'incidents',
    },
    {
      id: 'kpi-generators',
      title: 'Available Generators',
      subtitle: 'Prepared Resource Inventory',
      value: (resourceSection?.metrics as Record<string, number>)?.generatorsAvailable ?? 4,
      unit: 'ready',
      status: 'Critical',
      trend: 'Declining',
      change24Hours: -1,
      confidence: 90.0,
      category: 'generators',
    },
    {
      id: 'kpi-population',
      title: 'Population at Risk',
      subtitle: 'Potentially Exposed Citizens',
      value: ((popSection?.metrics as Record<string, number>)?.populationAtRisk ?? 836382).toLocaleString(),
      unit: 'people',
      status: 'Watch',
      trend: 'Improving',
      change24Hours: 0.3,
      confidence: 73.3,
      category: 'population',
    },
    {
      id: 'kpi-shelters',
      title: 'Shelters Near Capacity',
      subtitle: 'Average Shelter Occupancy',
      value: `${(popSection?.metrics as Record<string, number>)?.shelterOccupancy ?? 50.1}%`,
      unit: 'occupancy',
      status: 'Good',
      trend: 'Stable',
      change24Hours: 0.1,
      confidence: 85.0,
      category: 'shelters',
    },
    {
      id: 'kpi-grid',
      title: 'Grid Health',
      subtitle: 'National Infrastructure Health',
      value: `${(nationalSection?.metrics as Record<string, number>)?.nationalInfrastructureHealth ?? 88.5}%`,
      unit: 'health',
      status: 'Excellent',
      trend: 'Improving',
      change24Hours: 1.1,
      confidence: 90.3,
      category: 'grid',
    },
  ]
}

export function selectTimelinePoints(timelineData?: TimelineAnalytics) {
  if (!timelineData || timelineData.length === 0) {
    return [
      { timestamp: '00:00', produced: 1800, restored: 900, lost: 200 },
      { timestamp: '04:00', produced: 1750, restored: 920, lost: 180 },
      { timestamp: '08:00', produced: 1900, restored: 950, lost: 150 },
      { timestamp: '12:00', produced: 2100, restored: 1050, lost: 120 },
      { timestamp: '16:00', produced: 2050, restored: 1100, lost: 110 },
      { timestamp: '20:00', produced: 1980, restored: 1080, lost: 130 },
    ]
  }

  const prodItem = timelineData.find((t) => t.metric?.toLowerCase().includes('produced') || t.id.includes('TL-001'))
  const restItem = timelineData.find((t) => t.metric?.toLowerCase().includes('restored') || t.id.includes('TL-002'))

  const labels = prodItem?.labels || ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00']
  const prodValues = prodItem?.values || [1800, 1750, 1900, 2100, 2050, 1980]
  const restValues = restItem?.values || [900, 920, 950, 1050, 1100, 1080]

  return labels.map((label, idx) => ({
    timestamp: label,
    produced: prodValues[idx] ?? 0,
    restored: restValues[idx] ?? 0,
    lost: Math.round((prodValues[idx] ?? 0) * 0.1),
  }))
}

const SEVERITY_ORDER: Record<string, number> = { critical: 4, high: 3, medium: 2, low: 1 }

export function selectEnrichedAlerts(
  alerts?: Alert[],
  alertTypes?: AlertType[],
  limit = 4,
): EnrichedAlert[] {
  if (!alerts) return []
  const typeMap = new Map((alertTypes || []).map((t) => [t.id, t]))
  const enriched = alerts.map((a) => {
    const type = typeMap.get(a.alertTypeId)
    return {
      ...a,
      severity: (type?.severity ?? type?.defaultSeverity ?? 'medium') as string,
      alertTypeName: type?.name ?? type?.title ?? a.alertTypeId,
      recommendedAction: type?.recommendedAction,
    } satisfies EnrichedAlert
  })
  return enriched
    .sort((a, b) => (SEVERITY_ORDER[b.severity] ?? 0) - (SEVERITY_ORDER[a.severity] ?? 0))
    .slice(0, limit)
}

export function selectTopRecommendation(recommendations?: Recommendation[]): Recommendation | undefined {
  if (!recommendations || recommendations.length === 0) return undefined
  return (
    recommendations.find((r) => r.status === 'Pending' && (r.overallConfidence ?? 0) > 85) ||
    recommendations.find((r) => r.status === 'Pending') ||
    recommendations[0]
  )
}

export function selectActiveMissions(missions?: Mission[], limit = 3): Mission[] {
  if (!missions) return []
  return missions.filter((m) => m.status === 'In Progress' || m.status === 'Dispatched').slice(0, limit)
}

export function selectTopForecasts(forecasts?: ForecastAnalytics, limit = 3) {
  if (!forecasts) return []
  return forecasts.slice(0, limit)
}
