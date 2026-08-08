import { Bell } from 'lucide-react'

interface NotificationIndicatorProps {
  criticalCount?: number
}

export function NotificationIndicator({ criticalCount = 0 }: NotificationIndicatorProps) {
  const hasAlerts = Boolean(criticalCount && criticalCount > 0)
  const ariaText = hasAlerts
    ? `Critical alerts notification. ${criticalCount} active critical alerts.`
    : 'System notifications'
  const titleText = hasAlerts ? `${criticalCount} Critical Alerts` : 'Notifications'

  return (
    <button
      type="button"
      className="relative p-2 rounded-lg bg-svitlo-card/60 border border-svitlo-border text-svitlo-text-secondary hover:text-svitlo-primary hover:border-svitlo-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary"
      aria-label={ariaText}
      title={titleText}
    >
      <Bell className="w-4 h-4" aria-hidden="true" />
      {hasAlerts && (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-svitlo-critical px-1 text-[10px] font-bold text-white shadow-critical">
          {criticalCount}
        </span>
      )}
    </button>
  )
}
