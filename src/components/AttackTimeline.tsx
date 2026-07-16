import { useMemo } from 'react';
import { AlertOctagon } from 'lucide-react';
import { LogEntry } from '../types/log';

interface Props {
  logs: LogEntry[]; // เรียงจากล่าสุด -> เก่าสุด (ใช้ชุดเดียวกับ LogTable/GateStrip)
}

const SEVERITY_BORDER: Record<string, string> = {
  LOW: 'border-l-tag-general',
  MEDIUM: 'border-l-tag-payment',
  HIGH: 'border-l-[#FF9457]',
  CRITICAL: 'border-l-block',
};

function formatTime(ts: string) {
  try {
    return new Date(ts).toLocaleTimeString('th-TH', { hour12: false });
  } catch {
    return ts;
  }
}

export default function AttackTimeline({ logs }: Props) {
  const alerts = useMemo(() => logs.filter((l) => l.isBlocked).slice(0, 30), [logs]);

  return (
    <div className="flex h-full flex-col border border-border bg-surface">
      <div className="flex shrink-0 items-center gap-1.5 border-b border-border px-3 py-2">
        <AlertOctagon size={13} className="text-block" />
        <h3 className="font-display text-xs font-semibold text-ink">Attack Alert Log</h3>
        <span className="ml-auto font-mono text-[10px] text-muted">{alerts.length}</span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-1 py-1">
        {alerts.length === 0 ? (
          <p className="flex h-full items-center justify-center font-mono text-[11px] text-muted">
            ยังไม่มีการโจมตีที่ถูกสกัด
          </p>
        ) : (
          <ul className="space-y-0.5">
            {alerts.map((log, index) => {
              const attackLabel = log.attackType?.[0]|| 'Unknown';
              const borderClass = SEVERITY_BORDER[log.severity ?? ''] || 'border-l-block';
              return (
                <li
                  key={log._id}
                  className={`flex items-center gap-2 border-l-2 bg-surface-2/40 px-2 py-1 font-mono text-[11px] ${borderClass} ${
                    index === 0 ? 'animate-slide-in' : ''
                  }`}
                  title={log.path}
                >
                  <span className="shrink-0 text-muted">{formatTime(log.timestamp)}</span>
                  <span className="shrink-0 font-semibold text-block">{attackLabel}</span>
                  <span className="truncate text-ink/70">{log.path}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
