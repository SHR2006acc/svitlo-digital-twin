import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Building,
  Clock,
  Compass,
  Hospital,
  MapPin,
  Package,
  Shield,
  ShieldAlert,
  Truck,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { MapMarkerEntity } from '@/features/digital-twin/digitalTwinTypes'

interface EntityDetailPanelProps {
  entity: MapMarkerEntity | null
  onClose: () => void
}

function getIcon(category: string) {
  switch (category) {
    case 'powerStation':
    case 'substation':
    case 'generator':
      return Zap
    case 'hospital':
      return Hospital
    case 'shelter':
      return Shield
    case 'batteryUnit':
      return BatteryCharging
    case 'fuelTruck':
      return Truck
    case 'repairTeam':
      return Wrench
    case 'warehouse':
      return Package
    case 'alert':
      return AlertTriangle
    case 'city':
    default:
      return Building
  }
}

export function EntityDetailPanel({ entity, onClose }: EntityDetailPanelProps) {
  if (!entity) return null

  const Icon = getIcon(entity.category)

  return (
    <div className="bg-svitlo-card/95 backdrop-blur-md border border-svitlo-border rounded-xl p-4 shadow-glow w-full max-w-sm text-svitlo-text-primary text-xs space-y-4 animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-svitlo-border/60">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 rounded-lg bg-svitlo-primary/10 border border-svitlo-primary/30 text-svitlo-primary shrink-0">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold text-svitlo-primary uppercase tracking-wider">
              {entity.category}
            </div>
            <h3 className="text-sm font-bold text-svitlo-text-primary truncate">{entity.name}</h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-svitlo-text-muted hover:text-svitlo-text-primary hover:bg-svitlo-background/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary shrink-0"
          aria-label="Close details panel"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Primary specs grid */}
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2.5 rounded-lg bg-svitlo-background/60 border border-svitlo-border flex flex-col gap-1">
          <span className="text-[10px] text-svitlo-text-muted font-medium uppercase">Operational Status</span>
          <StatusBadge status={entity.rawStatus} className="self-start text-[10px]" />
        </div>

        <div className="p-2.5 rounded-lg bg-svitlo-background/60 border border-svitlo-border flex flex-col gap-1">
          <span className="text-[10px] text-svitlo-text-muted font-medium uppercase">Location</span>
          <span className="text-xs font-semibold text-svitlo-text-primary truncate flex items-center gap-1">
            <MapPin className="w-3 h-3 text-svitlo-primary shrink-0" aria-hidden="true" />
            {entity.cityName}
          </span>
        </div>
      </div>

      {/* Subtitle & Metrics */}
      <div className="space-y-2 p-3 rounded-lg bg-svitlo-background/40 border border-svitlo-border/60">
        {entity.subtitle && (
          <div className="flex items-center gap-2 text-svitlo-text-secondary">
            <Activity className="w-3.5 h-3.5 text-svitlo-primary shrink-0" aria-hidden="true" />
            <span>{entity.subtitle}</span>
          </div>
        )}

        {entity.capacityInfo && (
          <div className="flex items-center gap-2 text-svitlo-text-primary font-mono font-bold">
            <Zap className="w-3.5 h-3.5 text-svitlo-warning shrink-0" aria-hidden="true" />
            <span>{entity.capacityInfo}</span>
          </div>
        )}

        {entity.riskScore !== undefined && (
          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-svitlo-border/40">
            <span className="text-svitlo-text-muted flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-svitlo-warning" aria-hidden="true" />
              Risk Index Score
            </span>
            <span
              className={`font-mono font-bold ${
                entity.riskScore > 70
                  ? 'text-svitlo-critical'
                  : entity.riskScore > 40
                  ? 'text-svitlo-warning'
                  : 'text-svitlo-success'
              }`}
            >
              {entity.riskScore} / 100
            </span>
          </div>
        )}

        {entity.lastUpdate && (
          <div className="flex items-center gap-1.5 text-[10px] text-svitlo-text-muted pt-1">
            <Clock className="w-3 h-3" aria-hidden="true" />
            <span>Telemetry timestamp: {new Date(entity.lastUpdate).toLocaleString()}</span>
          </div>
        )}
      </div>

      {/* Coordinates readout */}
      <div className="flex items-center justify-between text-[10px] font-mono text-svitlo-text-muted px-2 py-1.5 rounded bg-svitlo-background/60 border border-svitlo-border/40">
        <span>LAT: {entity.latitude.toFixed(6)}</span>
        <span>LNG: {entity.longitude.toFixed(6)}</span>
      </div>

      {/* Quick operational actions */}
      <div className="pt-2 border-t border-svitlo-border/60 flex gap-2">
        {entity.category === 'alert' ? (
          <Link
            to="/alerts"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-svitlo-critical/15 border border-svitlo-critical/30 text-svitlo-critical font-bold hover:bg-svitlo-critical/25 transition-colors text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-critical"
          >
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Dispatch Incident</span>
          </Link>
        ) : (
          <Link
            to="/missions"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-svitlo-primary/10 border border-svitlo-primary/30 text-svitlo-primary font-bold hover:bg-svitlo-primary/20 transition-colors text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary"
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Plan Field Mission</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  )
}
