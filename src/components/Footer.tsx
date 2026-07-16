import { useEffect, useState } from 'react';

interface Props {
  connected: boolean;
}

const SEVERITY_LEGEND: { label: string; className: string }[] = [
  { label: 'Low', className: 'bg-tag-general' },
  { label: 'Medium', className: 'bg-tag-payment' },
  { label: 'High', className: 'bg-[#FF9457]' },
  { label: 'Critical', className: 'bg-block' },
];

export default function Footer({ connected }: Props) {
  const [lastSync, setLastSync] = useState(new Date());

  useEffect(() => {
    if (!connected) return;
    setLastSync(new Date());
  }, [connected]);

  return (
    <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-4 py-1.5 font-mono text-[10px] text-muted">
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-allow" /> Allowed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-block" /> Blocked
          </span>
        </span>

        <span className="hidden items-center gap-3 sm:flex">
          <span className="text-[9px] uppercase tracking-wide text-muted/70">Severity</span>
          {SEVERITY_LEGEND.map((s) => (
            <span key={s.label} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${s.className}`} /> {s.label}
            </span>
          ))}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span>Last sync: {lastSync.toLocaleTimeString('th-TH', { hour12: false })}</span>
        <span className="text-muted/60">Mini API Gateway Inspector · v1.0</span>
      </div>
    </footer>
  );
}
