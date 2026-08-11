import { Clock, Calendar } from 'lucide-react'
import { Card } from '@/components/ui/Card'

interface AnalyticsHeaderProps {
  lastUpdate?: string
}

export function AnalyticsHeader({ lastUpdate }: AnalyticsHeaderProps) {
  return (
    <Card className="flex items-center justify-between p-4" hoverGlow={false}>
      <div>
        <h1 className="text-lg font-black text-svitlo-text-primary">
          ANALYTICS
        </h1>
        <p className="text-xs text-svitlo-text-secondary">
          Operational Intelligence
        </p>
      </div>
      <div className="flex items-center gap-4 text-[10px] text-svitlo-text-muted">
        {lastUpdate && (
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Last Update: {new Date(lastUpdate).toLocaleTimeString()}</span>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>Real-time</span>
        </div>
      </div>
    </Card>
  )
}
