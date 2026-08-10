import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  message = 'Failed to load telemetry or operational metrics.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-6 text-center bg-svitlo-critical/5 border border-svitlo-critical/20 rounded-card text-svitlo-critical">
      <AlertTriangle className="w-8 h-8 mb-2" aria-hidden="true" />
      <p className="text-xs font-medium mb-3 text-svitlo-text-secondary">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-button bg-svitlo-critical/10 border border-svitlo-critical/30 text-xs font-semibold hover:bg-svitlo-critical/20 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-critical"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Retry Loading</span>
        </button>
      )}
    </div>
  )
}
