import { FileText, Clock } from 'lucide-react'
import { Card } from '@/components/ui/Card'

interface ReportsHeaderProps {
  totalReports?: number
  lastUpdate?: string
}

export function ReportsHeader({ totalReports, lastUpdate }: ReportsHeaderProps) {
  return (
    <Card className="flex items-center justify-between p-4" hoverGlow={false}>
      <div>
        <h1 className="text-lg font-black text-svitlo-text-primary">
          REPORTS
        </h1>
        <p className="text-xs text-svitlo-text-secondary">
          Operational Documentation
        </p>
      </div>
      <div className="flex items-center gap-4 text-[10px] text-svitlo-text-muted">
        {totalReports !== undefined && (
          <div className="flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            <span>{totalReports} Reports</span>
          </div>
        )}
        {lastUpdate && (
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Last Update: {new Date(lastUpdate).toLocaleTimeString()}</span>
          </div>
        )}
      </div>
    </Card>
  )
}
