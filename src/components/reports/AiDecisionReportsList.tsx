import { Brain, Clock } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { AiDecisionReport } from '@/types/reports'

interface AiDecisionReportsListProps {
  reports: AiDecisionReport[]
}

export function AiDecisionReportsList({ reports }: AiDecisionReportsListProps) {
  if (!reports || reports.length === 0) {
    return (
      <Card>
        <EmptyState 
          title="No AI Decision Reports" 
          description="No AI decision reports available."
          icon={Brain}
        />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="AI Decision Reports"
        subtitle={`${reports.length} reports`}
        icon={Brain}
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
                {report.decisionId && (
                  <div className="text-[10px] text-svitlo-text-muted mt-0.5">
                    {report.decisionId}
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

            {/* Confidence */}
            {report.confidence !== undefined && (
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-svitlo-text-muted">Confidence:</span>
                <span className={`font-bold ${
                  report.confidence >= 80 ? 'text-svitlo-success' :
                  report.confidence >= 60 ? 'text-svitlo-warning' :
                  'text-svitlo-critical'
                }`}>
                  {report.confidence.toFixed(1)}%
                </span>
              </div>
            )}

            {/* Human Decision */}
            {report.humanDecision && (
              <div className={`text-[10px] font-bold ${
                report.humanDecision === 'Approved' ? 'text-svitlo-success' :
                report.humanDecision === 'Rejected' ? 'text-svitlo-critical' :
                'text-svitlo-warning'
              }`}>
                Decision: {report.humanDecision}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
