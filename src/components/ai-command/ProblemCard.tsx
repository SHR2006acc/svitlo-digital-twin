import { ArrowRight, AlertTriangle, Clock, Users, Zap } from 'lucide-react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { OperationalProblem } from '@/features/ai-command/aiCommandTypes'

interface ProblemCardProps {
  problem: OperationalProblem
  selected?: boolean
  onSelect?: () => void
}

function formatTime(minutes: number | undefined): string {
  if (minutes === undefined) return 'N/A'
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }
  return `${minutes}m`
}

export function ProblemCard({ problem, selected = false, onSelect }: ProblemCardProps) {
  const { metrics } = problem

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left rounded-xl border p-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
        selected
          ? 'border-svitlo-primary/50 bg-svitlo-primary/10 shadow-glow'
          : 'border-svitlo-border bg-svitlo-background/45 hover:border-svitlo-primary/30 hover:bg-svitlo-primary/5'
      }`}
      aria-pressed={selected}
      aria-label={`${problem.title} - ${problem.description}. Priority: ${problem.priority}. City: ${problem.cityLabel || problem.cityId}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <StatusBadge status={problem.priority} />
            <span className="text-[10px] font-mono text-svitlo-text-muted">{problem.id}</span>
          </div>
          <h3 className="text-sm font-bold text-svitlo-text-primary leading-snug">{problem.title}</h3>
          <p className="text-xs text-svitlo-text-secondary mt-1">{problem.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        {metrics.riskScore !== undefined && (
          <div className="flex items-center gap-1.5 text-xs">
            <AlertTriangle className="w-3.5 h-3.5 text-svitlo-warning shrink-0" aria-hidden="true" />
            <span className="text-svitlo-text-muted">Risk:</span>
            <span className="font-semibold text-svitlo-text-primary">{metrics.riskScore}</span>
          </div>
        )}
        {metrics.affectedPopulation !== undefined && (
          <div className="flex items-center gap-1.5 text-xs">
            <Users className="w-3.5 h-3.5 text-svitlo-critical shrink-0" aria-hidden="true" />
            <span className="text-svitlo-text-muted">Affected:</span>
            <span className="font-semibold text-svitlo-text-primary">
              {metrics.affectedPopulation.toLocaleString()}
            </span>
          </div>
        )}
        {metrics.predictedFailureMinutes !== undefined && metrics.predictedFailureMinutes > 0 && (
          <div className="flex items-center gap-1.5 text-xs">
            <Clock className="w-3.5 h-3.5 text-svitlo-warning shrink-0" aria-hidden="true" />
            <span className="text-svitlo-text-muted">Failure in:</span>
            <span className="font-semibold text-svitlo-text-primary">
              {formatTime(metrics.predictedFailureMinutes)}
            </span>
          </div>
        )}
        {metrics.estimatedRecoveryMinutes !== undefined && (
          <div className="flex items-center gap-1.5 text-xs">
            <Clock className="w-3.5 h-3.5 text-svitlo-success shrink-0" aria-hidden="true" />
            <span className="text-svitlo-text-muted">Recovery:</span>
            <span className="font-semibold text-svitlo-text-primary">
              {formatTime(metrics.estimatedRecoveryMinutes)}
            </span>
          </div>
        )}
        {metrics.batteryLevel !== undefined && (
          <div className="flex items-center gap-1.5 text-xs">
            <Zap className="w-3.5 h-3.5 text-svitlo-warning shrink-0" aria-hidden="true" />
            <span className="text-svitlo-text-muted">Battery:</span>
            <span className="font-semibold text-svitlo-text-primary">{metrics.batteryLevel}%</span>
          </div>
        )}
        {metrics.powerDemand !== undefined && (
          <div className="flex items-center gap-1.5 text-xs">
            <Zap className="w-3.5 h-3.5 text-svitlo-info shrink-0" aria-hidden="true" />
            <span className="text-svitlo-text-muted">Demand:</span>
            <span className="font-semibold text-svitlo-text-primary">{metrics.powerDemand} kW</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/60">
        <span className="text-[10px] text-svitlo-text-muted">
          {problem.cityLabel || problem.cityId}
        </span>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-svitlo-primary">
          <span>Analyze with AI</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
      </div>
    </button>
  )
}
