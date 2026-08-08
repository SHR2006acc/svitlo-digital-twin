import { Pause, Play } from 'lucide-react'
import { useSimulationStore } from '@/store/useSimulationStore'

export function SimulationBadge() {
  const isPaused = useSimulationStore((state) => state.isPaused)
  const speedMultiplier = useSimulationStore((state) => state.speedMultiplier)
  const activeScenarioId = useSimulationStore((state) => state.activeScenarioId)
  const togglePause = useSimulationStore((state) => state.togglePause)

  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/60 border border-red-500/30 text-xs text-white"
      aria-label={`Simulation Mode ${isPaused ? 'Paused' : 'Running'}`}
    >
      <div className="flex items-center gap-1.5 bg-red-600 px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[10px]">
        <span>SIMULATION</span>
      </div>

      <button
        type="button"
        onClick={togglePause}
        className="flex items-center gap-1 text-xs font-medium text-red-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary rounded px-1"
        aria-label={isPaused ? 'Resume simulation' : 'Pause simulation'}
        title={isPaused ? 'Resume simulation' : 'Pause simulation'}
      >
        {isPaused ? (
          <>
            <Play className="w-3 h-3 text-red-300" aria-hidden="true" />
            <span className="text-[11px] font-semibold text-red-300 uppercase">PAUSED</span>
          </>
        ) : (
          <>
            <Pause className="w-3 h-3 text-emerald-400" aria-hidden="true" />
            <span className="text-[11px] font-semibold text-emerald-400">{speedMultiplier}x</span>
          </>
        )}
      </button>

      {activeScenarioId && (
        <span className="hidden lg:inline-block text-[11px] text-red-300/80 border-l border-red-500/20 pl-2 max-w-[120px] truncate">
          {activeScenarioId}
        </span>
      )}
    </div>
  )
}
