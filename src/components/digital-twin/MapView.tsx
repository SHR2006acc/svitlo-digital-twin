import { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { MapMarkerEntity } from '@/features/digital-twin/digitalTwinTypes'
import { createCustomMarkerIcon } from './CustomMapMarkers'

interface MapViewProps {
  entities: MapMarkerEntity[]
  selectedEntityId: string | null
  onSelectEntity: (entityId: string | null) => void
  selectedCityCoords: [number, number] | null
  center?: [number, number]
  zoom?: number
}

// Controller component to smoothly animate camera view when city or reset is selected
function MapCameraController({
  targetCoords,
  defaultCenter,
  defaultZoom,
}: {
  targetCoords: [number, number] | null
  defaultCenter: [number, number]
  defaultZoom: number
}) {
  const map = useMap()

  useEffect(() => {
    if (targetCoords) {
      map.flyTo(targetCoords, 11, { duration: 1.5 })
    } else {
      map.flyTo(defaultCenter, defaultZoom, { duration: 1.5 })
    }
  }, [targetCoords, defaultCenter, defaultZoom, map])

  return null
}

const DEFAULT_CENTER: [number, number] = [48.3794, 31.1656]
const DEFAULT_ZOOM = 6

export function MapView({
  entities,
  selectedEntityId,
  onSelectEntity,
  selectedCityCoords,
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
}: MapViewProps) {
  return (
    <div className="relative w-full h-full min-h-[500px] rounded-xl overflow-hidden border border-svitlo-border shadow-glow bg-svitlo-background">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className="w-full h-full z-0"
        style={{ background: '#0B132B' }}
      >
        <MapCameraController
          targetCoords={selectedCityCoords}
          defaultCenter={center}
          defaultZoom={zoom}
        />

        {/* CartoDB Dark Matter tile layer for sleek SVITLO dark UI theme */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {/* Markers */}
        {entities.map((entity) => {
          const isSelected = entity.id === selectedEntityId
          const icon = createCustomMarkerIcon(entity.category, entity.statusLevel, isSelected)

          return (
            <Marker
              key={entity.id}
              position={[entity.latitude, entity.longitude]}
              icon={icon}
              eventHandlers={{
                click: () => onSelectEntity(entity.id),
              }}
            >
              <Popup className="svitlo-map-popup">
                <div className="p-2 space-y-1.5 text-xs text-svitlo-text-primary bg-svitlo-card border border-svitlo-border rounded-lg">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-svitlo-primary truncate">{entity.name}</span>
                    <StatusBadge status={entity.rawStatus} compact />
                  </div>
                  <p className="text-[11px] text-svitlo-text-muted">{entity.subtitle}</p>
                  {entity.capacityInfo && (
                    <p className="text-[11px] font-mono text-svitlo-text-secondary font-semibold">
                      {entity.capacityInfo}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectEntity(entity.id)}
                    className="w-full mt-1 px-2 py-1 rounded bg-svitlo-primary/10 border border-svitlo-primary/30 text-svitlo-primary text-[10px] font-bold hover:bg-svitlo-primary/20 transition-colors"
                  >
                    View Details & Action →
                  </button>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
    </div>
  )
}
