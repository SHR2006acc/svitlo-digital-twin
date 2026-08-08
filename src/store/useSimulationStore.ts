import { create } from 'zustand'

interface SimulationState {
  simulationTime: string
  isPaused: boolean
  speedMultiplier: number
  activeScenarioId: string | null
  tickCount: number
  togglePause: () => void
  setPaused: (isPaused: boolean) => void
  setSpeedMultiplier: (speedMultiplier: number) => void
  setActiveScenarioId: (scenarioId: string | null) => void
  advanceTick: () => void
  resetSimulation: () => void
}

const INITIAL_SIMULATION_TIME = '2026-08-08T12:00:00Z'

export const useSimulationStore = create<SimulationState>((set) => ({
  simulationTime: INITIAL_SIMULATION_TIME,
  isPaused: false,
  speedMultiplier: 1,
  activeScenarioId: null,
  tickCount: 0,

  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
  setPaused: (isPaused) => set({ isPaused }),
  setSpeedMultiplier: (speedMultiplier) => set({ speedMultiplier }),
  setActiveScenarioId: (activeScenarioId) => set({ activeScenarioId }),

  advanceTick: () =>
    set((state) => {
      const current = new Date(state.simulationTime)
      current.setSeconds(current.getSeconds() + 10 * state.speedMultiplier)
      return {
        simulationTime: current.toISOString(),
        tickCount: state.tickCount + 1,
      }
    }),

  resetSimulation: () =>
    set({
      simulationTime: INITIAL_SIMULATION_TIME,
      isPaused: false,
      speedMultiplier: 1,
      activeScenarioId: null,
      tickCount: 0,
    }),
}))
