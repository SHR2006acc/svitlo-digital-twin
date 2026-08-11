import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { infrastructureService } from '@/services/infrastructureService'

export function useInfrastructureData() {
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null)
  const [selectedAssetType, setSelectedAssetType] = useState<'all' | 'hospitals' | 'powerStations' | 'shelters' | 'substations'>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  // Queries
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

  const sheltersQuery = useQuery({
    queryKey: queryKeys.infrastructure.shelters(),
    queryFn: () => infrastructureService.getShelters(),
  })

  const substationsQuery = useQuery({
    queryKey: queryKeys.infrastructure.substations(),
    queryFn: () => infrastructureService.getSubstations(),
  })

  const isLoading = 
    citiesQuery.isLoading || 
    hospitalsQuery.isLoading || 
    powerStationsQuery.isLoading || 
    sheltersQuery.isLoading || 
    substationsQuery.isLoading

  const isError = 
    citiesQuery.isError || 
    hospitalsQuery.isError || 
    powerStationsQuery.isError || 
    sheltersQuery.isError || 
    substationsQuery.isError

  const data = useMemo(() => {
    const cities = citiesQuery.data ?? []
    const hospitals = hospitalsQuery.data ?? []
    const powerStations = powerStationsQuery.data ?? []
    const shelters = sheltersQuery.data ?? []
    const substations = substationsQuery.data ?? []

    // Filter by city
    const filteredHospitals = selectedCityId 
      ? hospitals.filter(h => h.cityId === selectedCityId)
      : hospitals

    const filteredPowerStations = selectedCityId
      ? powerStations.filter(p => p.cityId === selectedCityId)
      : powerStations

    const filteredShelters = selectedCityId
      ? shelters.filter(s => s.cityId === selectedCityId)
      : shelters

    const filteredSubstations = selectedCityId
      ? substations.filter(s => s.cityId === selectedCityId)
      : substations

    // Filter by status
    const statusFilteredHospitals = statusFilter === 'all'
      ? filteredHospitals
      : filteredHospitals.filter(h => h.status.toLowerCase() === statusFilter.toLowerCase())

    const statusFilteredPowerStations = statusFilter === 'all'
      ? filteredPowerStations
      : filteredPowerStations.filter(p => p.status.toLowerCase() === statusFilter.toLowerCase())

    const statusFilteredShelters = statusFilter === 'all'
      ? filteredShelters
      : filteredShelters.filter(s => s.status.toLowerCase() === statusFilter.toLowerCase())

    const statusFilteredSubstations = statusFilter === 'all'
      ? filteredSubstations
      : filteredSubstations.filter(s => s.status.toLowerCase() === statusFilter.toLowerCase())

    // KPIs
    const totalHospitals = hospitals.length
    const totalPowerStations = powerStations.length
    const totalShelters = shelters.length
    const totalSubstations = substations.length
    const criticalInfrastructure = hospitals.filter(h => h.criticalInfrastructure).length +
      powerStations.filter(p => p.criticalInfrastructure).length +
      substations.filter(s => s.criticalInfrastructure).length

    const highRiskAssets = hospitals.filter(h => h.riskScore > 60).length +
      powerStations.filter(p => p.riskScore > 60).length +
      shelters.filter(s => s.riskScore > 60).length +
      substations.filter(s => s.riskScore > 60).length

    const operationalAssets = hospitals.filter(h => h.status.toLowerCase() === 'operational').length +
      powerStations.filter(p => p.status.toLowerCase() === 'operational').length +
      shelters.filter(s => s.status.toLowerCase() === 'operational').length +
      substations.filter(s => s.status.toLowerCase() === 'operational').length

    return {
      cities,
      hospitals: statusFilteredHospitals,
      powerStations: statusFilteredPowerStations,
      shelters: statusFilteredShelters,
      substations: statusFilteredSubstations,
      kpis: {
        totalHospitals,
        totalPowerStations,
        totalShelters,
        totalSubstations,
        criticalInfrastructure,
        highRiskAssets,
        operationalAssets,
      },
    }
  }, [
    citiesQuery.data,
    hospitalsQuery.data,
    powerStationsQuery.data,
    sheltersQuery.data,
    substationsQuery.data,
    selectedCityId,
    statusFilter,
  ])

  const refetch = () => {
    citiesQuery.refetch()
    hospitalsQuery.refetch()
    powerStationsQuery.refetch()
    sheltersQuery.refetch()
    substationsQuery.refetch()
  }

  return {
    isLoading,
    isError,
    refetch,
    selectedCityId,
    setSelectedCityId,
    selectedAssetType,
    setSelectedAssetType,
    statusFilter,
    setStatusFilter,
    ...data,
  }
}
