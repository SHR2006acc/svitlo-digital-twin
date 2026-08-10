import { AlertTriangle, ChevronRight } from 'lucide-react'
import type { EnrichedAlertView } from '@/features/alerts/alertTypes'

interface CriticalAlertsBannerProps {
  criticalAlerts: EnrichedAlertView[]
  onSelectAlert: (id: string) => void
  selectedAlertId: string | null
}

export function CriticalAlertsBanner({
  criticalAlerts,
  onSelectAlert,
  selectedAlertId,
}: CriticalAlertsBannerProps) {
  if (criticalAlerts.length === 0) return null

  return (
    <div
      className="border border-svitlo-critical/40 rounded-xl bg-svitlo-critical/5 p-3"
      role="alert"
      aria-live="polite"
      aria-label={`${criticalAlerts.length} critical alerts`}
    >
      <div className="flex items-center gap-2 mb-2.5">
        <AlertTriangle className="w-4 h-4 text-svitlo-critical animate-pulse shrink-0" aria-hidden="true" />
        <span className="text-xs font-bold text-svitlo-critical uppercase tracking-wider">
          {criticalAlerts.length} Critical Alert{criticalAlerts.length > 1 ? 's' : ''} — Immediate Action Required
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        {criticalAlerts.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onSelectAlert(a.id)}
            aria-pressed={selectedAlertId === a.id}
            className={`flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left transition-colors ${
              selectedAlertId === a.id
                ? 'bg-svitlo-critical/20 border border-svitlo-critical/50'
                : 'bg-svitlo-background/50 border border-svitlo-critical/20 hover:bg-svitlo-critical/10'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-svitlo-critical">{a.alertTypeName}</span>
                <span className="text-[10px] font-mono text-svitlo-text-muted shrink-0">{a.id}</span>
              </div>
              <div className="text-[10px] text-svitlo-text-muted mt-0.5 truncate">
                {a.cityName} • {a.assetType} {a.assetId}
                {a.affectedPopulation ? ` • ${(a.affectedPopulation as number).toLocaleString()} affected` : ''}
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-svitlo-critical/70 shrink-0" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  )
}
