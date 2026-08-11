import { Filter } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { City } from '@/types/infrastructure'

interface InfrastructureFiltersProps {
  cities: City[]
  selectedCityId: string | null
  onCitySelect: (cityId: string | null) => void
  statusFilter: string
  onStatusFilterChange: (status: string) => void
}

export function InfrastructureFilters({
  cities,
  selectedCityId,
  onCitySelect,
  statusFilter,
  onStatusFilterChange,
}: InfrastructureFiltersProps) {
  const statusOptions = ['all', 'operational', 'degraded', 'offline', 'critical']

  return (
    <Card className="space-y-4">
      <SectionHeader title="Filters" subtitle="Filter infrastructure assets" icon={Filter} />

      {/* City Filter */}
      <div>
        <label className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold mb-2 block">
          City
        </label>
        <select
          value={selectedCityId || 'all'}
          onChange={(e) => onCitySelect(e.target.value === 'all' ? null : e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-svitlo-card border border-svitlo-border text-svitlo-text-primary text-sm focus:outline-none focus:border-svitlo-primary/50"
        >
          <option value="all">All Cities</option>
          {cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name} ({city.region})
            </option>
          ))}
        </select>
      </div>

      {/* Status Filter */}
      <div>
        <label className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold mb-2 block">
          Status
        </label>
        <div className="flex flex-wrap gap-1.5">
          {statusOptions.map((status) => (
            <button
              key={status}
              onClick={() => onStatusFilterChange(status)}
              className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase transition-colors ${
                statusFilter === status
                  ? 'bg-svitlo-primary text-svitlo-background'
                  : 'bg-svitlo-card border border-svitlo-border text-svitlo-text-secondary hover:border-svitlo-primary/50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}
