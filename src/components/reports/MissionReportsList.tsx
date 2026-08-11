import { Target, Clock } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { MissionReport } from '@/types/reports'

interface MissionReportsListProps {
  reports: MissionReport[]
}

export function MissionReportsList({ reports }: MissionReportsListProps) {
  if (!reports || reports.length === 0) {
    return (
      <Card>
        <EmptyState 
          title="No Mission Reports" 
          description="No mission reports available."
          icon={Target}
        />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Mission Reports"
        subtitle={`${reports.length} reports`}
        icon={Target}
      />

      <div className="space-y-3 max-h-[500px] overflow-y-auto">
        {reports.map((report) => (
          <div 
            key={report.id} 
            className="p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-3"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="text-sm font-bold text-svitlo-text-primary">
                  {report.title}
                </div>
                {report.missionId && (
                  <div className="text-[10px] text-svitlo-text-muted mt-0.5">
                    {report.missionId}
                  </div>
                )}
              </div>
              {report.status && <StatusBadge status={report.status} />}
            </div>

            {/* Summary */}
            {report.summary && (
              <div className="text-[10px] text-svitlo-text-secondary">
                {report.summary}
              </div>
            )}

            {/* Metadata */}
            <div className="flex items-center gap-3 text-[10px] text-svitlo-text-muted">
              {report.generatedAt && (
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(report.generatedAt).toLocaleString()}</span>
                </div>
              )}
              {report.estimatedReadingTime && (
                <span>• {report.estimatedReadingTime} read</span>
              )}
            </div>

            {/* Outcome */}
            {report.outcome && (
              <div className={`text-[10px] font-bold ${
                report.outcome === 'Success' ? 'text-svitlo-success' :
                report.outcome === 'Failed' ? 'text-svitlo-critical' :
                'text-svitlo-warning'
              }`}>
                Outcome: {report.outcome}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
