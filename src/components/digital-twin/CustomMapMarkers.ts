import L from 'leaflet'
import type { MapEntityCategory, OperationalStatusLevel } from '@/features/digital-twin/digitalTwinTypes'

const STATUS_COLORS: Record<OperationalStatusLevel, { fill: string; stroke: string }> = {
  operational: { fill: '#22C55E', stroke: '#15803D' },
  warning:     { fill: '#F59E0B', stroke: '#B45309' },
  critical:    { fill: '#EF4444', stroke: '#B91C1C' },
  offline:     { fill: '#64748B', stroke: '#334155' },
  // info — gold, used exclusively for low/informational alert markers
  info:        { fill: '#D4AF37', stroke: '#B8962E' },
}

const CATEGORY_SYMBOLS: Record<MapEntityCategory, string> = {
  city: '🏢',
  powerStation: '⚡',
  substation: '🔌',
  hospital: '🏥',
  shelter: '🛡️',
  generator: '⚙️',
  batteryUnit: '🔋',
  fuelTruck: '🚛',
  repairTeam: '🔧',
  warehouse: '📦',
  alert: '🚨',
}

export function createCustomMarkerIcon(
  category: MapEntityCategory,
  status: OperationalStatusLevel,
  isSelected = false,
) {
  const isAlertCategory = category === 'alert'

  // Alert markers are always given a pulsing ring; their color comes from
  // the STATUS_COLORS entry driven by alertSeverityToStatusLevel (which uses
  // 'info' for low, 'warning' for high/medium, 'critical' for critical).
  // Infrastructure markers use STATUS_COLORS driven by their operational status.
  const colors = STATUS_COLORS[status] ?? STATUS_COLORS.operational

  // Critical alerts AND critical-status infrastructure both pulse
  const showPulse = isAlertCategory || status === 'critical'

  const symbol = CATEGORY_SYMBOLS[category] ?? '📍'

  const html = `
    <div style="
      position: relative;
      width: ${isSelected ? '36px' : '28px'};
      height: ${isSelected ? '36px' : '28px'};
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(10, 25, 47, 0.9);
      border: 2px solid ${colors.fill};
      border-radius: 50%;
      box-shadow: 0 0 ${isSelected ? '16px' : '8px'} ${colors.fill};
      font-size: ${isSelected ? '16px' : '12px'};
      cursor: pointer;
      transition: all 0.2s ease-in-out;
    ">
      ${showPulse ? `<div style="
        position: absolute;
        inset: -4px;
        border-radius: 50%;
        border: 2px solid ${colors.fill};
        animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        opacity: 0.75;
      "></div>` : ''}
      <span style="z-index: 1; line-height: 1;">${symbol}</span>
    </div>
  `

  return L.divIcon({
    html,
    className: 'svitlo-map-marker',
    iconSize: isSelected ? [36, 36] : [28, 28],
    iconAnchor: isSelected ? [18, 18] : [14, 14],
    popupAnchor: [0, -18],
  })
}
