import { create } from 'zustand'

interface SettingsState {
  // Notifications
  criticalAlerts: boolean
  missionUpdates: boolean
  aiRecommendations: boolean
  
  // Display
  displayDensity: 'compact' | 'comfortable'
  showStatusInfo: boolean
  
  // Actions
  toggleCriticalAlerts: () => void
  toggleMissionUpdates: () => void
  toggleAiRecommendations: () => void
  setDisplayDensity: (density: 'compact' | 'comfortable') => void
  toggleShowStatusInfo: () => void
}

export const useSettingsStore = create<SettingsState>((set) => ({
  // Default values
  criticalAlerts: true,
  missionUpdates: true,
  aiRecommendations: true,
  displayDensity: 'comfortable',
  showStatusInfo: true,
  
  // Actions
  toggleCriticalAlerts: () => set((state) => ({ criticalAlerts: !state.criticalAlerts })),
  toggleMissionUpdates: () => set((state) => ({ missionUpdates: !state.missionUpdates })),
  toggleAiRecommendations: () => set((state) => ({ aiRecommendations: !state.aiRecommendations })),
  setDisplayDensity: (displayDensity) => set({ displayDensity }),
  toggleShowStatusInfo: () => set((state) => ({ showStatusInfo: !state.showStatusInfo })),
}))
