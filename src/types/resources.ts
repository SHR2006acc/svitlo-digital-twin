export interface ResourceLocation {
  latitude: number
  longitude: number
  address?: string
}

export interface GeneratorUnit {
  id: string
  name: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  capacityKW: number
  fuelPercentage: number
  runtimeHoursRemaining: number
  currentStatus: string
  availability: string
  currentMission?: string | null
  assignedHospital?: string | null
  assignedShelter?: string | null
  warehouseId?: string
  healthScore?: number
  operationalCondition?: string
  maintenanceDue?: string
  riskScore?: number
  lastMaintenance?: string
  lastUpdate: string
  markerType?: string
  markerColor?: string
  icon?: string
  category?: string
  importanceScore?: number
  currentLocation?: ResourceLocation
}

export interface FuelTruck {
  id: string
  vehicleNumber?: string
  driverName?: string
  name?: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  fuelCapacityLiters?: number
  capacityLiters?: number
  currentFuel?: number
  currentFuelLevelLiters?: number
  fuelType?: string
  rangeKm?: number
  assignedMission?: string | null
  destinationAsset?: string | null
  destinationType?: string | null
  estimatedArrival?: string | null
  warehouseId?: string
  assignedWarehouseId?: string
  availability: string
  status: string
  healthScore?: number
  lastService?: string
  lastUpdate: string
  markerType?: string
  markerColor?: string
  icon?: string
  category?: string
  importanceScore?: number
  contactNumber?: string
}

export interface BatteryUnit {
  id: string
  name: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  capacityKWh: number
  currentCharge?: number
  currentChargePercentage?: number
  healthPercentage?: number
  remainingHours?: number
  outputPowerKW?: number
  assignedAsset?: string | null
  assignedAssetId?: string | null
  assetType?: string
  warehouseId?: string
  currentMission?: string | null
  availability: string
  status: string
  riskScore?: number
  lastInspection?: string
  lastUpdate: string
  markerType?: string
  markerColor?: string
  icon?: string
  category?: string
}

export interface RepairTeam {
  id: string
  teamName?: string
  name?: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  members?: number
  teamSize?: number
  specialization: string
  vehicle?: string
  equipmentLevel?: string
  assignedMission?: string | null
  currentMissionId?: string | null
  destinationAsset?: string | null
  estimatedArrival?: string | null
  availability: string
  status: string
  healthScore?: number
  leadTechnician?: string
  contactNumber?: string
  baseWarehouseId?: string
  lastDeployment?: string
  lastUpdate: string
  markerType?: string
  markerColor?: string
  icon?: string
  category?: string
  importanceScore?: number
}

export interface Warehouse {
  id: string
  name: string
  cityId: string
  cityName: string
  latitude: number
  longitude: number
  storedGenerators?: number
  storedBatteryUnits?: number
  storedFuel?: number
  storedMedicalSupplies?: number
  storedFood?: number
  availableRepairTeams?: number
  capacitySQM?: number
  occupancyPercentage?: number
  generatorsInStock?: number
  batteriesInStock?: number
  fuelLitersInStock?: number
  sparePartsRating?: string
  status: string
  securityLevel?: string
  healthScore?: number
  lastInventoryUpdate?: string
  lastUpdate: string
  markerType?: string
  markerColor?: string
  icon?: string
  category?: string
  importanceScore?: number
}
