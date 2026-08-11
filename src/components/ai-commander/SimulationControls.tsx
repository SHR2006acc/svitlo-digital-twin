import { Play, Pause, SkipForward, RotateCcw, Gauge, AlertTriangle } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { SimulationScenario } from '@/types/ai'

interface SimulationControlsProps {
  scenarios: SimulationScenario[]
  activeScenario?: SimulationScenario
  simulation: {
    activeScenarioId: string | null
    simulationTime?: string
    isPaused: boolean
    speedMultiplier: number
    togglePause: () => void
    setSpeedMultiplier: (speed: number) => void
    resetSimulation: () => void
    advanceTick: () => void
    handleSelectScenario: (id: string | null) => void
  }
}

export function SimulationControls({ scenarios, activeScenario, simulation }: SimulationControlsProps) {
  if (!scenarios || scenarios.length === 0) {
    return (
      <Card>
        <EmptyState 
          title="No Simulation Scenarios" 
          description="No simulation scenarios are available."
          icon={Gauge}
        />
      </Card>
    )
  }

  const speedOptions = [0.5, 1, 2, 4]

  return (
    <Card className="space-y-6">
      <SectionHeader
        title="Simulation Sandbox"
        subtitle="What-if scenario testing"
        icon={Gauge}
      />

      {/* Scenario Selection */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted">
          Active Scenario
        </h4>
        {activeScenario ? (
          <div className="p-3 rounded-xl border border-svitlo-border bg-svitlo-background/20 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-svitlo-text-primary truncate">
                  {activeScenario.name || activeScenario.title || activeScenario.id}
                </div>
                <div className="text-[10px] text-svitlo-text-muted mt-0.5">
                  {activeScenario.id}
                </div>
              </div>
              <StatusBadge status={activeScenario.status || 'Unknown'} />
            </div>
            
            {activeScenario.category && (
              <div className="text-[10px] text-svitlo-text-secondary">
                {activeScenario.category}
              </div>
            )}

            {activeScenario.difficulty && (
              <div className="text-[10px] text-svitlo-text-muted">
                Difficulty: {activeScenario.difficulty}
              </div>
            )}

            {activeScenario.affectedPopulation && (
              <div className="text-[10px] text-svitlo-text-secondary">
                Affected Population: {activeScenario.affectedPopulation.toLocaleString()}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-4">
            <AlertTriangle className="w-6 h-6 text-svitlo-warning mx-auto mb-2" />
            <p className="text-xs text-svitlo-text-muted">No scenario selected</p>
          </div>
        )}
      </div>

      {/* Playback Controls */}
      {activeScenario && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted">
            Playback Controls
          </h4>
          
          <div className="flex items-center gap-2">
            <button
              onClick={simulation.togglePause}
              className="flex-1 p-3 rounded-lg border border-svitlo-border bg-svitlo-card hover:border-svitlo-primary/50 transition-colors flex items-center justify-center gap-2"
              title={simulation.isPaused ? 'Resume' : 'Pause'}
            >
              {simulation.isPaused ? (
                <Play className="w-4 h-4 text-svitlo-success" />
              ) : (
                <Pause className="w-4 h-4 text-svitlo-warning" />
              )}
              <span className="text-xs font-bold text-svitlo-text-primary">
                {simulation.isPaused ? 'Resume' : 'Pause'}
              </span>
            </button>
            
            <button
              onClick={simulation.advanceTick}
              className="p-3 rounded-lg border border-svitlo-border bg-svitlo-card hover:border-svitlo-primary/50 transition-colors"
              title="Advance One Tick"
            >
              <SkipForward className="w-4 h-4 text-svitlo-primary" />
            </button>
            
            <button
              onClick={simulation.resetSimulation}
              className="p-3 rounded-lg border border-svitlo-border bg-svitlo-card hover:border-svitlo-critical/50 transition-colors"
              title="Reset Simulation"
            >
              <RotateCcw className="w-4 h-4 text-svitlo-critical" />
            </button>
          </div>

          {/* Speed Control */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold">
                Speed
              </span>
              <span className="text-xs font-bold text-svitlo-primary">
                {simulation.speedMultiplier}x
              </span>
            </div>
            <div className="flex gap-1">
              {speedOptions.map((speed) => (
                <button
                  key={speed}
                  onClick={() => simulation.setSpeedMultiplier(speed)}
                  className={`flex-1 py-1.5 rounded-md text-[10px] font-bold transition-colors ${
                    simulation.speedMultiplier === speed
                      ? 'bg-svitlo-primary text-svitlo-background'
                      : 'bg-svitlo-card border border-svitlo-border text-svitlo-text-secondary hover:border-svitlo-primary/50'
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>

          {/* Simulation Time */}
          {simulation.simulationTime && (
            <div className="p-3 rounded-lg bg-svitlo-background/20 border border-svitlo-border">
              <div className="text-[10px] uppercase tracking-wider text-svitlo-text-muted font-bold mb-1">
                Simulation Time
              </div>
              <div className="text-sm font-mono text-svitlo-text-primary">
                {new Date(simulation.simulationTime).toLocaleString()}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Scenario List */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-svitlo-text-muted">
          Available Scenarios
        </h4>
        <div className="space-y-1.5 max-h-[200px] overflow-y-auto">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => simulation.handleSelectScenario(scenario.id)}
              className={`w-full p-2.5 rounded-lg text-left transition-colors ${
                activeScenario?.id === scenario.id
                  ? 'bg-svitlo-primary/10 border border-svitlo-primary/30'
                  : 'bg-svitlo-card border border-svitlo-border hover:border-svitlo-primary/30'
              }`}
            >
              <div className="text-xs font-bold text-svitlo-text-primary truncate">
                {scenario.name || scenario.title || scenario.id}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <StatusBadge status={scenario.status || 'Unknown'} />
                {scenario.category && (
                  <span className="text-[10px] text-svitlo-text-muted truncate">
                    {scenario.category}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}
