import { FileText, AlertTriangle, Target, Brain, Building2, Calendar } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { ReportMetadata } from '@/types/reports'

interface ReportCategoryOverviewProps {
  reportMetadata: ReportMetadata | undefined
}

export function ReportCategoryOverview({ reportMetadata }: ReportCategoryOverviewProps) {
  if (!reportMetadata?.reportCounts) {
    return null
  }

  const categories = [
    { name: 'Executive Briefing', count: reportMetadata.reportCounts['Executive Briefing'] || 0, icon: FileText },
    { name: 'Daily Operational Report', count: reportMetadata.reportCounts['Daily Operational Report'] || 0, icon: Calendar },
    { name: 'Incident Report', count: reportMetadata.reportCounts['Incident Report'] || 0, icon: AlertTriangle },
    { name: 'Mission Report', count: reportMetadata.reportCounts['Mission Report'] || 0, icon: Target },
    { name: 'Infrastructure Report', count: reportMetadata.reportCounts['Infrastructure Report'] || 0, icon: Building2 },
    { name: 'AI Decision Report', count: reportMetadata.reportCounts['AI Decision Report'] || 0, icon: Brain },
  ]

  return (
    <Card className="space-y-4">
      <SectionHeader
        title="Report Categories"
        subtitle={`${categories.length} report types available`}
        icon={FileText}
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {categories.map((category) => (
          <div
            key={category.name}
            className="p-3 rounded-lg border border-svitlo-border bg-svitlo-background/20 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-lg bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
              <category.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold text-svitlo-text-primary truncate">
                {category.name}
              </div>
              <div className="text-lg font-black text-svitlo-text-primary">
                {category.count}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
