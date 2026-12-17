import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useMemo } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from 'react-router-dom'
import type { Property } from '../types/property'
import { formatBRL, formatCompactBRL } from '../utils/format'

const SAO_PAULO: [number, number] = [-23.5505, -46.6333]

function priceIcon(property: Property, active: boolean) {
  const label = formatCompactBRL(property.price) + (property.purpose === 'aluguel' ? '/mês' : '')
  return L.divIcon({
    className: 'price-marker-wrap',
    html: `<span class="price-marker${active ? ' price-marker--active' : ''}">${label}</span>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  })
}

function FitBounds({ properties, focusId }: { properties: Property[]; focusId?: string }) {
  const map = useMap()
  useEffect(() => {
    const focus = focusId ? properties.find((p) => p.id === focusId) : undefined
    if (focus) {
      map.setView([focus.lat, focus.lng], Math.max(map.getZoom(), 14), { animate: true })
      return
    }
    if (properties.length === 0) {
      map.setView(SAO_PAULO, 11)
      return
    }
    const bounds = L.latLngBounds(properties.map((p) => [p.lat, p.lng] as [number, number]))
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 })
  }, [map, properties, focusId])
  return null
}

interface Props {
  properties: Property[]
  highlightedId?: string | null
  onMarkerHover?: (id: string | null) => void
  focusId?: string
  className?: string
  label?: string
}

export function PropertyMap({
  properties,
  highlightedId,
  onMarkerHover,
  focusId,
  className,
  label = 'Mapa de imóveis',
}: Props) {
  const markers = useMemo(
    () =>
      properties.map((p) => ({
        property: p,
        icon: priceIcon(p, highlightedId === p.id),
      })),
    [properties, highlightedId],
  )

  return (
    <div className={`map ${className ?? ''}`} role="region" aria-label={label}>
      <MapContainer center={SAO_PAULO} zoom={11} scrollWheelZoom className="map__canvas">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds properties={properties} focusId={focusId} />
        {markers.map(({ property, icon }) => (
          <Marker
            key={property.id}
            position={[property.lat, property.lng]}
            icon={icon}
            title={property.title}
            alt={`Marcador: ${property.title}`}
            zIndexOffset={highlightedId === property.id ? 1000 : 0}
            eventHandlers={{
              mouseover: () => onMarkerHover?.(property.id),
              mouseout: () => onMarkerHover?.(null),
            }}
          >
            <Popup>
              <div className="map-popup">
                <strong>{property.title}</strong>
                <span>
                  {formatBRL(property.price)}
                  {property.purpose === 'aluguel' ? '/mês' : ''}
                </span>
                <Link to={`/imoveis/${property.id}`}>Ver detalhes</Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
