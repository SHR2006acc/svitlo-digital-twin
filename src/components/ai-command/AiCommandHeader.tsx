import { Activity, Bot, Clock3, Cpu, Radio } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { AiCommandHeaderView } from '@/features/ai-command/aiCommandTypes'
import { useSimulationStore } from '@/store/useSimulationStore'

interface AiCommandHeaderProps {
  header: AiCommandHeaderView
}

function formatTimestamp(value?: string): string {
  if (!value) return '—'
  try {
    return new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'UTC',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export function AiCommandHeader({ header }: AiCommandHeaderProps) {
  const simulationTime = useSimulationStore((s) => s.simulationTime)
  const isPaused = useSimulationStore((s) => s.isPaused)
  const runningSim = header.runningSimulations[0]
  const confidence =
    header.overallConfidence != null ? `${header.overallConfidence.toFixed(1)}%` : '—'

  return (
    <Card
      hoverGlow={false}
      className="bg-gradient-to-br from-svitlo-card/95 via-svitlo-secondary-bg/70 to-svitlo-card/90 border-svitlo-primary/25"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/35 flex items-center justify-center text-svitlo-primary shrink-0">
              <Cpu className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.18em] text-svitlo-primary font-semibold">
                Decision Support
              </p>
              <h1 className="text-xl sm:text-2xl font-bold text-svitlo-text-primary tracking-wide">
                AI Command Center
              </h1>
              <p className="text-xs text-svitlo-text-secondary mt-1 max-w-2xl leading-relaxed">
                Coordinator decision-support for situational assessment, recommendations, risk,
                and predictive guidance. Navigation only — no autonomous execution.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={header.systemStatus.systemLabel} />
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-svitlo-border bg-svitlo-background/50 text-svitlo-text-secondary">
              <Bot className="w-3.5 h-3.5 text-svitlo-primary" aria-hidden="true" />
              {header.systemStatus.activeModelCount}/{header.systemStatus.totalModelCount} models
              active
            </span>
            {runningSim ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-svitlo-critical/30 bg-svitlo-critical/10 text-svitlo-critical">
                <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                SIM: {runningSim.name ?? runningSim.id}
                {isPaused ? ' (Paused)' : ''}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-svitlo-success/25 bg-svitlo-success/10 text-svitlo-success">
                <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                Live operational posture
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 w-full lg:w-auto lg:min-w-[320px]">
          <MetricChip
            label="Overall Confidence"
            value={confidence}
            accent="text-svitlo-primary"
          />
          <MetricChip
            label="Critical Insights"
            value={String(header.criticalInsightCount)}
            accent="text-svitlo-critical"
          />
          <MetricChip
            label="Pending Recs"
            value={String(header.pendingRecommendationCount)}
            accent="text-svitlo-warning"
          />
          <MetricChip
            label="Critical Risks"
            value={String(header.criticalRiskCount)}
            accent="text-svitlo-critical"
          />
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-svitlo-border/70 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-svitlo-text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="w-3.5 h-3.5" aria-hidden="true" />
          AI last update: {formatTimestamp(header.lastUpdated)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          Simulation clock: {formatTimestamp(simulationTime)} UTC
        </span>
      </div>
    </Card>
  )
}

function MetricChip({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent: string
}) {
  return (
    <div className="rounded-xl border border-svitlo-border bg-svitlo-background/55 px-3 py-2.5">
      <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-semibold">
        {label}
      </div>
      <div className={`text-lg font-bold mt-0.5 ${accent}`}>{value}</div>
    </div>
  )
}
