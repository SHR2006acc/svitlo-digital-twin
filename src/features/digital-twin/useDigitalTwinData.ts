import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { alertService } from '@/services/alertService'
import { infrastructureService } from '@/services/infrastructureService'
import { resourceService } from '@/services/resourceService'
import { queryKeys } from '@/constants/queryKeys'
import type { Alert, AlertType } from '@/types/alerts'
import type { City, Hospital, PowerStation, Shelter, Substation } from '@/types/infrastructure'
import type { BatteryUnit, FuelTruck, GeneratorUnit, RepairTeam, Warehouse } from '@/types/resources'
import {
  DEFAULT_LAYER_VISIBILITY,
  type MapLayerVisibility,
  type MapMarkerEntity,
  type OperationalStatusLevel,
  type StatusFilterOption,
} from './digitalTwinTypes'

function parseStatusLevel(statusStr?: string, riskScore?: number): OperationalStatusLevel {
  if (!statusStr) return 'operational'
  const s = statusStr.toLowerCase()
  if (s.includes('critical') || s.includes('fail') || s.includes('outage') || s.includes('emergency')) {
    return 'critical'
  }
  if (s.includes('off') || s.includes('disabled') || s.includes('unavailable')) {
    return 'offline'
  }
  if (s.includes('warn') || s.includes('watch') || s.includes('investigat') || s.includes('degrad')) {
    return 'warning'
  }
  if (riskScore !== undefined && riskScore > 75) return 'critical'
  if (riskScore !== undefined && riskScore > 50) return 'warning'
  return 'operational'
}

/**
 * Maps an AlertType severity string to an OperationalStatusLevel for map marker coloring.
 *   critical  → 'critical'  (red)
 *   high      → 'warning'   (amber)
 *   medium    → 'warning'   (amber)
 *   low       → 'info'      (blue)
 *   unknown   → 'info'      (blue)
 */
function alertSeverityToStatusLevel(severity?: string): OperationalStatusLevel {
  switch ((severity ?? '').toLowerCase()) {
    case 'critical':
      return 'critical'
    case 'high':
    case 'medium':
      return 'warning'
    case 'low':
    default:
      return 'info'
  }
}

