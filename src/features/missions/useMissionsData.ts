import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { missionService } from '@/services/missionService'
import { queryKeys } from '@/constants/queryKeys'
import type { Mission, MissionType, MissionPlaybook } from '@/types/missions'
import type {
  EnrichedMissionView,
  MissionDetailView,
  MissionFiltersState,
  MissionPriorityFilter,
  MissionSummaryCounts,
} from './missionTypes'

function normalise(s: string) {
  return s.toLowerCase().trim()
}

const ACTIVE_STATUS_SET = new Set([
  'executing',
  'travelling',
  'monitoring',
  'resources assigned',
  'approved',
])

const PRIORITY_ORDER: Record<string, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
}

function prioritySort(a: EnrichedMissionView, b: EnrichedMissionView) {
  const pa = PRIORITY_ORDER[normalise(a.priority)] ?? 0
  const pb = PRIORITY_ORDER[normalise(b.priority)] ?? 0
  if (pb !== pa) return pb - pa
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
}

export function useMissionsData() {
  const [filters, setFilters] = useState<MissionFiltersState>({
    priority: 'all',
    status: 'all',
    cityId: 'all',
    search: '',
  })
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(null)
  // Local simulated status overrides for dispatch approval workflow
  const [simulatedStatuses, setSimulatedStatuses] = useState<Record<string, string>>({})

  // Queries
  const missionsQuery = useQuery({
    queryKey: queryKeys.missions.list(),
    queryFn: () => missionService.getMissions(),
  })
  const missionTypesQuery = useQuery({
    queryKey: queryKeys.missions.types(),
    queryFn: () => missionService.getMissionTypes(),
  })
  const playbooksQuery = useQuery({
    queryKey: queryKeys.missions.playbooks(),
    queryFn: () => missionService.getMissionPlaybooks(),
  })
  const timelineQuery = useQuery({
    queryKey: queryKeys.missions.timeline(),
    queryFn: () => missionService.getMissionTimeline(),
  })
  const assignmentsQuery = useQuery({
    queryKey: queryKeys.missions.resourceAssignments(),
    queryFn: () => missionService.getResourceAssignments(),
  })

  const isLoading =
    missionsQuery.isLoading ||
    missionTypesQuery.isLoading ||
    playbooksQuery.isLoading ||
    timelineQuery.isLoading ||
    assignmentsQuery.isLoading

  const isError = missionsQuery.isError || missionTypesQuery.isError

  // Lookups
  const typeMap = useMemo(
    () => new Map<string, MissionType>((missionTypesQuery.data ?? []).map((t) => [t.id, t])),
    [missionTypesQuery.data],
  )

  const playbookMap = useMemo(
    () => new Map<string, MissionPlaybook>((playbooksQuery.data ?? []).map((p) => [p.id, p])),
    [playbooksQuery.data],
  )

  // Enriched missions
  const allEnriched = useMemo<EnrichedMissionView[]>(() => {
    if (!missionsQuery.data) return []
    return missionsQuery.data
      .map((m: Mission) => {
        const type = typeMap.get(m.missionTypeId)
        const playbook = m.playbookId ? playbookMap.get(m.playbookId) : undefined
        const statusOverride = simulatedStatuses[m.id]
        return {
          ...m,
          status: statusOverride ?? m.status,
          typeName: type?.name ?? type?.title ?? m.missionTypeId,
          typeCategory: type?.category,
          playbookName: playbook?.name ?? playbook?.title,
          durationMinutes: type?.defaultDurationMinutes ?? playbook?.estimatedDurationMinutes,
        } satisfies EnrichedMissionView
      })
      .sort(prioritySort)
  }, [missionsQuery.data, typeMap, playbookMap, simulatedStatuses])

  // Unique status options
  const statusOptions = useMemo<string[]>(() => {
    const seen = new Set<string>()
    allEnriched.forEach((m) => seen.add(m.status))
    return Array.from(seen).sort()
  }, [allEnriched])

  // Unique city options
  const cityOptions = useMemo<{ id: string; name: string }[]>(() => {
    const map = new Map<string, string>()
    allEnriched.forEach((m) => {
      if (m.cityId && m.cityName) map.set(m.cityId, m.cityName)
    })
    return Array.from(map.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [allEnriched])

  // Summary counts
  const summary = useMemo<MissionSummaryCounts>(() => {
    const counts: MissionSummaryCounts = {
      total: 0,
      active: 0,
      pendingApproval: 0,
      executing: 0,
      completed: 0,
      cancelled: 0,
    }
    allEnriched.forEach((m) => {
      counts.total++
      const st = normalise(m.status)
      if (ACTIVE_STATUS_SET.has(st)) counts.active++
      if (st.includes('pending') || st.includes('draft')) counts.pendingApproval++
      if (st === 'executing' || st === 'travelling') counts.executing++
      if (st === 'completed') counts.completed++
      if (st === 'cancelled' || st === 'failed') counts.cancelled++
    })
    return counts
  }, [allEnriched])

  // Filtered list
  const filteredMissions = useMemo<EnrichedMissionView[]>(() => {
    return allEnriched.filter((m) => {
      if (filters.priority !== 'all' && normalise(m.priority) !== filters.priority) return false
      if (filters.status !== 'all' && normalise(m.status) !== normalise(filters.status)) return false
      if (filters.cityId !== 'all' && m.cityId !== filters.cityId) return false
      if (filters.search.trim()) {
        const q = normalise(filters.search)
        const hay = [
          m.id,
          m.title,
          m.cityName,
          m.destinationAssetId ?? '',
          m.destinationAssetType ?? '',
          m.description ?? '',
          m.typeName ?? '',
        ]
          .join(' ')
          .toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [allEnriched, filters])

  // Selected mission detail view
  const detail = useMemo<MissionDetailView | undefined>(() => {
    if (!selectedMissionId) return undefined
    const mission = allEnriched.find((m) => m.id === selectedMissionId)
    if (!mission) return undefined

    const playbook = mission.playbookId ? playbookMap.get(mission.playbookId) : undefined
    const type = typeMap.get(mission.missionTypeId)

    const timeline = (timelineQuery.data ?? [])
      .filter((te) => te.missionId === mission.id)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    const resourceAssignments = (assignmentsQuery.data ?? []).filter(
      (ra) => ra.missionId === mission.id,
    )

    return {
      mission,
      playbook,
      type,
      timeline,
      resourceAssignments,
      relatedIncidentId: (mission.incidentId as string) || undefined,
      triggerAlertId: (mission.triggerAlertId as string) || undefined,
    }
  }, [selectedMissionId, allEnriched, playbookMap, typeMap, timelineQuery.data, assignmentsQuery.data])

  // Actions
  const setPriorityFilter = (priority: MissionPriorityFilter) =>
    setFilters((f) => ({ ...f, priority }))
  const setStatusFilter = (status: string) => setFilters((f) => ({ ...f, status }))
  const setCityFilter = (cityId: string) => setFilters((f) => ({ ...f, cityId }))
  const setSearch = (search: string) => setFilters((f) => ({ ...f, search }))
  const resetFilters = () =>
    setFilters({ priority: 'all', status: 'all', cityId: 'all', search: '' })

  const approveMission = (missionId: string) => {
    setSimulatedStatuses((prev) => ({ ...prev, [missionId]: 'Approved' }))
  }

  const dispatchMission = (missionId: string) => {
    setSimulatedStatuses((prev) => ({ ...prev, [missionId]: 'Executing' }))
  }

  return {
    isLoading,
    isError,
    summary,
    statusOptions,
    cityOptions,
    allEnriched,
    filteredMissions,
    selectedMissionId,
    setSelectedMissionId,
    detail,
    filters,
    setPriorityFilter,
    setStatusFilter,
    setCityFilter,
    setSearch,
    resetFilters,
    approveMission,
    dispatchMission,
  }
}
