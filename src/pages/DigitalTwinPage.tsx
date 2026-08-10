import { useMemo } from 'react'
import { Activity, Globe, ShieldAlert } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import {
  EntityDetailPanel,
  MapLayerControls,
  MapLegend,
  MapToolbar,
  MapView,
} from '@/components/digital-twin'
import { Card } from '@/components/ui/Card'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { useDigitalTwinData } from '@/features/digital-twin/useDigitalTwinData'

export default function DigitalTwinPage() {
  const {
    isLoading,
    isError,
    filteredEntities,
    cities,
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
  } = useDigitalTwinData()

  // Coords for camera fly-to when city is selected
  const selectedCityCoords = useMemo<[number, number] | null>(() => {
    if (!selectedCityId || !cities.length) return null
    const c = cities.find((city) => city.id === selectedCityId)
    return c && c.latitude && c.longitude ? [c.latitude, c.longitude] : null
  }, [selectedCityId, cities])

  const criticalCount = useMemo(
    () => filteredEntities.filter((e) => e.statusLevel === 'critical').length,
    [filteredEntities],
  )

  const warningCount = useMemo(
    () => filteredEntities.filter((e) => e.statusLevel === 'warning').length,
    [filteredEntities],
  )

  if (isLoading) {
    return (
      <AppShell pageTitle="Digital Twin">
        <PageContainer>
          <div className="space-y-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-[600px] w-full" />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  if (isError) {
    return (
      <AppShell pageTitle="Digital Twin">
        <PageContainer>
          <div className="py-12">
            <ErrorState message="Failed to load geospatial infrastructure and resource layers." />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="Digital Twin">
      <PageContainer>
        <div className="space-y-4 flex flex-col h-[calc(100vh-80px-48px)]">
          {/* Header Banner */}
          <Card className="bg-gradient-to-r from-svitlo-secondary-bg/90 via-svitlo-card/80 to-svitlo-secondary-bg/90 border-svitlo-primary/20 shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-semibold text-svitlo-primary uppercase tracking-widest flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    Geospatial Infrastructure Twin
                  </span>
                  <span className="text-svitlo-border" aria-hidden="true">•</span>
                  <span className="text-xs text-svitlo-text-muted">Ukraine Territory</span>
                </div>
                <h1 className="text-lg font-bold text-svitlo-text-primary tracking-tight">
                  Operational Command Map
                </h1>
              </div>

              {/* Status Pills */}
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-svitlo-critical/10 border border-svitlo-critical/30 text-svitlo-critical text-xs font-bold">
                  <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{criticalCount} Critical</span>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-svitlo-warning/10 border border-svitlo-warning/30 text-svitlo-warning text-xs font-bold">
                  <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{warningCount} Warning</span>
                </div>

                <StatusBadge status="Operational" />
              </div>
            </div>
          </Card>

          {/* Map Toolbar */}
          <div className="shrink-0">
            <MapToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              cities={cities}
              selectedCityId={selectedCityId}
              onCitySelect={setSelectedCityId}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              onResetView={() => {
                setSelectedCityId(null)
                setSelectedEntityId(null)
                setSearchQuery('')
                setStatusFilter('all')
              }}
              totalCount={filteredEntities.length}
            />
          </div>

          {/* dominant Map visual container with overlays */}
          <div className="relative flex-1 min-h-0 w-full rounded-xl overflow-hidden">
            <MapView
              entities={filteredEntities}
              selectedEntityId={selectedEntityId}
              onSelectEntity={setSelectedEntityId}
              selectedCityCoords={selectedCityCoords}
            />

            {/* Floating Layer Controls (Top Right) */}
            <div className="absolute top-4 right-4 z-[400] max-h-[calc(100%-2rem)] overflow-y-auto hidden md:block">
              <MapLayerControls
                visibility={layerVisibility}
                onToggleLayer={toggleLayer}
                onToggleAll={toggleAllLayers}
              />
            </div>

            {/* Floating Legend (Bottom Left) */}
            <div className="absolute bottom-4 left-4 z-[400] hidden md:block">
              <MapLegend />
            </div>

            {/* Entity Detail Panel Slide-Over (Top/Right side) */}
            {selectedEntity && (
              <div className="absolute top-4 right-4 md:right-72 z-[450] max-h-[calc(100%-2rem)] overflow-y-auto">
                <EntityDetailPanel
                  entity={selectedEntity}
                  onClose={() => setSelectedEntityId(null)}
                />
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </AppShell>
  )
}
