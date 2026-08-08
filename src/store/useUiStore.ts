import { create } from 'zustand'

interface UiState {
  isSidebarCollapsed: boolean
  selectedAssetId: string | null
  selectedMissionId: string | null
  toggleSidebar: () => void
  setSelectedAssetId: (assetId: string | null) => void
  setSelectedMissionId: (missionId: string | null) => void
}

export const useUiStore = create<UiState>((set) => ({
  isSidebarCollapsed: false,
  selectedAssetId: null,
  selectedMissionId: null,
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setSelectedAssetId: (selectedAssetId) => set({ selectedAssetId }),
  setSelectedMissionId: (selectedMissionId) => set({ selectedMissionId }),
}))
