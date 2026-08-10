import { BrainCircuit, Play, ShieldCheck, Zap } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import type { AiCommanderHeaderView } from '@/features/ai-commander/aiCommanderTypes'

interface AiCommanderHeaderProps {
  header: AiCommanderHeaderView
}

export function AiCommanderHeader({ header }: AiCommanderHeaderProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="flex items-center gap-4 p-4" hoverGlow={false}>
        <div className="w-12 h-12 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
          <BrainCircuit className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
            System Confidence
          </div>
          <div className="text-xl font-black text-svitlo-text-primary">
            {header.systemConfidence.toFixed(1)}%
          </div>
        </div>
      </Card>

      <Card className="flex items-center gap-4 p-4" hoverGlow={false}>
        <div className="w-12 h-12 rounded-xl bg-svitlo-warning/10 border border-svitlo-warning/20 flex items-center justify-center text-svitlo-warning">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
            Pending Decisions
          </div>
          <div className="text-xl font-black text-svitlo-text-primary">
            {header.pendingDecisionsCount}
          </div>
        </div>
      </Card>

      <Card className="flex items-center gap-4 p-4" hoverGlow={false}>
        <div className="w-12 h-12 rounded-xl bg-svitlo-success/10 border border-svitlo-success/20 flex items-center justify-center text-svitlo-success">
          <Play className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
            Active Scenarios
          </div>
          <div className="text-xl font-black text-svitlo-text-primary">
            {header.activeScenariosCount}
          </div>
        </div>
      </Card>

      <Card className="flex items-center gap-4 p-4" hoverGlow={false}>
        <div className="w-12 h-12 rounded-xl bg-svitlo-info/10 border border-svitlo-info/20 flex items-center justify-center text-svitlo-info">
          <Zap className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
            Last Sim Tick
          </div>
          <div className="text-sm font-mono text-svitlo-text-primary truncate max-w-[140px]">
            {header.lastSimulationTick ? new Date(header.lastSimulationTick).toLocaleTimeString() : 'N/A'}
          </div>
        </div>
      </Card>
    </div>
  )
}
