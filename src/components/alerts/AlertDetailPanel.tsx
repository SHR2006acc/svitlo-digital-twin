import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Clock,
  ClipboardList,
  Globe,
  MapPin,
  Navigation,
  ShieldAlert,
  Tag,
  TrendingUp,
  Truck,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { AlertDetailView } from '@/features/alerts/alertTypes'

interface AlertDetailPanelProps {
  detail: AlertDetailView
  onClose: () => void
}

function SeverityChip({ severity }: { severity: string }) {
  const s = severity.toLowerCase()
  const cls =
    s === 'critical'
      ? 'bg-svitlo-critical/20 text-svitlo-critical border-svitlo-critical/40'
      : s === 'high'
        ? 'bg-orange-500/20 text-orange-400 border-orange-500/40'
        : s === 'medium'
          ? 'bg-svitlo-warning/20 text-svitlo-warning border-svitlo-warning/40'
          : 'bg-blue-500/20 text-blue-400 border-blue-500/40'
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-wide ${cls}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full bg-current ${s === 'critical' ? 'animate-pulse' : ''}`}
        aria-hidden="true"
      />
      {severity}
    </span>
  )
}

function Field({ label, value }: { label: string; value?: string | number | null }) {
  if (!value && value !== 0) return null
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] font-semibold text-svitlo-text-muted uppercase tracking-wider">{label}</span>
      <span className="text-xs text-svitlo-text-primary break-words">{String(value)}</span>
    </div>
  )
}

function Section({ title, icon: Icon, children }: { title: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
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

export function AlertDetailPanel({ detail, onClose }: AlertDetailPanelProps) {
  const { alert, incident, relatedAlerts, timeline, response } = detail

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3 border-b border-svitlo-border shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <SeverityChip severity={alert.severity} />
            <span className="text-[10px] font-mono text-svitlo-text-muted">{alert.id}</span>
          </div>
          <h2 className="text-sm font-bold text-svitlo-text-primary leading-snug">{alert.alertTypeName}</h2>
          {alert.alertTypeDescription && (
            <p className="text-[11px] text-svitlo-text-muted mt-0.5 leading-relaxed">{alert.alertTypeDescription}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-svitlo-text-muted hover:text-svitlo-text-primary hover:bg-svitlo-background/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary shrink-0"
          aria-label="Close alert details"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-5">

        {/* Core info */}
        <Section title="Alert Information" icon={AlertTriangle}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            <Field label="Status" value={alert.status} />
            <Field label="Priority" value={alert.priority} />
            <Field label="Category" value={alert.alertTypeCategory} />
            <Field label="Escalation Level" value={alert.escalationLevel} />
            <Field label="Detected By" value={alert.detectedBy as string} />
            <Field label="Trend" value={alert.trend as string} />
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-1">
            <Field label="Metric" value={alert.metric as string} />
            <Field label="Current Value" value={alert.currentValue as number} />
            <Field label="Expected Value" value={alert.expectedValue as number} />
            <Field label="Threshold" value={alert.threshold as number} />
          </div>
        </Section>

        {/* Location */}
        <Section title="Location & Asset" icon={MapPin}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            <Field label="City" value={alert.cityName} />
            <Field label="Asset Type" value={alert.assetType} />
            <Field label="Asset ID" value={alert.assetId} />
            {alert.latitude && <Field label="Latitude" value={alert.latitude.toFixed(5)} />}
            {alert.longitude && <Field label="Longitude" value={alert.longitude.toFixed(5)} />}
          </div>
        </Section>

        {/* Impact */}
        {(alert.affectedPopulation || alert.estimatedImpact || alert.estimatedEnergyLoss || alert.estimatedEconomicImpact) && (
          <Section title="Impact Assessment" icon={Users}>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              <Field label="Affected Population" value={alert.affectedPopulation ? `${(alert.affectedPopulation as number).toLocaleString()} people` : undefined} />
              <Field label="Estimated Impact" value={alert.estimatedImpact as string} />
              <Field label="Energy Loss" value={alert.estimatedEnergyLoss ? `${alert.estimatedEnergyLoss} MWh` : undefined} />
              <Field label="Economic Impact" value={alert.estimatedEconomicImpact ? `$${(alert.estimatedEconomicImpact as number).toLocaleString()}` : undefined} />
              <Field label="Resolution Time" value={alert.resolutionTimeMinutes ? `${alert.resolutionTimeMinutes} min` : undefined} />
            </div>
          </Section>
        )}

        {/* Incident */}
        {incident && (
          <Section title="Related Incident" icon={ShieldAlert}>
            <div className="bg-svitlo-background/40 border border-svitlo-border/60 rounded-lg p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-svitlo-text-primary leading-snug">{incident.title}</div>
                  <div className="text-[10px] font-mono text-svitlo-text-muted">{incident.id ?? incident.incidentId}</div>
                </div>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border border-svitlo-border text-svitlo-text-secondary bg-svitlo-background/60 shrink-0">
                  {incident.status}
                </span>
              </div>
              {incident.description && (
                <p className="text-[11px] text-svitlo-text-muted leading-relaxed">{incident.description}</p>
              )}
              {incident.rootCause && <Field label="Root Cause" value={incident.rootCause} />}
              {incident.currentStage && <Field label="Current Stage" value={incident.currentStage} />}
              {incident.rootCauseAnalysis && <Field label="Root Cause Analysis" value={incident.rootCauseAnalysis} />}
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {incident.estimatedRecoveryTime && (
                  <Field label="Est. Recovery" value={`${incident.estimatedRecoveryTime} min`} />
                )}
                {incident.confidenceScore && (
                  <Field label="AI Confidence" value={`${incident.confidenceScore}%`} />
                )}
                {incident.riskScore && (
                  <Field label="Risk Score" value={`${incident.riskScore}/100`} />
                )}
              </div>
            </div>
          </Section>
        )}

        {/* Response */}
        <Section title="Response Status" icon={Activity}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            <Field label="Alert Status" value={response.alertStatus} />
            {response.incidentStatus && <Field label="Incident Status" value={response.incidentStatus} />}
            {response.incidentStage && <Field label="Incident Stage" value={response.incidentStage} />}
          </div>

          {/* Assigned resources */}
          {(response.assignedRepairTeamId || response.assignedMissionId || response.assignedGeneratorId || response.assignedFuelTruckId || response.assignedBatteryUnitId) && (
            <div className="mt-2 space-y-1.5">
              <span className="text-[10px] font-semibold text-svitlo-text-muted uppercase tracking-wider">Assigned Resources</span>
              <div className="flex flex-wrap gap-1.5">
                {response.assignedRepairTeamId && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-svitlo-primary/10 border border-svitlo-primary/20 text-svitlo-primary text-[11px] font-mono">
                    <Wrench className="w-3 h-3" aria-hidden="true" /> {response.assignedRepairTeamId}
                  </span>
                )}
                {response.assignedGeneratorId && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-svitlo-primary/10 border border-svitlo-primary/20 text-svitlo-primary text-[11px] font-mono">
                    <Zap className="w-3 h-3" aria-hidden="true" /> {response.assignedGeneratorId}
                  </span>
                )}
                {response.assignedFuelTruckId && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-svitlo-primary/10 border border-svitlo-primary/20 text-svitlo-primary text-[11px] font-mono">
                    <Truck className="w-3 h-3" aria-hidden="true" /> {response.assignedFuelTruckId}
                  </span>
                )}
                {response.assignedBatteryUnitId && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-svitlo-primary/10 border border-svitlo-primary/20 text-svitlo-primary text-[11px] font-mono">
                    <BatteryCharging className="w-3 h-3" aria-hidden="true" /> {response.assignedBatteryUnitId}
                  </span>
                )}
                {response.assignedMissionId && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-svitlo-primary/10 border border-svitlo-primary/20 text-svitlo-primary text-[11px] font-mono">
                    <Navigation className="w-3 h-3" aria-hidden="true" /> {response.assignedMissionId}
                  </span>
                )}
              </div>
            </div>
          )}

          {response.recommendedAction && (
            <div className="mt-2 p-2.5 rounded-lg bg-svitlo-primary/5 border border-svitlo-primary/20">
              <span className="text-[10px] font-bold text-svitlo-primary uppercase tracking-wider block mb-1">Recommended Action</span>
              <p className="text-[11px] text-svitlo-text-secondary leading-relaxed">{response.recommendedAction}</p>
            </div>
          )}

          {response.recommendedResponsePlan && (
            <div className="mt-2 p-2.5 rounded-lg bg-svitlo-background/40 border border-svitlo-border/60">
              <span className="text-[10px] font-bold text-svitlo-text-muted uppercase tracking-wider block mb-1">Response Plan</span>
              <p className="text-[11px] text-svitlo-text-secondary leading-relaxed">{response.recommendedResponsePlan}</p>
            </div>
          )}

          {response.recommendedResources && response.recommendedResources.length > 0 && (
            <div className="mt-2">
              <span className="text-[10px] font-semibold text-svitlo-text-muted uppercase tracking-wider block mb-1.5">Recommended Resources</span>
              <div className="flex flex-wrap gap-1">
                {response.recommendedResources.map((r) => (
                  <span key={r} className="px-1.5 py-0.5 rounded text-[10px] font-mono text-svitlo-text-secondary bg-svitlo-background/60 border border-svitlo-border/50">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Section>

        {/* Timeline */}
        {timeline.length > 0 && (
          <Section title="Event Timeline" icon={Clock}>
            <ol className="space-y-2" aria-label="Incident event timeline">
              {timeline.map((entry) => (
                <li key={entry.id} className="flex items-start gap-2.5">
                  <div className="relative flex flex-col items-center">
                    <CheckCircle2 className="w-4 h-4 text-svitlo-primary shrink-0 mt-0.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 pb-2 border-b border-svitlo-border/30 flex-1">
                    <div className="text-xs font-semibold text-svitlo-text-primary">{entry.label}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-svitlo-text-muted font-mono">
                        {new Date(entry.timestamp).toLocaleString()}
                      </span>
                      {entry.status && (
                        <span className="text-[10px] text-svitlo-text-secondary border border-svitlo-border/50 px-1 rounded">
                          {entry.status}
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {/* Related alerts in same incident */}
        {relatedAlerts.length > 0 && (
          <Section title="Related Alerts" icon={Tag}>
            <div className="space-y-1.5">
              {relatedAlerts.map((ra) => (
                <div key={ra.id} className="flex items-center justify-between gap-2 py-1.5 border-b border-svitlo-border/30 last:border-0">
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-svitlo-text-primary">{ra.alertTypeName}</span>
                    <span className="text-[10px] font-mono text-svitlo-text-muted ml-2">{ra.id}</span>
                  </div>
                  <span className="text-[10px] text-svitlo-text-muted shrink-0">{ra.status}</span>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Navigation links */}
        <Section title="Cross-Module Navigation" icon={Globe}>
          <div className="flex flex-wrap gap-2">
            {alert.latitude && alert.longitude && (
              <Link
                to="/digital-twin"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-primary/10 border border-svitlo-primary/30 text-svitlo-primary text-xs font-semibold hover:bg-svitlo-primary/20 transition-colors"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                View on Map
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}
            {response.assignedMissionId && (
              <Link
                to="/missions"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-card border border-svitlo-border text-svitlo-text-secondary text-xs font-semibold hover:text-svitlo-text-primary transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                View Mission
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

        {/* Cascade chain */}
        {(alert.parentAlertId || (alert.childAlertIds as string[] | undefined)?.length) && (
          <Section title="Cascade Chain" icon={ClipboardList}>
            <div className="space-y-1">
              {alert.parentAlertId && (
                <div className="text-[11px] text-svitlo-text-muted">
                  Parent: <span className="font-mono text-svitlo-text-secondary">{alert.parentAlertId as string}</span>
                </div>
              )}
              {(alert.childAlertIds as string[] | undefined)?.map((cid) => (
                <div key={cid} className="text-[11px] text-svitlo-text-muted">
                  Child: <span className="font-mono text-svitlo-text-secondary">{cid}</span>
                </div>
              ))}
              {alert.cascadeLevel !== undefined && (
                <Field label="Cascade Level" value={alert.cascadeLevel as number} />
              )}
              {alert.incidentRole && <Field label="Incident Role" value={alert.incidentRole as string} />}
            </div>
          </Section>
        )}
      </div>
    </div>
  )
}
