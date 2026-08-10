import { useEffect } from 'react'
import L from 'leaflet'
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet'
import { MapPin, Navigation } from 'lucide-react'
import type { EnrichedMissionView } from '@/features/missions/missionTypes'

interface MissionTrackingMapProps {
  mission: EnrichedMissionView
}

function MapResizer() {
  const map = useMap()
  useEffect(() => {
    map.invalidateSize()
  }, [map])
  return null
}

const originIcon = L.divIcon({
  html: `<div style="background:#0F172A; border:2px solid #EAB308; border-radius:50%; width:24px; height:24px; display:flex; align-items:center; justify-content:center; color:#EAB308; font-size:12px; font-weight:bold;">📍</div>`,
  className: 'svitlo-map-marker',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
})

const destinationIcon = L.divIcon({
  html: `<div style="background:#0F172A; border:2px solid #EF4444; border-radius:50%; width:24px; height:24px; display:flex; align-items:center; justify-content:center; color:#EF4444; font-size:12px; font-weight:bold;">🎯</div>`,
  className: 'svitlo-map-marker',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
})

const vehicleIcon = L.divIcon({
  html: `<div style="background:#0F172A; border:2px solid #D4AF37; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; color:#D4AF37; font-size:14px; box-shadow: 0 0 10px #D4AF37;">🚛</div>`,
  className: 'svitlo-map-marker',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
})

export function MissionTrackingMap({ mission }: MissionTrackingMapProps) {
  const destLat = (mission.destinationLatitude as number | undefined) ?? (mission.latitude as number | undefined)
  const destLng = (mission.destinationLongitude as number | undefined) ?? (mission.longitude as number | undefined)
  const origLat = mission.originLatitude as number | undefined
  const origLng = mission.originLongitude as number | undefined
  const currLat = mission.currentLatitude as number | undefined
  const currLng = mission.currentLongitude as number | undefined

  if (!destLat || !destLng) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-center bg-svitlo-background/40 border border-svitlo-border/50 rounded-xl min-h-[180px]">
        <MapPin className="w-6 h-6 text-svitlo-text-muted mb-2" aria-hidden="true" />
        <span className="text-xs font-semibold text-svitlo-text-secondary">No Live Coordinates Available</span>
        <span className="text-[11px] text-svitlo-text-muted mt-0.5">
          Destination asset {mission.destinationAssetId || mission.cityName} does not report active GPS position telemetry.
        </span>
      </div>
    )
  }

  const center: [number, number] = currLat && currLng ? [currLat, currLng] : [destLat, destLng]

  const polylineCoords: [number, number][] = []
  if (origLat && origLng) polylineCoords.push([origLat, origLng])
  if (currLat && currLng && (currLat !== origLat || currLng !== origLng)) polylineCoords.push([currLat, currLng])
  if (destLat && destLng) polylineCoords.push([destLat, destLng])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] font-semibold text-svitlo-text-muted uppercase tracking-wider">
        <span className="flex items-center gap-1">
          <Navigation className="w-3.5 h-3.5 text-svitlo-primary" aria-hidden="true" />
          Live Route Tracking
        </span>
        {Boolean(mission.routeDistanceKm) && (
          <span className="font-mono text-svitlo-primary">
            {String(mission.routeDistanceKm)} km • {String(mission.estimatedTravelTime || 15)} min
          </span>
        )}
      </div>

      <div className="h-48 w-full rounded-xl overflow-hidden border border-svitlo-border/70 relative shadow-inner">
        <MapContainer
          center={center}
          zoom={12}
          scrollWheelZoom={false}
          className="h-full w-full bg-svitlo-background"
        >
          <MapResizer />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          {/* Polyline route */}
          {polylineCoords.length >= 2 && (
            <Polyline
              positions={polylineCoords}
              pathOptions={{ color: mission.routeColor as string || '#EAB308', weight: 3, dashArray: '6, 6' }}
            />
          )}

          {/* Origin Marker */}
          {origLat && origLng && (
            <Marker position={[origLat, origLng]} icon={originIcon}>
              <Popup>
                <div className="p-1 text-xs">
                  <strong>Origin Base</strong>
                  <br />
                  {mission.cityName}
                </div>
              </Popup>
            </Marker>
          )}

          {/* Current Vehicle Position Marker */}
          {currLat && currLng && (
            <Marker position={[currLat, currLng]} icon={vehicleIcon}>
              <Popup>
                <div className="p-1 text-xs">
                  <strong>En Route: {mission.title}</strong>
                  <br />
                  Status: {mission.movementStatus as string || mission.status}
                </div>
              </Popup>
            </Marker>
          )}

          {/* Destination Marker */}
          <Marker position={[destLat, destLng]} icon={destinationIcon}>
            <Popup>
              <div className="p-1 text-xs">
                <strong>Destination: {mission.destinationAssetId || mission.cityName}</strong>
                <br />
                Asset: {mission.destinationAssetType || 'Target'}
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  )
}
