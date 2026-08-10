import { Building2, Filter, RefreshCw, Search } from 'lucide-react'
import type { City } from '@/types/infrastructure'
import type { StatusFilterOption } from '@/features/digital-twin/digitalTwinTypes'

interface MapToolbarProps {
  searchQuery: string
  onSearchChange: (q: string) => void
  cities: City[]
  selectedCityId: string | null
  onCitySelect: (cityId: string | null) => void
  statusFilter: StatusFilterOption
  onStatusFilterChange: (status: StatusFilterOption) => void
  onResetView: () => void
  totalCount: number
}

const STATUS_FILTERS: { value: StatusFilterOption; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'operational', label: 'Operational' },
  { value: 'warning', label: 'Warning' },
  { value: 'critical', label: 'Critical' },
  { value: 'offline', label: 'Offline' },
]

export function MapToolbar({
  searchQuery,
  onSearchChange,
  cities,
  selectedCityId,
  onCitySelect,
  statusFilter,
  onStatusFilterChange,
  onResetView,
  totalCount,
}: MapToolbarProps) {
  return (
    <div className="bg-svitlo-card/90 backdrop-blur-md border border-svitlo-border rounded-xl p-3 shadow-glow flex flex-wrap items-center justify-between gap-3 text-svitlo-text-primary text-xs">
      {/* Search Input & City Selector */}
      <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[280px]">
        {/* Search */}
        <div className="relative flex-1 min-w-[180px]">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-svitlo-text-muted" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search power stations, hospitals, alerts, cities..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-svitlo-background/80 border border-svitlo-border text-svitlo-text-primary text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary placeholder:text-svitlo-text-muted"
          />
        </div>

        {/* City Dropdown */}
        <div className="relative shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-svitlo-background/80 border border-svitlo-border text-svitlo-text-secondary">
            <Building2 className="w-3.5 h-3.5 text-svitlo-primary" aria-hidden="true" />
            <select
              value={selectedCityId || ''}
              onChange={(e) => onCitySelect(e.target.value ? e.target.value : null)}
              className="bg-transparent text-svitlo-text-primary text-xs font-semibold focus-visible:outline-none cursor-pointer"
            >
              <option value="" className="bg-svitlo-card text-svitlo-text-primary">
                All Cities (National)
              </option>
              {cities.map((city) => (
                <option key={city.id} value={city.id} className="bg-svitlo-card text-svitlo-text-primary">
                  {city.name} ({city.region})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Status Filter Buttons */}
      <div className="flex items-center gap-1 overflow-x-auto py-0.5">
        <Filter className="w-3.5 h-3.5 text-svitlo-text-muted mr-1 shrink-0" aria-hidden="true" />
        {STATUS_FILTERS.map((sf) => {
          const active = statusFilter === sf.value
          return (
            <button
              key={sf.value}
              type="button"
              onClick={() => onStatusFilterChange(sf.value)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors shrink-0 ${
                active
                  ? 'bg-svitlo-primary text-svitlo-background font-bold'
                  : 'bg-svitlo-background/60 border border-svitlo-border text-svitlo-text-secondary hover:text-svitlo-text-primary'
              }`}
            >
              {sf.label}
            </button>
          )
        })}
      </div>

      {/* Reset & Marker Counter */}
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-[11px] font-mono font-bold text-svitlo-primary bg-svitlo-primary/10 border border-svitlo-primary/30 px-2 py-1 rounded-lg">
          {totalCount} Active Entities
        </span>

        <button
          type="button"
          onClick={onResetView}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-svitlo-background/80 border border-svitlo-border text-svitlo-text-secondary hover:text-svitlo-text-primary transition-colors text-xs font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary"
        >
          <RefreshCw className="w-3 h-3 text-svitlo-primary" aria-hidden="true" />
          <span>Reset View</span>
        </button>
      </div>
    </div>
  )
}
