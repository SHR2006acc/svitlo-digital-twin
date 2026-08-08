export type InfrastructureAssetType =
  | 'city'
  | 'hospital'
  | 'shelter'
  | 'powerStation'
  | 'substation'

export interface City {
  id: string
  name: string
  region: string
  population: number
  latitude: number
  longitude: number
  riskLevel: string
  gridHealth: string
  weatherZone: string
  totalHospitals: number
  totalShelters: number
  totalPowerStations: number
  totalSubstations: number
  status: string
  lastUpdate: string
}

export interface Hospital {
  id: string
  name: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  type: string
  status: string
  patients: number
  icuPatients: number
  availableBeds: number
  powerConsumptionKW: number
  batteryPercentage: number
  remainingPowerHours: number
  generatorAssigned: boolean
  substationId: string
  powerStationId: string
  riskScore: number
  priorityLevel: string
  lastInspection: string
  lastUpdate: string
  markerType: string
  markerColor: string
  icon: string
  category: string
  importanceScore: number
  criticalInfrastructure: boolean
  populationServed: number
  strategicPriority: string
}

export interface Shelter {
  id: string
  name: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  capacity: number
  occupancy?: number
  currentOccupancy?: number
  occupancyPercentage?: number
  status: string
  hasBackupPower?: boolean
  heatingStatus?: string
  waterSupplyStatus?: string
  generatorAssigned?: boolean
  batteryPercentage?: number
  riskScore: number
  lastUpdate: string
  markerType?: string
  markerColor?: string
  icon?: string
  [key: string]: unknown
}

export interface PowerStation {
  id: string
  name: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  capacityMW: number
  currentOutputMW: number
  fuelType?: string
  type?: string
  status: string
  healthScore?: number
  connectedSubstationsCount?: number
  connectedSubstations?: string[]
  operationalPercentage?: number
  riskScore: number
  lastUpdate: string
  markerType?: string
  markerColor?: string
  icon?: string
  [key: string]: unknown
}

export interface Substation {
  id: string
  name: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  capacityMVA?: number
  currentLoadMVA?: number
  voltageLevelKV?: number
  status: string
  powerStationId?: string | null
  riskScore: number
  lastUpdate: string
  markerType?: string
  markerColor?: string
  icon?: string
  connectedHospitals?: string[]
  connectedShelters?: string[]
  currentLoadMW?: number
  maximumLoadMW?: number
  loadPercentage?: number
  backupAvailable?: boolean
  lastInspection?: string
  category?: string
  importanceScore?: number
  criticalInfrastructure?: boolean
  populationServed?: number
  strategicPriority?: string
  [key: string]: unknown
}
