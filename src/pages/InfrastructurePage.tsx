import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useInfrastructureData } from '@/features/infrastructure/useInfrastructureData'
import {
  InfrastructureKPIs,
  InfrastructureFilters,
  HospitalList,
  PowerStationList,
  ShelterList,
  SubstationList,
} from '@/components/infrastructure'

export default function InfrastructurePage() {
  const {
    isLoading,
    isError,
    refetch,
    cities,
    hospitals,
    powerStations,
    shelters,
    substations,
    kpis,
    selectedCityId,
    setSelectedCityId,
    statusFilter,
    setStatusFilter,
  } = useInfrastructureData()

  if (isLoading) {
    return (
      <AppShell pageTitle="Infrastructure">
        <PageContainer>
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <Skeleton className="h-64" />
              </div>
              <div className="lg:col-span-3 space-y-6">
                <Skeleton className="h-96" />
                <Skeleton className="h-96" />
              </div>
            </div>
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  if (isError) {
    return (
      <AppShell pageTitle="Infrastructure">
        <PageContainer>
          <div className="py-12">
            <ErrorState
              message="Unable to load infrastructure data (cities, hospitals, power stations, shelters, substations)."
              onRetry={refetch}
            />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="Infrastructure">
      <PageContainer>
        <div className="space-y-6">
          {/* KPI Cards */}
          <InfrastructureKPIs kpis={kpis} />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <InfrastructureFilters
                cities={cities}
                selectedCityId={selectedCityId}
                onCitySelect={setSelectedCityId}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
              />
            </div>

            {/* Asset Lists */}
            <div className="lg:col-span-3 space-y-6">
              <HospitalList hospitals={hospitals} />
              <PowerStationList powerStations={powerStations} />
              <ShelterList shelters={shelters} />
              <SubstationList substations={substations} />
            </div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  )
}
