import { AlertTriangle, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { EnrichedAlert } from '@/features/dashboard/dashboardTypes'

interface AlertSummaryProps {
  alerts: EnrichedAlert[]
}

const SEVERITY_STYLES: Record<string, { dot: string; text: string; badge: string }> = {
  critical: {
    dot: 'bg-svitlo-critical',
    text: 'text-svitlo-critical',
    badge: 'bg-svitlo-critical/10 border-svitlo-critical/30 text-svitlo-critical',
  },
  high: {
    dot: 'bg-svitlo-warning',
    text: 'text-svitlo-warning',
    badge: 'bg-svitlo-warning/10 border-svitlo-warning/30 text-svitlo-warning',
  },
  medium: {
    dot: 'bg-svitlo-info',
    text: 'text-svitlo-info',
    badge: 'bg-svitlo-info/10 border-svitlo-info/30 text-svitlo-info',
  },
  low: {
    dot: 'bg-svitlo-text-muted',
    text: 'text-svitlo-text-muted',
    badge: 'bg-svitlo-card border-svitlo-border text-svitlo-text-muted',
  },
}

function getStyle(severity: string) {
  return SEVERITY_STYLES[severity.toLowerCase()] ?? SEVERITY_STYLES['medium']
}

function timeAgo(timestamp: string): string {
  const diffMs = Date.now() - new Date(timestamp).getTime()
  const diffH = Math.floor(diffMs / 3600000)
  const diffM = Math.floor(diffMs / 60000)
  if (diffH >= 24) return `${Math.floor(diffH / 24)}d ago`
  if (diffH > 0) return `${diffH}h ago`
  return `${diffM}m ago`
}

export function AlertSummary({ alerts }: AlertSummaryProps) {
  return (
    <Card className="h-full">
      <SectionHeader
        title="Critical Alerts"
        subtitle="Active high-priority incidents"
        icon={AlertTriangle}
        actionLink="/alerts"
        actionLabel="All Alerts"
      />

      {alerts.length === 0 ? (
        <EmptyState
          title="No active critical alerts"
          description="The system will surface active alerts here as they are detected."
          icon={Bell}
        />
      ) : (
        <div className="space-y-2.5">
          {alerts.map((alert) => {
            const style = getStyle(alert.severity)
            return (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 rounded-xl bg-svitlo-background/60 border border-svitlo-border hover:border-svitlo-primary/20 transition-colors"
              >
                {/* Severity dot */}
                <div className="flex items-center justify-center mt-0.5">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${style.dot} ring-2 ring-current/20`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${style.badge}`}>
                      {alert.severity}
                    </span>
                    <span className="text-[11px] font-semibold text-svitlo-text-primary truncate">
                      {alert.alertTypeName}
                    </span>
                  </div>
                  <div className="text-[11px] text-svitlo-text-muted mt-0.5 flex items-center gap-2 flex-wrap">
                    <span className="truncate">{alert.assetType} • {alert.cityName}</span>
                    {alert.affectedPopulation && (
                      <span className="text-svitlo-text-secondary whitespace-nowrap">
                        {alert.affectedPopulation.toLocaleString()} affected
                      </span>
                    )}
                  </div>
                </div>

                {/* Time */}
                <div className="shrink-0 text-[11px] text-svitlo-text-muted whitespace-nowrap">
                  {timeAgo(alert.timestamp)}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {alerts.length > 0 && (
        <div className="mt-3 pt-3 border-t border-svitlo-border/60">
          <Link
            to="/alerts"
            className="text-xs font-semibold text-svitlo-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary rounded"
          >
            Manage all alerts →
          </Link>
        </div>
      )}
    </Card>
  )
}
