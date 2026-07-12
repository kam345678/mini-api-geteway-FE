import { ShieldCheck, Wifi, WifiOff } from 'lucide-react';

interface Props {
  connected: boolean;
}

export default function Header({ connected }: Props) {
  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 border border-border">
          <ShieldCheck size={20} className="text-allow" />
        </div>
        <div>
          <h1 className="font-display text-lg font-semibold leading-tight text-ink">
            Mini API Gateway
          </h1>
          <p className="font-mono text-xs text-muted">Request Inspector — ด่านคัดกรอง Real-time</p>
        </div>
      </div>

      <div
        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs ${
          connected
            ? 'border-allow/30 bg-allow/10 text-allow'
            : 'border-block/30 bg-block/10 text-block'
        }`}
      >
        {connected ? (
          <>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-allow" />
            </span>
            <Wifi size={13} />
            <span>LIVE</span>
          </>
        ) : (
          <>
            <WifiOff size={13} />
            <span>DISCONNECTED</span>
          </>
        )}
      </div>
    </header>
  );
}
