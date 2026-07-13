import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import { divIcon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { GeoAttack } from '../types/log';

interface Props {
  data: GeoAttack[];
}

function createCyberMarker(totalAttacks: number, attackTypes: string[]) {
  const isCritical = attackTypes.some((type) =>
    ['SQL Injection', 'RCE', 'Command Injection'].includes(type),
  );

  const size = Math.min(24 + totalAttacks * 2, 56);

  return divIcon({
    className: '',
    html: `
      <div class="cyber-marker ${isCritical ? 'critical' : 'warning'}" style="--size:${size}px">
        <div class="pulse"></div>
        <div class="core"></div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export default function AttackWorldMap({ data }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-lg">
      <div className="border-b border-slate-700 px-4 py-3 text-lg font-semibold text-white">
        🌍 World Attack Map
      </div>

      <MapContainer
        center={[20, 0]}
        zoom={2}
        minZoom={2}
        maxZoom={8}
        maxBounds={[[-85, -180], [85, 180]]}
        maxBoundsViscosity={1.0}
        worldCopyJump={false}
        style={{ height: '500px', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors &copy; CARTO'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          noWrap={true}
        />

        {data.map((attack) => (
          <Marker
            key={`${attack.ip}-${attack.latitude}-${attack.longitude}`}
            position={[attack.latitude, attack.longitude]}
            icon={createCyberMarker(attack.totalAttacks, attack.attackTypes)}
          >
            <Popup>
              <div className="min-w-[220px] text-sm">
                <div><strong>IP:</strong> {attack.ip}</div>
                <div><strong>Country:</strong> {attack.country}</div>
                <div><strong>City:</strong> {attack.city}</div>
                <div><strong>ISP:</strong> {attack.isp}</div>
                <div><strong>ASN:</strong> {attack.asn}</div>
                <div><strong>Attack:</strong> {attack.attackTypes.join(', ')}</div>
                <div><strong>Total:</strong> {attack.totalAttacks}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <style>{`
        .cyber-marker {
          position: relative;
          width: var(--size);
          height: var(--size);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cyber-marker .core {
          width: 45%;
          height: 45%;
          border-radius: 50%;
          background: #ef4444;
          box-shadow: 0 0 14px #ef4444, 0 0 28px #ef4444;
          animation: cyberPulse 1.5s infinite;
        }

        .cyber-marker .pulse {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid #ef4444;
          animation: cyberRing 1.8s infinite;
        }

        .cyber-marker.warning .core {
          background: #f59e0b;
          box-shadow: 0 0 14px #f59e0b, 0 0 28px #f59e0b;
        }

        .cyber-marker.warning .pulse {
          border-color: #f59e0b;
        }

        .cyber-marker:hover {
          transform: scale(1.25);
          transition: transform .2s ease;
        }

        @keyframes cyberPulse {
          50% { transform: scale(.7); }
        }

        @keyframes cyberRing {
          0% { transform: scale(.5); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
}