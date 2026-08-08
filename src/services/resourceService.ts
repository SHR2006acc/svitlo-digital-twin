import batteryUnitsData from '../../mock-data/02-resources/batteryUnits.json'
import fuelTrucksData from '../../mock-data/02-resources/fuelTrucks.json'
import generatorsData from '../../mock-data/02-resources/generators.json'
import repairTeamsData from '../../mock-data/02-resources/repairTeams.json'
import warehousesData from '../../mock-data/02-resources/warehouses.json'

import type { BatteryUnit, FuelTruck, GeneratorUnit, RepairTeam, Warehouse } from '@/types/resources'

export const resourceService = {
  async getGenerators(): Promise<GeneratorUnit[]> {
    return generatorsData as GeneratorUnit[]
  },

  async getGeneratorById(id: string): Promise<GeneratorUnit | undefined> {
    const list = await this.getGenerators()
    return list.find((item) => item.id === id)
  },

  async getFuelTrucks(): Promise<FuelTruck[]> {
    return fuelTrucksData as FuelTruck[]
  },

  async getFuelTruckById(id: string): Promise<FuelTruck | undefined> {
    const list = await this.getFuelTrucks()
    return list.find((item) => item.id === id)
  },

  async getBatteryUnits(): Promise<BatteryUnit[]> {
    return batteryUnitsData as BatteryUnit[]
  },

  async getBatteryUnitById(id: string): Promise<BatteryUnit | undefined> {
    const list = await this.getBatteryUnits()
    return list.find((item) => item.id === id)
  },

  async getRepairTeams(): Promise<RepairTeam[]> {
    return repairTeamsData as RepairTeam[]
  },

  async getRepairTeamById(id: string): Promise<RepairTeam | undefined> {
    const list = await this.getRepairTeams()
    return list.find((item) => item.id === id)
  },

  async getWarehouses(): Promise<Warehouse[]> {
    return warehousesData as Warehouse[]
  },

  async getWarehouseById(id: string): Promise<Warehouse | undefined> {
    const list = await this.getWarehouses()
    return list.find((item) => item.id === id)
  },
}
