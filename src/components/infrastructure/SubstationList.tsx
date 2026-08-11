import { MapPin, Plug, Gauge } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Substation } from '@/types/infrastructure'

interface SubstationListProps {
  substations: Substation[]
}

export function SubstationList({ substations }: SubstationListProps) {
  if (!substations || substations.length === 0) {
    return (
      <Card>
        <EmptyState 
          title="No Substations" 
          description="No substations match the current filters."
          icon={Plug}
        />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Substations"
        subtitle={`${substations.length} facilities`}
        icon={Plug}
      />

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {substations.map((substation) => (
          <div 
            key={substation.id} 
            className="p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-3"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-svitlo-text-primary truncate">
                  {substation.name}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-muted mt-0.5">
                  <MapPin className="w-3 h-3" />
                  <span>{substation.cityName}</span>
                </div>
              </div>
              <StatusBadge status={substation.status} />
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2">
              {substation.currentLoadMW !== undefined && substation.maximumLoadMW !== undefined && (
                <>
                  <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                    <Gauge className="w-3 h-3" />
                    <span>{substation.currentLoadMW} MW</span>
                  </div>
                  <div className="text-[10px] text-svitlo-text-secondary">
                    Max: {substation.maximumLoadMW} MW
                  </div>
                </>
              )}
              {substation.loadPercentage !== undefined && (
                <div className="col-span-2 text-[10px] text-svitlo-text-secondary">
                  Load: {substation.loadPercentage.toFixed(1)}%
                </div>
              )}
              {substation.voltageLevelKV !== undefined && (
                <div className="text-[10px] text-svitlo-text-secondary">
                  Voltage: {substation.voltageLevelKV} kV
                </div>
              )}
              {substation.capacityMVA !== undefined && (
                <div className="text-[10px] text-svitlo-text-secondary">
                  Capacity: {substation.capacityMVA} MVA
                </div>
              )}
            </div>

            {/* Connected Assets */}
            <div className="flex gap-3 text-[10px] text-svitlo-text-muted">
              {substation.connectedHospitals && substation.connectedHospitals.length > 0 && (
                <span>{substation.connectedHospitals.length} hospitals</span>
              )}
              {substation.connectedShelters && substation.connectedShelters.length > 0 && (
                <span>{substation.connectedShelters.length} shelters</span>
              )}
              {substation.backupAvailable !== undefined && (
                <span>Backup: {substation.backupAvailable ? 'Yes' : 'No'}</span>
              )}
            </div>

            {/* Risk & Priority */}
            <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/50">
              <div className="flex items-center gap-3 text-[10px] text-svitlo-text-muted">
                <span>Risk: {substation.riskScore.toFixed(1)}</span>
              </div>
              {substation.criticalInfrastructure && (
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
