import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  PlayCircle,
  Shield,
  Sparkles,
  TrendingUp,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { MissionDetailView } from '@/features/missions/missionTypes'
import { MissionTimeline } from './MissionTimeline'
import { ResourceAssignmentsList } from './ResourceAssignmentsList'
import { MissionTrackingMap } from './MissionTrackingMap'

interface MissionDetailPanelProps {
  detail: MissionDetailView
  onClose: () => void
  onApprove: (id: string) => void
  onDispatch: (id: string) => void
}

function PriorityBadge({ priority }: { priority: string }) {
  const p = priority.toLowerCase()
  const cls =
    p === 'critical'
      ? 'bg-svitlo-critical/20 text-svitlo-critical border-svitlo-critical/40'
      : p === 'high'
        ? 'bg-orange-500/20 text-orange-400 border-orange-500/40'
        : p === 'medium'
          ? 'bg-svitlo-warning/20 text-svitlo-warning border-svitlo-warning/40'
          : 'bg-svitlo-info/20 text-svitlo-info border-svitlo-info/40'

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-wide ${cls}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full bg-current ${p === 'critical' ? 'animate-pulse' : ''}`}
        aria-hidden="true"
      />
      {priority}
    </span>
  )
}

function Field({ label, value }: { label: string; value?: unknown }) {
  if (value === undefined || value === null || value === '') return null
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] font-semibold text-svitlo-text-muted uppercase tracking-wider">
        {label}
      </span>
      <span className="text-xs text-svitlo-text-primary break-words">{String(value)}</span>
    </div>
  )
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: React.ComponentType<any>
  children?: React.ReactNode
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-1.5 text-[10px] font-bold text-svitlo-text-muted uppercase tracking-widest pb-1.5 border-b border-svitlo-border/60">
        <Icon className="w-3.5 h-3.5 text-svitlo-primary" aria-hidden="true" />
        {title}
      </div>
      {children}
    </div>
  )
}

export function MissionDetailPanel({
  detail,
  onClose,
  onApprove,
  onDispatch,
}: MissionDetailPanelProps) {
  const { mission, playbook, timeline, resourceAssignments } = detail

  const isPending =
    mission.status.toLowerCase().includes('pending') ||
    mission.status.toLowerCase().includes('draft')
  const isApproved = mission.status.toLowerCase() === 'approved'

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3 border-b border-svitlo-border shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <PriorityBadge priority={mission.priority} />
            <StatusBadge status={mission.status} />
            <span className="text-[10px] font-mono text-svitlo-text-muted">{mission.id}</span>
          </div>
          <h2 className="text-sm font-bold text-svitlo-text-primary leading-snug">
            {mission.title}
          </h2>
          <p className="text-[11px] text-svitlo-text-muted mt-0.5 leading-relaxed">
            {mission.description}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-svitlo-text-muted hover:text-svitlo-text-primary hover:bg-svitlo-background/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary shrink-0"
          aria-label="Close mission details"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-5">
        {/* Dispatch Approval Action Bar */}
        {(isPending || isApproved) && (
          <div className="p-3 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/30 flex items-center justify-between gap-3 flex-wrap">
            <div className="min-w-0">
              <span className="text-xs font-bold text-svitlo-primary block">
                Coordinator Dispatch Action Required
              </span>
              <span className="text-[11px] text-svitlo-text-secondary">
                {isPending
                  ? 'Review AI recommendation and operational plan to approve dispatch.'
                  : 'Mission approved. Dispatch operational field teams and resources.'}
              </span>
            </div>
            {isPending && (
              <button
                type="button"
                onClick={() => onApprove(mission.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-primary text-svitlo-background text-xs font-bold hover:bg-svitlo-primary-hover transition-colors shrink-0 shadow-sm"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Approve Mission
              </button>
            )}
            {isApproved && (
              <button
                type="button"
                onClick={() => onDispatch(mission.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-primary text-svitlo-background text-xs font-bold hover:bg-svitlo-primary-hover transition-colors shrink-0 shadow-sm"
              >
                <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Dispatch Field Team
              </button>
            )}
          </div>
        )}

        {/* Target Asset & Metrics */}
        <Section title="Target & Impact Metrics" icon={Shield}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            <Field label="Destination Asset" value={mission.destinationAssetId} />
            <Field label="Asset Type" value={mission.destinationAssetType} />
            {mission.affectedPopulation ? (
              <Field
                label="Protected Population"
                value={`${mission.affectedPopulation.toLocaleString()} people`}
              />
            ) : null}
            {mission.estimatedEnergyRecovery ? (
              <Field
                label="Energy Recovery"
                value={`${mission.estimatedEnergyRecovery} MWh`}
              />
            ) : null}
            {mission.estimatedEconomicBenefit ? (
              <Field
                label="Economic Benefit"
                value={`$${mission.estimatedEconomicBenefit.toLocaleString()}`}
              />
            ) : null}
            {mission.estimatedCost ? (
              <Field label="Est. Cost" value={`$${mission.estimatedCost.toLocaleString()}`} />
            ) : null}
            {mission.riskScore !== undefined ? (
              <Field label="Risk Score" value={`${mission.riskScore} / 100`} />
            ) : null}
            {mission.successProbability !== undefined ? (
              <Field label="Success Probability" value={`${mission.successProbability}%`} />
            ) : null}
          </div>
        </Section>

        {/* AI Recommendation Context */}
        {!!(mission.aiRecommendation || mission.decisionExplanation) && (
          <Section title="AI Recommendation Context" icon={Sparkles}>
            <div className="p-3 rounded-xl bg-svitlo-primary/5 border border-svitlo-primary/20 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-svitlo-primary">
                <span>AI Anomaly Strategy</span>
                {Boolean(mission.aiConfidence) && (
                  <span>Confidence: {String(mission.aiConfidence)}%</span>
                )}
              </div>
              {Boolean(mission.aiRecommendation) && (
                <p className="text-[11px] text-svitlo-text-secondary leading-relaxed">
                  {String(mission.aiRecommendation)}
                </p>
              )}
              {Boolean(mission.decisionExplanation) && (
                <p className="text-[11px] text-svitlo-text-muted leading-relaxed">
                  {String(mission.decisionExplanation)}
                </p>
              )}
              {(mission.recommendedOperatorActions as string[] | undefined)?.length && (
                <div className="pt-1.5 border-t border-svitlo-primary/10">
                  <span className="text-[10px] font-bold text-svitlo-text-muted uppercase tracking-wider block mb-1">
                    Recommended Actions
                  </span>
                  <ul className="space-y-1 text-[11px] text-svitlo-text-secondary list-disc pl-4">
                    {(mission.recommendedOperatorActions as string[]).map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Section>
        )}

        {/* Live Route Tracking Map */}
        <Section title="Geographic Navigation & GPS" icon={Globe}>
          <MissionTrackingMap mission={mission} />
        </Section>

        {/* Resource Assignments */}
        <Section title="Assigned Operational Resources" icon={Wrench}>
          <ResourceAssignmentsList assignments={resourceAssignments} />
        </Section>

        {/* Playbook Steps */}
        {playbook && (
          <Section title={`Playbook: ${playbook.name || playbook.title || playbook.id}`} icon={Zap}>
            <div className="space-y-1.5">
              {playbook.steps && playbook.steps.length > 0 ? (
                playbook.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-svitlo-background/40 border border-svitlo-border/40 text-xs flex items-start gap-2"
                  >
                    <span className="w-5 h-5 rounded-full bg-svitlo-primary/10 border border-svitlo-primary/30 flex items-center justify-center text-[10px] font-bold text-svitlo-primary shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold text-svitlo-text-primary">
                        {typeof step === 'string' ? step : step.title || `Step ${idx + 1}`}
                      </div>
                      {typeof step !== 'string' && step.description && (
                        <div className="text-[11px] text-svitlo-text-muted mt-0.5">
                          {step.description}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-svitlo-text-muted italic">
                  Standard operating procedure playbook loaded.
                </div>
              )}
            </div>
          </Section>
        )}

        {/* Timeline Events */}
        <Section title="Event Timeline History" icon={Clock}>
          <MissionTimeline timeline={timeline} />
        </Section>

        {/* Cross-Module Links */}
        <Section title="Cross-Module Navigation" icon={Globe}>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/digital-twin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-primary/10 border border-svitlo-primary/30 text-svitlo-primary text-xs font-semibold hover:bg-svitlo-primary/20 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              Digital Twin Map
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
            {mission.triggerAlertId && (
              <Link
                to="/alerts"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-card border border-svitlo-border text-svitlo-text-secondary text-xs font-semibold hover:text-svitlo-text-primary transition-colors"
              >
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                Alerts ({mission.triggerAlertId})
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}
            <Link
              to="/infrastructure"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-card border border-svitlo-border text-svitlo-text-secondary text-xs font-semibold hover:text-svitlo-text-primary transition-colors"
            >
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              Infrastructure
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-card border border-svitlo-border text-svitlo-text-secondary text-xs font-semibold hover:text-svitlo-text-primary transition-colors"
            >
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              Analytics
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        </Section>
      </div>
    </div>
  )
}
