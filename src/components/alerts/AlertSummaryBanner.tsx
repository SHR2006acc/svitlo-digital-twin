import { AlertTriangle, ArrowUpDown, ShieldAlert, ShieldCheck, ShieldX, Info } from 'lucide-react'
import type { AlertSummaryCounts } from '@/features/alerts/alertTypes'

interface AlertSummaryBannerProps {
  summary: AlertSummaryCounts
}

interface KpiTileProps {
  label: string
  value: number
  icon: React.ComponentType<{ className?: string }>
  colorClass: string
  glowClass: string
}

function KpiTile({ label, value, icon: Icon, colorClass, glowClass }: KpiTileProps) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${glowClass} bg-svitlo-card/60 backdrop-blur-sm`}
    >
      <div className={`p-2 rounded-lg ${colorClass} shrink-0`}>
        <Icon className="w-4 h-4" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <div className="text-xl font-extrabold font-mono text-svitlo-text-primary leading-tight">{value}</div>
        <div className="text-[10px] font-semibold text-svitlo-text-muted uppercase tracking-wider">{label}</div>
      </div>
    </div>
  )
}

export function AlertSummaryBanner({ summary }: AlertSummaryBannerProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <KpiTile
        label="Total"
        value={summary.total}
        icon={AlertTriangle}
        colorClass="bg-svitlo-primary/10 text-svitlo-primary"
        glowClass="border-svitlo-primary/20"
      />
      <KpiTile
        label="Open"
        value={summary.open}
        icon={ShieldAlert}
        colorClass="bg-svitlo-warning/10 text-svitlo-warning"
        glowClass="border-svitlo-warning/25"
      />
      <KpiTile
        label="Critical"
        value={summary.critical}
        icon={ShieldX}
        colorClass="bg-svitlo-critical/10 text-svitlo-critical"
        glowClass="border-svitlo-critical/30"
      />
      <KpiTile
        label="High"
        value={summary.high}
        icon={ArrowUpDown}
        colorClass="bg-orange-500/10 text-orange-400"
        glowClass="border-orange-500/20"
      />
      <KpiTile
        label="Medium"
        value={summary.medium}
        icon={Info}
        colorClass="bg-svitlo-warning/10 text-svitlo-warning"
        glowClass="border-svitlo-warning/20"
      />
      <KpiTile
        label="Resolved"
        value={summary.resolved}
        icon={ShieldCheck}
        colorClass="bg-svitlo-success/10 text-svitlo-success"
        glowClass="border-svitlo-success/20"
      />
    </div>
  )
}
