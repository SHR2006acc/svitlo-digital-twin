import { Search, X } from 'lucide-react'
import type { MissionFiltersState, MissionPriorityFilter } from '@/features/missions/missionTypes'

interface MissionFiltersProps {
  filters: MissionFiltersState
  statusOptions: string[]
  cityOptions: { id: string; name: string }[]
  onPriority: (p: MissionPriorityFilter) => void
  onStatus: (s: string) => void
  onCity: (c: string) => void
  onSearch: (s: string) => void
  onReset: () => void
  resultCount: number
}

const PRIORITY_OPTIONS: { value: MissionPriorityFilter; label: string; dot: string }[] = [
  { value: 'all', label: 'All Priorities', dot: 'bg-svitlo-text-muted' },
  { value: 'critical', label: 'Critical', dot: 'bg-svitlo-critical' },
  { value: 'high', label: 'High', dot: 'bg-orange-400' },
  { value: 'medium', label: 'Medium', dot: 'bg-svitlo-warning' },
  { value: 'low', label: 'Low', dot: 'bg-svitlo-info' },
]

export function MissionFilters({
  filters,
  statusOptions,
  cityOptions,
  onPriority,
  onStatus,
  onCity,
  onSearch,
  onReset,
  resultCount,
}: MissionFiltersProps) {
  const hasActiveFilters =
    filters.priority !== 'all' ||
    filters.status !== 'all' ||
    filters.cityId !== 'all' ||
    filters.search.trim() !== ''

  return (
    <div className="bg-svitlo-card/60 backdrop-blur-md border border-svitlo-border rounded-xl p-3 space-y-3">
      {/* Top bar: Search + Dropdowns + Result badge */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-svitlo-text-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="mission-search"
            type="search"
            placeholder="Search missions by ID, title, asset, city..."
            value={filters.search}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-svitlo-background/80 border border-svitlo-border text-svitlo-text-primary text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary placeholder:text-svitlo-text-muted"
            aria-label="Search missions"
          />
        </div>

        {/* Status filter dropdown */}
        <div className="shrink-0">
          <select
            id="mission-status-filter"
            value={filters.status}
            onChange={(e) => onStatus(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-svitlo-background/80 border border-svitlo-border text-svitlo-text-primary text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary cursor-pointer"
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* City filter dropdown */}
        <div className="shrink-0">
          <select
            id="mission-city-filter"
            value={filters.cityId}
            onChange={(e) => onCity(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-svitlo-background/80 border border-svitlo-border text-svitlo-text-primary text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary cursor-pointer"
            aria-label="Filter by city"
          >
            <option value="all">All Cities</option>
            {cityOptions.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Count badge & reset */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <span className="text-[11px] font-mono font-bold text-svitlo-primary bg-svitlo-primary/10 border border-svitlo-primary/20 px-2 py-1 rounded-lg">
            {resultCount} missions
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1 text-[11px] text-svitlo-text-muted hover:text-svitlo-text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary rounded"
              aria-label="Reset all filters"
            >
              <X className="w-3 h-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Priority pills row */}
      <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Filter by priority">
        {PRIORITY_OPTIONS.map((opt) => {
          const isActive = filters.priority === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onPriority(opt.value)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors shrink-0 ${
                isActive
                  ? 'bg-svitlo-primary text-svitlo-background font-bold'
                  : 'bg-svitlo-background/60 border border-svitlo-border text-svitlo-text-secondary hover:text-svitlo-text-primary'
              }`}
            >
              {opt.value !== 'all' && (
                <span className={`w-1.5 h-1.5 rounded-full ${opt.dot}`} aria-hidden="true" />
              )}
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
