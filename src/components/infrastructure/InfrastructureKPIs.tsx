import { Activity, AlertTriangle, ShieldCheck, Zap } from 'lucide-react'
import { Card } from '@/components/ui/Card'

interface InfrastructureKPIsProps {
  kpis: {
    totalHospitals: number
    totalPowerStations: number
    totalShelters: number
    totalSubstations: number
    criticalInfrastructure: number
    highRiskAssets: number
    operationalAssets: number
  }
}

export function InfrastructureKPIs({ kpis }: InfrastructureKPIsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="flex items-center gap-4 p-4" hoverGlow={false}>
        <div className="w-12 h-12 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
          <Activity className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
            Total Assets
          </div>
          <div className="text-xl font-black text-svitlo-text-primary">
            {kpis.totalHospitals + kpis.totalPowerStations + kpis.totalShelters + kpis.totalSubstations}
          </div>
        </div>
      </Card>

      <Card className="flex items-center gap-4 p-4" hoverGlow={false}>
        <div className="w-12 h-12 rounded-xl bg-svitlo-critical/10 border border-svitlo-critical/20 flex items-center justify-center text-svitlo-critical">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
            High Risk
          </div>
          <div className="text-xl font-black text-svitlo-text-primary">
            {kpis.highRiskAssets}
          </div>
        </div>
      </Card>

      <Card className="flex items-center gap-4 p-4" hoverGlow={false}>
        <div className="w-12 h-12 rounded-xl bg-svitlo-success/10 border border-svitlo-success/20 flex items-center justify-center text-svitlo-success">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
            Operational
          </div>
          <div className="text-xl font-black text-svitlo-text-primary">
            {kpis.operationalAssets}
          </div>
        </div>
      </Card>

      <Card className="flex items-center gap-4 p-4" hoverGlow={false}>
        <div className="w-12 h-12 rounded-xl bg-svitlo-warning/10 border border-svitlo-warning/20 flex items-center justify-center text-svitlo-warning">
          <Zap className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
            Critical Infra
          </div>
          <div className="text-xl font-black text-svitlo-text-primary">
            {kpis.criticalInfrastructure}
          </div>
        </div>
      </Card>
    </div>
  )
}