export function useDigitalTwinData() {
  const [layerVisibility, setLayerVisibility] = useState<MapLayerVisibility>(DEFAULT_LAYER_VISIBILITY)
  const [statusFilter, setStatusFilter] = useState<StatusFilterOption>('all')
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null)
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Infrastructure queries
  const citiesQuery = useQuery({
    queryKey: queryKeys.infrastructure.cities(),
    queryFn: () => infrastructureService.getCities(),
  })

  const hospitalsQuery = useQuery({
    queryKey: queryKeys.infrastructure.hospitals(),
    queryFn: () => infrastructureService.getHospitals(),
  })

  const powerStationsQuery = useQuery({
    queryKey: queryKeys.infrastructure.powerStations(),
    queryFn: () => infrastructureService.getPowerStations(),
  })

  const substationsQuery = useQuery({
    queryKey: queryKeys.infrastructure.substations(),
    queryFn: () => infrastructureService.getSubstations(),
  })

  const sheltersQuery = useQuery({
    queryKey: queryKeys.infrastructure.shelters(),
    queryFn: () => infrastructureService.getShelters(),
  })

  // Resource queries
  const generatorsQuery = useQuery({
    queryKey: queryKeys.resources.generators(),
    queryFn: () => resourceService.getGenerators(),
  })

  const fuelTrucksQuery = useQuery({
    queryKey: queryKeys.resources.fuelTrucks(),
    queryFn: () => resourceService.getFuelTrucks(),
  })

  const batteryUnitsQuery = useQuery({
    queryKey: queryKeys.resources.batteryUnits(),
    queryFn: () => resourceService.getBatteryUnits(),
  })

  const repairTeamsQuery = useQuery({
    queryKey: queryKeys.resources.repairTeams(),
    queryFn: () => resourceService.getRepairTeams(),
  })

  const warehousesQuery = useQuery({
    queryKey: queryKeys.resources.warehouses(),
    queryFn: () => resourceService.getWarehouses(),
  })

  // Alerts query
  const alertsQuery = useQuery({
    queryKey: queryKeys.alerts.list(),
    queryFn: () => alertService.getAlerts(),
  })

  // Alert types query — needed to resolve severity for marker coloring
  const alertTypesQuery = useQuery({
    queryKey: queryKeys.alerts.types(),
    queryFn: () => alertService.getAlertTypes(),
  })

  const isLoading =
    citiesQuery.isLoading ||
    hospitalsQuery.isLoading ||
    powerStationsQuery.isLoading ||
    substationsQuery.isLoading ||
    sheltersQuery.isLoading ||
    generatorsQuery.isLoading ||
    alertsQuery.isLoading ||
    alertTypesQuery.isLoading

  const isError =
    citiesQuery.isError ||
    hospitalsQuery.isError ||
    powerStationsQuery.isError ||
    substationsQuery.isError ||
    sheltersQuery.isError

  // Aggregate and transform into MapMarkerEntity[]
  const allEntities = useMemo<MapMarkerEntity[]>(() => {
    const list: MapMarkerEntity[] = []

    // Cities
    if (citiesQuery.data) {
      citiesQuery.data.forEach((c: City) => {
        if (c.latitude && c.longitude) {
          list.push({
            id: c.id,
            name: c.name,
            category: 'city',
            cityName: c.name,
            cityId: c.id,
            latitude: c.latitude,
            longitude: c.longitude,
            statusLevel: parseStatusLevel(c.status),
            rawStatus: c.status,
            subtitle: `Region: ${c.region} • Pop: ${c.population.toLocaleString()}`,
            capacityInfo: `Grid Health: ${c.gridHealth}`,
            lastUpdate: c.lastUpdate,
            originalData: c,
          })
        }
      })
    }

    // Power Stations
    if (powerStationsQuery.data) {
      powerStationsQuery.data.forEach((ps: PowerStation) => {
        if (ps.latitude && ps.longitude) {
          list.push({
            id: ps.id,
            name: ps.name,
            category: 'powerStation',
            cityName: ps.cityName,
            cityId: ps.cityId,
            latitude: ps.latitude,
            longitude: ps.longitude,
            statusLevel: parseStatusLevel(ps.status, ps.riskScore),
            rawStatus: ps.status,
            subtitle: `${ps.type || ps.fuelType || 'Power Station'} • ${ps.cityName}`,
            riskScore: ps.riskScore,
            capacityInfo: `${ps.currentOutputMW} / ${ps.capacityMW} MW`,
            lastUpdate: ps.lastUpdate,
            originalData: ps,
          })
        }
      })
    }

    // Substations
    if (substationsQuery.data) {
      substationsQuery.data.forEach((sub: Substation) => {
        if (sub.latitude && sub.longitude) {
          list.push({
            id: sub.id,
            name: sub.name,
            category: 'substation',
            cityName: sub.cityName,
            cityId: sub.cityId,
            latitude: sub.latitude,
            longitude: sub.longitude,
            statusLevel: parseStatusLevel(sub.status, sub.riskScore),
            rawStatus: sub.status,
            subtitle: `Substation • ${sub.cityName}`,
            riskScore: sub.riskScore,
            capacityInfo: sub.capacityMVA ? `${sub.currentLoadMVA || 0} / ${sub.capacityMVA} MVA` : undefined,
            lastUpdate: sub.lastUpdate,
            originalData: sub,
          })
        }
      })
    }

    // Hospitals
    if (hospitalsQuery.data) {
      hospitalsQuery.data.forEach((h: Hospital) => {
        if (h.latitude && h.longitude) {
          list.push({
            id: h.id,
            name: h.name,
            category: 'hospital',
            cityName: h.cityName,
            cityId: h.cityId,
            latitude: h.latitude,
            longitude: h.longitude,
            statusLevel: parseStatusLevel(h.status, h.riskScore),
            rawStatus: h.status,
            subtitle: `${h.type} • ${h.cityName}`,
            riskScore: h.riskScore,
            capacityInfo: `Patients: ${h.patients} • Beds: ${h.availableBeds}`,
            lastUpdate: h.lastUpdate,
            originalData: h,
          })
        }
      })
    }

    // Shelters
    if (sheltersQuery.data) {
      sheltersQuery.data.forEach((sh: Shelter) => {
        if (sh.latitude && sh.longitude) {
          list.push({
            id: sh.id,
            name: sh.name,
            category: 'shelter',
            cityName: sh.cityName,
            cityId: sh.cityId,
            latitude: sh.latitude,
            longitude: sh.longitude,
            statusLevel: parseStatusLevel(sh.status, sh.riskScore),
            rawStatus: sh.status,
            subtitle: `Public Shelter • ${sh.cityName}`,
            riskScore: sh.riskScore,
            capacityInfo: `Cap: ${sh.capacity} • Occ: ${sh.occupancy || sh.currentOccupancy || 0}`,
            lastUpdate: sh.lastUpdate,
            originalData: sh,
          })
        }
      })
    }

    // Generators
    if (generatorsQuery.data) {
      generatorsQuery.data.forEach((gen: GeneratorUnit) => {
        if (gen.latitude && gen.longitude) {
          list.push({
            id: gen.id,
            name: gen.name,
            category: 'generator',
            cityName: gen.cityName,
            cityId: gen.cityId,
            latitude: gen.latitude,
            longitude: gen.longitude,
            statusLevel: parseStatusLevel(gen.currentStatus || gen.availability, gen.riskScore),
            rawStatus: gen.currentStatus || gen.availability,
            subtitle: `Mobile Generator • ${gen.cityName}`,
            riskScore: gen.riskScore,
            capacityInfo: `${gen.capacityKW} kW • Fuel: ${gen.fuelPercentage}%`,
            lastUpdate: gen.lastUpdate,
            originalData: gen,
          })
        }
      })
    }

    // Battery Units
    if (batteryUnitsQuery.data) {
      batteryUnitsQuery.data.forEach((b: BatteryUnit) => {
        if (b.latitude && b.longitude) {
          list.push({
            id: b.id,
            name: b.name,
            category: 'batteryUnit',
            cityName: b.cityName,
            cityId: b.cityId,
            latitude: b.latitude,
            longitude: b.longitude,
            statusLevel: parseStatusLevel(b.status || b.availability, b.riskScore),
            rawStatus: b.status || b.availability,
            subtitle: `Battery Energy Unit • ${b.cityName}`,
            riskScore: b.riskScore,
            capacityInfo: `${b.capacityKWh} kWh • Charge: ${b.currentChargePercentage || b.currentCharge || 0}%`,
            lastUpdate: b.lastUpdate,
            originalData: b,
          })
        }
      })
    }

    // Fuel Trucks
    if (fuelTrucksQuery.data) {
      fuelTrucksQuery.data.forEach((ft: FuelTruck) => {
        if (ft.latitude && ft.longitude) {
          list.push({
            id: ft.id,
            name: ft.name || ft.vehicleNumber || ft.id,
            category: 'fuelTruck',
            cityName: ft.cityName,
            cityId: ft.cityId,
            latitude: ft.latitude,
            longitude: ft.longitude,
            statusLevel: parseStatusLevel(ft.status || ft.availability),
            rawStatus: ft.status || ft.availability,
            subtitle: `Fuel Logistics Truck • ${ft.cityName}`,
            capacityInfo: `Fuel: ${ft.currentFuel || ft.currentFuelLevelLiters || 0} L`,
            lastUpdate: ft.lastUpdate,
            originalData: ft,
          })
        }
      })
    }

    // Repair Teams
    if (repairTeamsQuery.data) {
      repairTeamsQuery.data.forEach((rt: RepairTeam) => {
        if (rt.latitude && rt.longitude) {
          list.push({
            id: rt.id,
            name: rt.name || rt.teamName || rt.id,
            category: 'repairTeam',
            cityName: rt.cityName,
            cityId: rt.cityId,
            latitude: rt.latitude,
            longitude: rt.longitude,
            statusLevel: parseStatusLevel(rt.status || rt.availability),
            rawStatus: rt.status || rt.availability,
            subtitle: `${rt.specialization || 'Rapid Repair Team'} • ${rt.cityName}`,
            capacityInfo: `Members: ${rt.members || rt.teamSize || 4}`,
            lastUpdate: rt.lastUpdate,
            originalData: rt,
          })
        }
      })
    }

    // Warehouses
    if (warehousesQuery.data) {
      warehousesQuery.data.forEach((wh: Warehouse) => {
        if (wh.latitude && wh.longitude) {
          list.push({
            id: wh.id,
            name: wh.name,
            category: 'warehouse',
            cityName: wh.cityName,
            cityId: wh.cityId,
            latitude: wh.latitude,
            longitude: wh.longitude,
            statusLevel: parseStatusLevel(wh.status),
            rawStatus: wh.status,
            subtitle: `Resource Warehouse • ${wh.cityName}`,
            capacityInfo: `Generators: ${wh.storedGenerators || 0} • Teams: ${wh.availableRepairTeams || 0}`,
            lastUpdate: wh.lastUpdate,
            originalData: wh,
          })
        }
      })
    }

  // Alerts — coloured by AlertType severity, not by workflow status
  if (alertsQuery.data) {
    // Build a lookup map from alertTypeId → AlertType for O(1) joins
    const alertTypeById = new Map<string, AlertType>(
      (alertTypesQuery.data ?? []).map((at: AlertType) => [at.id, at])
    )

    alertsQuery.data.forEach((al: Alert) => {
      if (al.latitude && al.longitude) {
        const alertType = alertTypeById.get(al.alertTypeId)
        const severity = alertType?.severity ?? 'low'
        list.push({
          id: al.id,
          name: alertType?.name ? `${alertType.name}` : `Alert: ${al.alertTypeId}`,
          category: 'alert',
          cityName: al.cityName,
          cityId: al.cityId,
          latitude: al.latitude,
          longitude: al.longitude,
          statusLevel: alertSeverityToStatusLevel(severity),
          alertSeverity: severity,
          rawStatus: al.status,
          subtitle: `${al.assetType} • ${al.cityName}`,
          capacityInfo: al.affectedPopulation ? `${al.affectedPopulation.toLocaleString()} people affected` : undefined,
          lastUpdate: al.timestamp,
          originalData: al,
        })
      }
    })
  }

    return list
  }, [
    citiesQuery.data,
    powerStationsQuery.data,
    substationsQuery.data,
    hospitalsQuery.data,
    sheltersQuery.data,
    generatorsQuery.data,
    batteryUnitsQuery.data,
    fuelTrucksQuery.data,
    repairTeamsQuery.data,
    warehousesQuery.data,
    alertsQuery.data,
    alertTypesQuery.data,
  ])

  // Filter entities according to layer visibility, status filter, search query, and selected city
  const filteredEntities = useMemo(() => {
    return allEntities.filter((item) => {
      // 1. Layer visibility check
      if (item.category === 'powerStation' && !layerVisibility.powerStations) return false
      if (item.category === 'substation' && !layerVisibility.substations) return false
      if (item.category === 'hospital' && !layerVisibility.hospitals) return false
      if (item.category === 'shelter' && !layerVisibility.shelters) return false
      if (item.category === 'city' && !layerVisibility.cities) return false
      if (item.category === 'generator' && !layerVisibility.generators) return false
      if (item.category === 'batteryUnit' && !layerVisibility.batteryUnits) return false
      if (item.category === 'fuelTruck' && !layerVisibility.fuelTrucks) return false
      if (item.category === 'repairTeam' && !layerVisibility.repairTeams) return false
      if (item.category === 'warehouse' && !layerVisibility.warehouses) return false
      if (item.category === 'alert' && !layerVisibility.alerts) return false

      // 2. Status level filter
      if (statusFilter !== 'all' && item.statusLevel !== statusFilter) return false

      // 3. Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim()
        const matchName = item.name.toLowerCase().includes(q)
        const matchCity = item.cityName.toLowerCase().includes(q)
        const matchId = item.id.toLowerCase().includes(q)
        const matchCategory = item.category.toLowerCase().includes(q)
        if (!matchName && !matchCity && !matchId && !matchCategory) return false
      }

      // 4. Selected city filter
      if (selectedCityId && item.category !== 'city' && item.cityId !== selectedCityId) {
        return false
      }

      return true
    })
  }, [allEntities, layerVisibility, statusFilter, searchQuery, selectedCityId])

  const selectedEntity = useMemo(() => {
    if (!selectedEntityId) return null
    return allEntities.find((e) => e.id === selectedEntityId) || null
  }, [allEntities, selectedEntityId])

  const toggleLayer = (key: keyof MapLayerVisibility) => {
    setLayerVisibility((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleAllLayers = (enable: boolean) => {
    setLayerVisibility({
      powerStations: enable,
      substations: enable,
      hospitals: enable,
      shelters: enable,
      cities: enable,
      generators: enable,
      batteryUnits: enable,
      fuelTrucks: enable,
      repairTeams: enable,
      warehouses: enable,
      alerts: enable,
    })
  }

  return {
    isLoading,
    isError,
    allEntities,
    filteredEntities,
    cities: citiesQuery.data || [],
    layerVisibility,
    toggleLayer,
    toggleAllLayers,
    statusFilter,
    setStatusFilter,
    selectedCityId,
    setSelectedCityId,
    selectedEntityId,
    setSelectedEntityId,
    selectedEntity,
    searchQuery,
    setSearchQuery,
  }
}
