import { MapPin, Users, Battery, Home } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Shelter } from '@/types/infrastructure'

interface ShelterListProps {
  shelters: Shelter[]
}

export function ShelterList({ shelters }: ShelterListProps) {
  if (!shelters || shelters.length === 0) {
    return (
      <Card>
        <EmptyState 
          title="No Shelters" 
          description="No shelters match the current filters."
          icon={Home}
        />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Shelters"
        subtitle={`${shelters.length} facilities`}
        icon={Home}
      />

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {shelters.map((shelter) => (
          <div 
            key={shelter.id} 
            className="p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-3"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-svitlo-text-primary truncate">
                  {shelter.name}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-muted mt-0.5">
                  <MapPin className="w-3 h-3" />
                  <span>{shelter.cityName}</span>
                </div>
              </div>
              <StatusBadge status={shelter.status} />
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                <Users className="w-3 h-3" />
                <span>
                  {shelter.occupancy || shelter.currentOccupancy || 0} / {shelter.capacity}
                </span>
              </div>
              {shelter.occupancyPercentage && (
                <div className="text-[10px] text-svitlo-text-secondary">
                  {shelter.occupancyPercentage.toFixed(1)}% occupied
                </div>
              )}
              {shelter.batteryPercentage && (
                <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                  <Battery className="w-3 h-3" />
                  <span>{shelter.batteryPercentage.toFixed(1)}%</span>
                </div>
              )}
              {shelter.generatorAssigned !== undefined && (
                <div className="text-[10px] text-svitlo-text-secondary">
                  Generator: {shelter.generatorAssigned ? 'Yes' : 'No'}
                </div>
              )}
            </div>

            {/* Risk */}
            <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/50">
              <div className="text-[10px] text-svitlo-text-muted">
                Risk: {shelter.riskScore.toFixed(1)}
              </div>
              {shelter.criticalInfrastructure === true && (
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
