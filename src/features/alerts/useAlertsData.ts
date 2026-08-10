import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { alertService } from '@/services/alertService'
import { queryKeys } from '@/constants/queryKeys'
import type { AlertType } from '@/types/alerts'
import type {
  AlertFiltersState,
  AlertSeverityFilter,
  AlertSummaryCounts,
  EnrichedAlertView,
  AlertDetailView,
  TimelineEntry,
  ResponseStatusView,
} from './alertTypes'
import { OPEN_ALERT_STATUSES, PRIORITY_ORDER, SEVERITY_ORDER } from './alertTypes'

// ─── helpers ────────────────────────────────────────────────────────────────

function normalise(s: string) {
  return s.toLowerCase().trim()
}

function severitySort(a: EnrichedAlertView, b: EnrichedAlertView) {
  const sv = (SEVERITY_ORDER[normalise(b.severity)] ?? 0) - (SEVERITY_ORDER[normalise(a.severity)] ?? 0)
  if (sv !== 0) return sv
  const pv =
    (PRIORITY_ORDER[normalise(b.priority ?? '')] ?? 0) -
    (PRIORITY_ORDER[normalise(a.priority ?? '')] ?? 0)
  if (pv !== 0) return pv
  return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
}

// ─── hook ────────────────────────────────────────────────────────────────────

