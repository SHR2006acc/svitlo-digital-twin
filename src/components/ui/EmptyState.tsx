import type { ComponentType } from 'react'
import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  description?: string
  icon?: ComponentType<{ className?: string }>
}

export function EmptyState({
  title = 'No data available',
  description = 'Operational records will appear here as telemetric data flows in.',
  icon: IconComponent = Inbox,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-svitlo-card/40 border border-svitlo-border rounded-card">
      <div className="w-12 h-12 rounded-xl bg-svitlo-card border border-svitlo-border flex items-center justify-center text-svitlo-text-muted mb-3">
        <IconComponent className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-semibold text-svitlo-text-primary mb-1">{title}</h3>
      <p className="text-xs text-svitlo-text-muted max-w-sm">{description}</p>
    </div>
  )
}
