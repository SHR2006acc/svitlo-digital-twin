import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useSettingsStore } from '@/store/useSettingsStore'
import { Settings as SettingsIcon, Moon, Bell, Layout, Info } from 'lucide-react'

export default function SettingsPage() {
  const {
    criticalAlerts,
    missionUpdates,
    aiRecommendations,
    displayDensity,
    showStatusInfo,
    toggleCriticalAlerts,
    toggleMissionUpdates,
    toggleAiRecommendations,
    setDisplayDensity,
    toggleShowStatusInfo,
  } = useSettingsStore()

  return (
    <AppShell pageTitle="Settings">
      <PageContainer>
        <div className="space-y-6">
          <SectionHeader
            title="Settings"
            subtitle="Platform preferences and display configuration"
            icon={SettingsIcon}
          />

          {/* Appearance */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-svitlo-text-primary">Appearance</h3>
                <p className="text-sm text-svitlo-text-muted">Theme and visual preferences</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border">
                <div>
                  <div className="text-sm font-medium text-svitlo-text-primary">Theme</div>
                  <div className="text-xs text-svitlo-text-muted">Dark mode (SVITLO Command Center)</div>
                </div>
                <div className="px-3 py-1 rounded-full bg-svitlo-primary/10 border border-svitlo-primary/30 text-svitlo-primary text-xs font-semibold">
                  Active
                </div>
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-svitlo-text-primary">Notifications</h3>
                <p className="text-sm text-svitlo-text-muted">Alert and update preferences</p>
              </div>
            </div>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border cursor-pointer hover:border-svitlo-primary/30 transition-colors">
                <div>
                  <div className="text-sm font-medium text-svitlo-text-primary">Critical Alerts</div>
                  <div className="text-xs text-svitlo-text-muted">High-priority incident notifications</div>
                </div>
                <button
                  type="button"
                  onClick={toggleCriticalAlerts}
                  className={`relative w-12 h-6 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
                    criticalAlerts ? 'bg-svitlo-primary' : 'bg-svitlo-border'
                  }`}
                  aria-pressed={criticalAlerts}
                  aria-label="Toggle critical alerts"
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      criticalAlerts ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border cursor-pointer hover:border-svitlo-primary/30 transition-colors">
                <div>
                  <div className="text-sm font-medium text-svitlo-text-primary">Mission Updates</div>
                  <div className="text-xs text-svitlo-text-muted">Mission status and outcome changes</div>
                </div>
                <button
                  type="button"
                  onClick={toggleMissionUpdates}
                  className={`relative w-12 h-6 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
                    missionUpdates ? 'bg-svitlo-primary' : 'bg-svitlo-border'
                  }`}
                  aria-pressed={missionUpdates}
                  aria-label="Toggle mission updates"
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      missionUpdates ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border cursor-pointer hover:border-svitlo-primary/30 transition-colors">
                <div>
                  <div className="text-sm font-medium text-svitlo-text-primary">AI Recommendations</div>
                  <div className="text-xs text-svitlo-text-muted">AI Commander decision suggestions</div>
                </div>
                <button
                  type="button"
                  onClick={toggleAiRecommendations}
                  className={`relative w-12 h-6 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
                    aiRecommendations ? 'bg-svitlo-primary' : 'bg-svitlo-border'
                  }`}
                  aria-pressed={aiRecommendations}
                  aria-label="Toggle AI recommendations"
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      aiRecommendations ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </label>
            </div>
          </Card>

          {/* Display */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
                <Layout className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-svitlo-text-primary">Display</h3>
                <p className="text-sm text-svitlo-text-muted">Interface density and information</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border">
                <div className="text-sm font-medium text-svitlo-text-primary mb-2">Display Density</div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDisplayDensity('comfortable')}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
                      displayDensity === 'comfortable'
                        ? 'bg-svitlo-primary text-white'
                        : 'bg-svitlo-card text-svitlo-text-secondary hover:text-svitlo-text-primary'
                    }`}
                    aria-pressed={displayDensity === 'comfortable'}
                  >
                    Comfortable
                  </button>
                  <button
                    type="button"
                    onClick={() => setDisplayDensity('compact')}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
                      displayDensity === 'compact'
                        ? 'bg-svitlo-primary text-white'
                        : 'bg-svitlo-card text-svitlo-text-secondary hover:text-svitlo-text-primary'
                    }`}
                    aria-pressed={displayDensity === 'compact'}
                  >
                    Compact
                  </button>
                </div>
              </div>

              <label className="flex items-center justify-between p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border cursor-pointer hover:border-svitlo-primary/30 transition-colors">
                <div>
                  <div className="text-sm font-medium text-svitlo-text-primary">Show Status Information</div>
                  <div className="text-xs text-svitlo-text-muted">Display detailed status badges and indicators</div>
                </div>
                <button
                  type="button"
                  onClick={toggleShowStatusInfo}
                  className={`relative w-12 h-6 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
                    showStatusInfo ? 'bg-svitlo-primary' : 'bg-svitlo-border'
                  }`}
                  aria-pressed={showStatusInfo}
                  aria-label="Toggle status information"
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      showStatusInfo ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </label>
            </div>
          </Card>

          {/* System Information */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-svitlo-text-primary">System Information</h3>
                <p className="text-sm text-svitlo-text-muted">Application details</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border">
                <div className="text-sm text-svitlo-text-secondary">Application</div>
                <div className="text-sm font-medium text-svitlo-text-primary">SVITLO Emergency Operations Platform</div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border">
                <div className="text-sm text-svitlo-text-secondary">Version</div>
                <div className="text-sm font-medium text-svitlo-text-primary">0.1.0</div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-svitlo-card/50 border border-svitlo-border">
                <div className="text-sm text-svitlo-text-secondary">Environment</div>
                <div className="text-sm font-medium text-svitlo-text-primary">Development</div>
              </div>
            </div>
          </Card>
        </div>
      </PageContainer>
    </AppShell>
  )
}
