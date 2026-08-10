import { KpiCard } from './KpiCard'
import type { ExecutiveKpiItem } from '@/features/dashboard/dashboardTypes'

interface KpiGridProps {
  kpis: ExecutiveKpiItem[]
}

export function KpiGrid({ kpis }: KpiGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.id} kpi={kpi} />
      ))}
    </div>
  )
}
