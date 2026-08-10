import { AlertTriangle, RefreshCw } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import {
  AlertDetailPanel,
  AlertFiltersBar,
  AlertListRow,
  AlertSummaryBanner,
  CriticalAlertsBanner,
} from '@/components/alerts'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAlertsData } from '@/features/alerts/useAlertsData'

export default function AlertsPage() {
  const {
    isLoading,
    isError,
    summary,
    statusOptions,
    filteredAlerts,
    criticalAlerts,
    selectedAlertId,
    setSelectedAlertId,
    detail,
    filters,
    setSeverityFilter,
    setStatusFilter,
    setSearch,
    resetFilters,
  } = useAlertsData()

  if (isLoading) {
    return (
      <AppShell pageTitle="Alerts & Incident Management">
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
              <Skeleton className="lg:col-span-5 h-full rounded-xl" />
              <Skeleton className="lg:col-span-7 h-full rounded-xl" />
            </div>
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  if (isError) {
    return (
      <AppShell pageTitle="Alerts & Incident Management">
        <PageContainer>
          <ErrorState
            message="Failed to load telemetry or operational metrics from the alert service."
            onRetry={() => window.location.reload()}
          />
        </PageContainer>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="Alerts & Incident Management">
      <PageContainer>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap pb-4 border-b border-svitlo-border/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-svitlo-critical/10 border border-svitlo-critical/30 flex items-center justify-center text-svitlo-critical shrink-0 shadow-sm">
                <AlertTriangle className="w-5 h-5 animate-pulse" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-svitlo-text-primary tracking-tight">
                  Alerts & Incident Management Center
                </h1>
                <p className="text-xs text-svitlo-text-muted mt-0.5 max-w-2xl">
                  Real-time telemetry anomaly monitoring, severe incident cascade tracking, and multi-agency emergency response coordination across all Ukrainian operational sectors.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-card border border-svitlo-border text-xs font-semibold text-svitlo-text-secondary hover:text-svitlo-text-primary hover:border-svitlo-border/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary shrink-0"
              aria-label="Refresh telemetry alerts"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Refresh Feed
            </button>
          </div>

          {/* Critical alerts banner (if any critical alerts exist) */}
          <CriticalAlertsBanner
            criticalAlerts={criticalAlerts}
            onSelectAlert={setSelectedAlertId}
            selectedAlertId={selectedAlertId}
          />

          {/* KPI Summary Banner */}
          <AlertSummaryBanner summary={summary} />

          {/* Search & Filters */}
          <AlertFiltersBar
            filters={filters}
            statusOptions={statusOptions}
            onSeverity={setSeverityFilter}
            onStatus={setStatusFilter}
            onSearch={setSearch}
            onReset={resetFilters}
            resultCount={filteredAlerts.length}
          />

          {/* Main Content Area: Split View (List + Detail) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[640px]">
            {/* Left Panel: Alert List */}
            <div className="lg:col-span-5 flex flex-col space-y-2">
              <div className="flex items-center justify-between px-1 text-[11px] font-bold text-svitlo-text-muted uppercase tracking-wider">
                <span>Active Telemetry Feed</span>
                <span className="font-mono text-svitlo-primary font-bold">
                  {filteredAlerts.length} / {summary.total}
                </span>
              </div>

              {filteredAlerts.length === 0 ? (
                <Card className="flex-1 flex items-center justify-center p-8 text-center">
                  <EmptyState
                    title="No Alerts Match Filters"
                    description="Try adjusting your severity filter, status selection, or search query to view active telemetry alerts."
                  />
                </Card>
              ) : (
                <div className="flex-1 space-y-2 overflow-y-auto max-h-[720px] pr-1 scrollbar-thin">
                  {filteredAlerts.map((alert) => (
                    <AlertListRow
                      key={alert.id}
                      alert={alert}
                      isSelected={selectedAlertId === alert.id}
                      onSelect={setSelectedAlertId}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right Panel: Alert Detail View */}
            <div className="lg:col-span-7">
              <Card hoverGlow={false} className="h-full p-0 overflow-hidden min-h-[500px]">
                {detail ? (
                  <AlertDetailPanel
                    detail={detail}
                    onClose={() => setSelectedAlertId(null)}
                  />
                ) : (
                  <div className="h-full flex flex-col items-center justify-center p-8 text-center min-h-[480px]">
                    <div className="w-12 h-12 rounded-2xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary mb-3">
                      <AlertTriangle className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold text-svitlo-text-primary">
                      Select an Alert to View Operational Details
                    </h3>
                    <p className="text-xs text-svitlo-text-muted max-w-sm mt-1 leading-relaxed">
                      Choose an alert from the telemetry feed on the left to inspect root-cause analysis, affected assets, cascade level, incident timeline, and dispatch options.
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
