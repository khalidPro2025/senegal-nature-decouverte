import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';

const icon = L.divIcon({ className: '', html: '<div class="pin"></div>', iconSize: [22, 22], iconAnchor: [11, 22], popupAnchor: [0, -22] });

export default function DestinationMap({ items, center = [14.2, -15.5], zoom = 6, height = 'h-[480px]', link = true }) {
  return (
    <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} className={`${height} w-full rounded-3xl z-0`}>
      <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {items.map((d) => (
        <Marker key={d.slug} position={d.coords} icon={icon}>
          <Popup>
            <b>{d.name}</b><br />{d.tagline}
            {link && <><br /><Link to={`/destinations/${d.slug}`}>Découvrir →</Link></>}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
