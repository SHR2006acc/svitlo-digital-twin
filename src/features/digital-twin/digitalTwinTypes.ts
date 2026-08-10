import type { Alert } from '@/types/alerts'
import type { City, Hospital, PowerStation, Shelter, Substation } from '@/types/infrastructure'
import type { BatteryUnit, FuelTruck, GeneratorUnit, RepairTeam, Warehouse } from '@/types/resources'

export type MapEntityCategory =
  | 'powerStation'
  | 'substation'
  | 'hospital'
  | 'shelter'
  | 'generator'
  | 'batteryUnit'
  | 'fuelTruck'
  | 'repairTeam'
  | 'warehouse'
  | 'alert'
  | 'city'

export type OperationalStatusLevel = 'operational' | 'warning' | 'critical' | 'offline' | 'info'

export interface MapLayerVisibility {
  // Infrastructure
  powerStations: boolean
  substations: boolean
  hospitals: boolean
  shelters: boolean
  cities: boolean
  // Resources
  generators: boolean
  batteryUnits: boolean
  fuelTrucks: boolean
  repairTeams: boolean
  warehouses: boolean
  // Operations
  alerts: boolean
}

export const DEFAULT_LAYER_VISIBILITY: MapLayerVisibility = {
  powerStations: true,
  substations: true,
  hospitals: true,
  shelters: true,
  cities: true,
  generators: true,
  batteryUnits: true,
  fuelTrucks: true,
  repairTeams: true,
  warehouses: true,
  alerts: true,
}

export type StatusFilterOption = 'all' | 'operational' | 'warning' | 'critical' | 'offline'

export interface MapMarkerEntity {
  id: string
  name: string
  category: MapEntityCategory
  cityName: string
  cityId?: string
  latitude: number
  longitude: number
  statusLevel: OperationalStatusLevel
  rawStatus: string
  /** Alert-only: the raw AlertType severity ('critical'|'high'|'medium'|'low'). Used to drive marker color for alert entities independently from operational statusLevel. */
  alertSeverity?: 'critical' | 'high' | 'medium' | 'low' | string
  subtitle?: string
  riskScore?: number
  capacityInfo?: string
  lastUpdate?: string
  originalData:
    | City
    | Hospital
    | PowerStation
    | Shelter
    | Substation
    | GeneratorUnit
    | FuelTruck
    | BatteryUnit
    | RepairTeam
    | Warehouse
    | Alert
}

export interface CityBoundaryCoordinate {
  cityName: string
  cityId: string
  latitude: number
  longitude: number
}
