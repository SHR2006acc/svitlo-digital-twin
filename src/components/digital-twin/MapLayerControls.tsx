import { useState } from 'react'
import {
  AlertTriangle,
  BatteryCharging,
  Building,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Hospital,
  Layers,
  Package,
  Shield,
  Square,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react'
import type { MapLayerVisibility } from '@/features/digital-twin/digitalTwinTypes'

interface MapLayerControlsProps {
  visibility: MapLayerVisibility
  onToggleLayer: (key: keyof MapLayerVisibility) => void
  onToggleAll: (enable: boolean) => void
}

interface LayerItem {
  key: keyof MapLayerVisibility
  label: string
  icon: React.ElementType
  category: 'Infrastructure' | 'Resources' | 'Operations'
}

const LAYERS: LayerItem[] = [
  // Infrastructure
  { key: 'powerStations', label: 'Power Stations', icon: Zap, category: 'Infrastructure' },
  { key: 'substations', label: 'Substations', icon: Zap, category: 'Infrastructure' },
  { key: 'hospitals', label: 'Hospitals', icon: Hospital, category: 'Infrastructure' },
  { key: 'shelters', label: 'Shelters', icon: Shield, category: 'Infrastructure' },
  { key: 'cities', label: 'City Centers', icon: Building, category: 'Infrastructure' },

  // Resources
  { key: 'generators', label: 'Generators', icon: Zap, category: 'Resources' },
  { key: 'batteryUnits', label: 'Battery Units', icon: BatteryCharging, category: 'Resources' },
  { key: 'fuelTrucks', label: 'Fuel Trucks', icon: Truck, category: 'Resources' },
  { key: 'repairTeams', label: 'Repair Teams', icon: Wrench, category: 'Resources' },
  { key: 'warehouses', label: 'Warehouses', icon: Package, category: 'Resources' },

  // Operations
  { key: 'alerts', label: 'Active Alerts', icon: AlertTriangle, category: 'Operations' },
]

export function MapLayerControls({
  visibility,
  onToggleLayer,
  onToggleAll,
}: MapLayerControlsProps) {
  const [isOpen, setIsOpen] = useState(true)

  const categories: ('Infrastructure' | 'Resources' | 'Operations')[] = [
    'Infrastructure',
    'Resources',
    'Operations',
  ]

  const allActive = Object.values(visibility).every(Boolean)

  return (
    <div className="bg-svitlo-card/90 backdrop-blur-md border border-svitlo-border rounded-xl p-3 shadow-glow w-64 text-svitlo-text-primary text-xs">
      <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-svitlo-border/60">
        <div className="flex items-center gap-2 font-bold text-svitlo-text-primary">
          <Layers className="w-4 h-4 text-svitlo-primary" aria-hidden="true" />
          <span>Operational Layers</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onToggleAll(!allActive)}
            className="text-[10px] text-svitlo-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary rounded px-1"
          >
            {allActive ? 'Clear all' : 'Select all'}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 rounded text-svitlo-text-muted hover:text-svitlo-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary"
            aria-label={isOpen ? 'Collapse layer controls' : 'Expand layer controls'}
          >
            {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {categories.map((cat) => {
            const catLayers = LAYERS.filter((l) => l.category === cat)
            return (
              <div key={cat} className="space-y-1">
                <div className="text-[10px] font-bold text-svitlo-text-muted uppercase tracking-wider px-1">
                  {cat}
                </div>
                {catLayers.map((layer) => {
                  const Icon = layer.icon
                  const active = visibility[layer.key]
                  return (
                    <button
                      key={layer.key}
                      type="button"
                      onClick={() => onToggleLayer(layer.key)}
                      className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg transition-colors text-left ${
                        active
                          ? 'bg-svitlo-primary/10 text-svitlo-text-primary font-semibold'
                          : 'text-svitlo-text-muted hover:bg-svitlo-background/60'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-svitlo-primary' : 'text-svitlo-text-muted'}`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{layer.label}</span>
                      </div>
                      {active ? (
                        <CheckSquare className="w-3.5 h-3.5 text-svitlo-primary shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-3.5 h-3.5 text-svitlo-text-muted/40 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