export function useAlertsData() {
  const [filters, setFilters] = useState<AlertFiltersState>({
    severity: 'all',
    status: 'all',
    search: '',
  })
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null)

  // Raw queries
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

  const isLoading = alertsQuery.isLoading || alertTypesQuery.isLoading || incidentsQuery.isLoading
  const isError = alertsQuery.isError || alertTypesQuery.isError

  // ── Build type lookup map ──────────────────────────────────────────────────
  const alertTypeMap = useMemo<Map<string, AlertType>>(
    () => new Map((alertTypesQuery.data ?? []).map((at) => [at.id, at])),
    [alertTypesQuery.data],
  )

  // ── Enrich alerts with AlertType fields ───────────────────────────────────
  const allEnriched = useMemo<EnrichedAlertView[]>(() => {
    if (!alertsQuery.data) return []
    return alertsQuery.data
      .map((al) => {
        const at = alertTypeMap.get(al.alertTypeId)
        return {
          ...al,
          severity: at?.severity ?? 'low',
          priority: at?.priority ?? al.priority as string | undefined,
          alertTypeName: at?.name ?? al.alertTypeId,
          alertTypeCategory: at?.category,
          alertTypeDescription: at?.description,
          recommendedAction: at?.recommendedAction,
          recommendedMissionType: at?.recommendedMissionType,
          requiresMission: at?.requiresMission,
          requiresAcknowledgement: at?.requiresAcknowledgement,
          escalationLevel: at?.escalationLevel,
          markerColor: at?.markerColor,
        } satisfies EnrichedAlertView
      })
      .sort(severitySort)
  }, [alertsQuery.data, alertTypeMap])

  // ── Status options (derived from real data) ────────────────────────────────
  const statusOptions = useMemo<string[]>(() => {
    const seen = new Set<string>()
    allEnriched.forEach((a) => seen.add(a.status))
    return Array.from(seen).sort()
  }, [allEnriched])

  // ── Summary counts ─────────────────────────────────────────────────────────
  const summary = useMemo<AlertSummaryCounts>(() => {
    const counts: AlertSummaryCounts = { total: 0, open: 0, critical: 0, high: 0, medium: 0, low: 0, resolved: 0, dismissed: 0 }
    allEnriched.forEach((a) => {
      counts.total++
      if (OPEN_ALERT_STATUSES.has(normalise(a.status))) counts.open++
      if (normalise(a.severity) === 'critical') counts.critical++
      else if (normalise(a.severity) === 'high') counts.high++
      else if (normalise(a.severity) === 'medium') counts.medium++
      else counts.low++
      if (normalise(a.status) === 'resolved') counts.resolved++
      if (normalise(a.status) === 'dismissed') counts.dismissed++
    })
    return counts
  }, [allEnriched])

  // ── Filtered list ──────────────────────────────────────────────────────────
  const filteredAlerts = useMemo<EnrichedAlertView[]>(() => {
    return allEnriched.filter((a) => {
      if (filters.severity !== 'all' && normalise(a.severity) !== filters.severity) return false
      if (filters.status !== 'all' && normalise(a.status) !== normalise(filters.status)) return false
      if (filters.search.trim()) {
        const q = normalise(filters.search)
        const hay = [a.id, a.alertTypeName, a.cityName, a.assetId, a.assetType, a.alertTypeDescription ?? ''].join(' ').toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [allEnriched, filters])

  // ── Critical alerts (always shown regardless of filters) ──────────────────
  const criticalAlerts = useMemo<EnrichedAlertView[]>(
    () => allEnriched.filter((a) => normalise(a.severity) === 'critical').slice(0, 10),
    [allEnriched],
  )

  // ── Build detail view for selected alert ──────────────────────────────────
  const detail = useMemo<AlertDetailView | undefined>(() => {
    if (!selectedAlertId) return undefined
    const alert = allEnriched.find((a) => a.id === selectedAlertId)
    if (!alert) return undefined

    // Related incident
    const incident = alert.incidentId
      ? (incidentsQuery.data ?? []).find(
          (inc) => (inc.id ?? inc.incidentId) === alert.incidentId,
        )
      : undefined

    // Timeline from incident, falling back to single alert timestamp entry
    const timeline: TimelineEntry[] = incident?.timeline
      ? incident.timeline.map((te, i) => ({
          id: `${incident.id ?? incident.incidentId}-${i}`,
          timestamp: te.timestamp,
          label: te.event ?? te.status ?? 'Event',
          status: te.status,
          alertId: te.alertId,
          source: 'incident-timeline' as const,
        }))
      : [
          {
            id: `${alert.id}-detected`,
            timestamp: alert.timestamp,
            label: `${alert.alertTypeName} detected`,
            status: alert.status,
            source: 'alert' as const,
          },
        ]

    // Related alerts in same incident
    const relatedAlerts = incident?.relatedAlerts
      ? allEnriched.filter(
          (a) =>
            a.id !== alert.id &&
            incident.relatedAlerts!.includes(a.id),
        )
      : []

    // Response status
    const response: ResponseStatusView = {
      alertStatus: alert.status,
      incidentStatus: incident?.status,
      incidentStage: incident?.currentStage,
      assignedRepairTeamId: alert.assignedRepairTeamId,
      assignedMissionId: alert.assignedMissionId,
      assignedGeneratorId: alert.assignedGeneratorId,
      assignedFuelTruckId: alert.assignedFuelTruckId,
      assignedBatteryUnitId: alert.assignedBatteryUnitId,
      recommendedAction: alert.recommendedAction,
      recommendedResponsePlan: incident?.recommendedResponsePlan,
      recommendedResources: incident?.recommendedResources,
      requiresAcknowledgement: alert.requiresAcknowledgement,
      requiresMission: alert.requiresMission,
      resolutionTimeMinutes: alert.resolutionTimeMinutes as number | undefined,
      estimatedRecoveryTime: incident?.estimatedRecoveryTime,
      estimatedImpact: alert.estimatedImpact as string | undefined,
    }

    return { alert, incident, relatedAlerts, timeline, response }
  }, [selectedAlertId, allEnriched, incidentsQuery.data])

  // ── Filter helpers ─────────────────────────────────────────────────────────
  const setSeverityFilter = (severity: AlertSeverityFilter) =>
    setFilters((f) => ({ ...f, severity }))
  const setStatusFilter = (status: string) => setFilters((f) => ({ ...f, status }))
  const setSearch = (search: string) => setFilters((f) => ({ ...f, search }))
  const resetFilters = () => setFilters({ severity: 'all', status: 'all', search: '' })

  return {
    isLoading,
    isError,
    summary,
    statusOptions,
    allEnriched,
    filteredAlerts,
    criticalAlerts,
    selectedAlertId,
    setSelectedAlertId,
    detail,
    incidents: incidentsQuery.data ?? [],
    filters,
    setSeverityFilter,
    setStatusFilter,
    setSearch,
    resetFilters,
  }
}
