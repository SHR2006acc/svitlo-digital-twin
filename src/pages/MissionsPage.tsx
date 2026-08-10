import { Compass, RefreshCw } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import {
  MissionDetailPanel,
  MissionFilters,
  MissionStats,
  MissionTable,
} from '@/components/missions'
import { Card } from '@/components/ui/Card'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useMissionsData } from '@/features/missions/useMissionsData'

export default function MissionsPage() {
  const {
    isLoading,
    isError,
    summary,
    statusOptions,
    cityOptions,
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
  } = useMissionsData()

  if (isLoading) {
    return (
      <AppShell pageTitle="Mission Coordination">
        <PageContainer>
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="w-48 h-6 rounded" />
                <Skeleton className="w-96 h-4 rounded" />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-16 rounded-xl" />
              ))}
            </div>
            <Skeleton className="h-24 rounded-xl" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[600px]">
              <Skeleton className="lg:col-span-7 h-full rounded-xl" />
              <Skeleton className="lg:col-span-5 h-full rounded-xl" />
            </div>
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  if (isError) {
    return (
      <AppShell pageTitle="Mission Coordination">
        <PageContainer>
          <ErrorState
            message="Failed to load emergency mission data from the operational service."
            onRetry={() => window.location.reload()}
          />
        </PageContainer>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="Mission Coordination">
      <PageContainer>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap pb-4 border-b border-svitlo-border/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/30 flex items-center justify-center text-svitlo-primary shrink-0 shadow-sm">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-svitlo-text-primary tracking-tight">
                  Mission Coordination & Resource Dispatch Center
                </h1>
                <p className="text-xs text-svitlo-text-muted mt-0.5 max-w-2xl">
                  Operational command for emergency field missions, generator logistics, fuel truck routing, engineering repairs, and multi-agency response teams across Ukraine.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-card border border-svitlo-border text-xs font-semibold text-svitlo-text-secondary hover:text-svitlo-text-primary hover:border-svitlo-border/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary shrink-0"
              aria-label="Refresh mission operational data"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Refresh Data
            </button>
          </div>

          {/* KPI Summary Banner */}
          <MissionStats summary={summary} />

          {/* Filters & Search */}
          <MissionFilters
            filters={filters}
            statusOptions={statusOptions}
            cityOptions={cityOptions}
            onPriority={setPriorityFilter}
            onStatus={setStatusFilter}
            onCity={setCityFilter}
            onSearch={setSearch}
            onReset={resetFilters}
            resultCount={filteredMissions.length}
          />

          {/* Main Layout: Mission Table + Mission Detail Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[640px]">
            {/* Table Panel (Left - 7 cols) */}
            <div className="lg:col-span-7 flex flex-col space-y-2">
              <div className="flex items-center justify-between px-1 text-[11px] font-bold text-svitlo-text-muted uppercase tracking-wider">
                <span>Active Operations Queue</span>
                <span className="font-mono text-svitlo-primary font-bold">
                  {filteredMissions.length} / {summary.total}
                </span>
              </div>

              <div className="flex-1 overflow-y-auto max-h-[720px] scrollbar-thin">
                <MissionTable
                  missions={filteredMissions}
                  selectedMissionId={selectedMissionId}
                  onSelectMission={setSelectedMissionId}
                />
              </div>
            </div>

            {/* Detail Panel (Right - 5 cols) */}
            <div className="lg:col-span-5">
              <Card hoverGlow={false} className="h-full p-0 overflow-hidden min-h-[500px]">
                {detail ? (
                  <MissionDetailPanel
                    detail={detail}
                    onClose={() => setSelectedMissionId(null)}
                    onApprove={approveMission}
                    onDispatch={dispatchMission}
                  />
                ) : (
                  <div className="h-full flex flex-col items-center justify-center p-8 text-center min-h-[480px]">
                    <div className="w-12 h-12 rounded-2xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary mb-3">
                      <Compass className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold text-svitlo-text-primary">
                      Select a Mission to Inspect Operations
                    </h3>
                    <p className="text-xs text-svitlo-text-muted max-w-sm mt-1 leading-relaxed">
                      Choose an emergency mission from the active operations queue on the left to review target infrastructure, assigned resource teams, live GPS route, playbook steps, and dispatch authorization.
                    </p>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  )
}
