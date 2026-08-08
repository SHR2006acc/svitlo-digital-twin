import citiesData from '../../mock-data/01-infrastructure/cities.json'
import hospitalsData from '../../mock-data/01-infrastructure/hospitals.json'
import powerStationsData from '../../mock-data/01-infrastructure/powerStations.json'
import sheltersData from '../../mock-data/01-infrastructure/shelters.json'
import substationsData from '../../mock-data/01-infrastructure/substations.json'

import type { City, Hospital, PowerStation, Shelter, Substation } from '@/types/infrastructure'

export const infrastructureService = {
  async getCities(): Promise<City[]> {
    return citiesData as City[]
  },

  async getCityById(id: string): Promise<City | undefined> {
    const cities = await this.getCities()
    return cities.find((city) => city.id === id)
  },

  async getHospitals(): Promise<Hospital[]> {
    return hospitalsData as Hospital[]
  },

  async getHospitalById(id: string): Promise<Hospital | undefined> {
    const hospitals = await this.getHospitals()
    return hospitals.find((h) => h.id === id)
  },

  async getPowerStations(): Promise<PowerStation[]> {
    return powerStationsData as PowerStation[]
  },

  async getPowerStationById(id: string): Promise<PowerStation | undefined> {
    const stations = await this.getPowerStations()
    return stations.find((s) => s.id === id)
  },

  async getShelters(): Promise<Shelter[]> {
    return sheltersData as Shelter[]
  },

  async getShelterById(id: string): Promise<Shelter | undefined> {
    const shelters = await this.getShelters()
    return shelters.find((s) => s.id === id)
  },

  async getSubstations(): Promise<Substation[]> {
    return substationsData as Substation[]
  },

  async getSubstationById(id: string): Promise<Substation | undefined> {
    const substations = await this.getSubstations()
    return substations.find((sub) => sub.id === id)
  },
}
