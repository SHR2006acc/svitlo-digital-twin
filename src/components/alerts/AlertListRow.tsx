import { Clock, MapPin } from 'lucide-react'
import type { EnrichedAlertView } from '@/features/alerts/alertTypes'

interface AlertListRowProps {
  alert: EnrichedAlertView
  isSelected: boolean
  onSelect: (id: string) => void
}

function getSeverityClasses(severity: string) {
  switch (severity.toLowerCase()) {
    case 'critical':
      return {
        border: 'border-l-svitlo-critical',
        badge: 'bg-svitlo-critical/15 text-svitlo-critical border-svitlo-critical/30',
        dot: 'bg-svitlo-critical animate-pulse',
      }
    case 'high':
      return {
        border: 'border-l-orange-500',
        badge: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
        dot: 'bg-orange-400',
      }
    case 'medium':
      return {
        border: 'border-l-svitlo-warning',
        badge: 'bg-svitlo-warning/15 text-svitlo-warning border-svitlo-warning/30',
        dot: 'bg-svitlo-warning',
      }
    default: // low
      return {
        border: 'border-l-blue-500',
        badge: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
        dot: 'bg-blue-400',
      }
  }
}

function formatRelativeTime(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime()
  const h = Math.floor(diff / 3_600_000)
  const d = Math.floor(h / 24)
  if (d > 0) return `${d}d ago`
  if (h > 0) return `${h}h ago`
  const m = Math.floor(diff / 60_000)
  return m > 0 ? `${m}m ago` : 'just now'
}

export function AlertListRow({ alert, isSelected, onSelect }: AlertListRowProps) {
  const cls = getSeverityClasses(alert.severity)

  return (
    <button
      type="button"
      onClick={() => onSelect(alert.id)}
      aria-pressed={isSelected}
      aria-label={`Alert ${alert.id}: ${alert.alertTypeName}, severity ${alert.severity}`}
      className={`w-full text-left border-l-[3px] ${cls.border} rounded-r-lg transition-all duration-150 px-3 py-2.5 ${
        isSelected
          ? 'bg-svitlo-primary/10 border-t border-r border-b border-svitlo-primary/30'
          : 'bg-svitlo-card/50 hover:bg-svitlo-card/80 border-t border-r border-b border-svitlo-border/50 hover:border-svitlo-border'
      }`}
    >
      {/* Top row: badge + id + time */}
      <div className="flex items-center justify-between gap-2 mb-1">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold border uppercase shrink-0 ${cls.badge}`}>
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cls.dot}`} aria-hidden="true" />
            {alert.severity}
          </span>
          <span className="text-[10px] font-mono text-svitlo-text-muted truncate">{alert.id}</span>
        </div>
        <span className="flex items-center gap-1 text-[10px] text-svitlo-text-muted shrink-0">
          <Clock className="w-3 h-3" aria-hidden="true" />
          {formatRelativeTime(alert.timestamp)}
        </span>
      </div>

      {/* Alert type name */}
      <div className="text-xs font-semibold text-svitlo-text-primary truncate mb-0.5">
        {alert.alertTypeName}
      </div>

      {/* Location + asset */}
      <div className="flex items-center gap-1 text-[10px] text-svitlo-text-muted">
        <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span className="truncate">
          {alert.cityName} • {alert.assetType} {alert.assetId}
        </span>
      </div>

      {/* Status pill */}
      <div className="mt-1.5">
        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border border-svitlo-border/50 text-svitlo-text-secondary bg-svitlo-background/40">
          {alert.status}
        </span>
      </div>
    </button>
  )
}
