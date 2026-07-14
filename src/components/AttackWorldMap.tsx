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

  const size = Math.min(20 + totalAttacks * 2, 48);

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
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex shrink-0 items-center justify-between border-b border-border px-3 py-2">
        <span className="font-display text-xs font-semibold text-ink">🌍 World Attack Map</span>
        <span className="font-mono text-[10px] text-muted">{data.length} จุดที่พบ</span>
      </div>

      <div className="min-h-0 flex-1">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          minZoom={2}
          maxZoom={8}
          maxBounds={[
            [-85, -180],
            [85, 180],
          ]}
          maxBoundsViscosity={1.0}
          worldCopyJump={false}
          style={{ height: '100%', width: '100%' }}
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
                <div className="min-w-[200px] space-y-0.5 font-mono text-xs">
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
      </div>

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
          background: #F0654F;
          box-shadow: 0 0 14px #F0654F, 0 0 28px #F0654F;
          animation: cyberPulse 1.5s infinite;
        }

        .cyber-marker .pulse {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid #F0654F;
          animation: cyberRing 1.8s infinite;
        }

        .cyber-marker.warning .core {
          background: #FFC163;
          box-shadow: 0 0 14px #FFC163, 0 0 28px #FFC163;
        }

        .cyber-marker.warning .pulse {
          border-color: #FFC163;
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
