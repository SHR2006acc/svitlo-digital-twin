import { MapPin, Users, Activity, Battery, Zap } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Hospital } from '@/types/infrastructure'

interface HospitalListProps {
  hospitals: Hospital[]
}

export function HospitalList({ hospitals }: HospitalListProps) {
  if (!hospitals || hospitals.length === 0) {
    return (
      <Card>
        <EmptyState 
          title="No Hospitals" 
          description="No hospitals match the current filters."
          icon={Activity}
        />
      </Card>
    )
  }

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Hospitals"
        subtitle={`${hospitals.length} facilities`}
        icon={Activity}
      />

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {hospitals.map((hospital) => (
          <div 
            key={hospital.id} 
            className="p-4 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-3"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-svitlo-text-primary truncate">
                  {hospital.name}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-muted mt-0.5">
                  <MapPin className="w-3 h-3" />
                  <span>{hospital.cityName}</span>
                </div>
              </div>
              <StatusBadge status={hospital.status} />
            </div>

            {/* Type */}
            {hospital.type && (
              <div className="text-[10px] text-svitlo-text-secondary">
                {hospital.type}
              </div>
            )}

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                <Users className="w-3 h-3" />
                <span>{hospital.patients} patients</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                <Activity className="w-3 h-3" />
                <span>{hospital.icuPatients} ICU</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                <Zap className="w-3 h-3" />
                <span>{hospital.powerConsumptionKW} kW</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-secondary">
                <Battery className="w-3 h-3" />
                <span>{hospital.batteryPercentage.toFixed(1)}%</span>
              </div>
            </div>

            {/* Risk & Priority */}
            <div className="flex items-center justify-between pt-2 border-t border-svitlo-border/50">
              <div className="flex items-center gap-3 text-[10px] text-svitlo-text-muted">
                <span>Risk: {hospital.riskScore.toFixed(1)}</span>
                {hospital.priorityLevel && (
                  <span className="text-svitlo-warning font-bold uppercase">
                    {hospital.priorityLevel}
                  </span>
                )}
              </div>
              {hospital.criticalInfrastructure && (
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
