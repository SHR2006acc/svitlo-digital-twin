import { MapPin, Zap, Gauge, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { PowerStation } from '@/types/infrastructure'

interface PowerStationListProps {
  powerStations: PowerStation[]
}

export function PowerStationList({ powerStations }: PowerStationListProps) {
  if (!powerStations || powerStations.length === 0) {
    return (
      <Card>
        <EmptyState 
          title="No Power Stations" 
          description="No power stations match the current filters."
          icon={Zap}
        />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Power Stations"
        subtitle={`${powerStations.length} facilities`}
        icon={Zap}
      />

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {powerStations.map((station) => (
          <div 
            key={station.id} 
            className="p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-3"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-svitlo-text-primary truncate">
                  {station.name}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-muted mt-0.5">
                  <MapPin className="w-3 h-3" />
                  <span>{station.cityName}</span>
                </div>
              </div>
              <StatusBadge status={station.status} />
            </div>

            {/* Type */}
            {station.type && (
              <div className="text-[10px] text-svitlo-text-secondary">
                {station.type}
              </div>
            )}

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                <Gauge className="w-3 h-3" />
                <span>{station.capacityMW} MW capacity</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                <TrendingUp className="w-3 h-3" />
                <span>{station.currentOutputMW} MW output</span>
              </div>
              {station.operationalPercentage && (
                <div className="col-span-2 text-[10px] text-svitlo-text-secondary">
                  Operational: {station.operationalPercentage.toFixed(1)}%
                </div>
              )}
            </div>

            {/* Connected Substations */}
            {station.connectedSubstations && station.connectedSubstations.length > 0 && (
              <div className="text-[10px] text-svitlo-text-muted">
                {station.connectedSubstations.length} substations connected
              </div>
            )}

            {/* Risk & Priority */}
            <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/50">
              <div className="flex items-center gap-3 text-[10px] text-svitlo-text-muted">
                <span>Risk: {station.riskScore.toFixed(1)}</span>
              </div>
              {station.criticalInfrastructure === true && (
                <span className="text-[10px] text-svitlo-critical font-bold uppercase">
                  Critical
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
