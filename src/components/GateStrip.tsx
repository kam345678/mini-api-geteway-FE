import { LucideIcon, DoorOpen, Check, X } from 'lucide-react';
import { LogEntry } from '../types/log';
import { getTagMeta } from '../lib/tagMeta';

interface Props {
  events: LogEntry[]; // เรียงจากล่าสุด -> เก่าสุด
}

function GateToken({ log }: { log: LogEntry }) {
  const meta = getTagMeta(log.tag);
  const Icon: LucideIcon = meta.icon;

  return (
    <div
      title={`${log.method} ${log.path}`}
      className={`animate-slide-in relative flex shrink-0 items-center justify-center rounded-full ${
        log.isBlocked ? 'ring-1 ring-block/50' : 'ring-1 ring-allow/40'
      }`}
    >
      <div
        className="flex h-7 w-7 items-center justify-center rounded-full"
        style={{ backgroundColor: `${meta.color}22`, color: meta.color }}
      >
        <Icon size={12} />
      </div>
      <div
        className={`absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-surface ${
          log.isBlocked ? 'animate-stamp bg-block' : 'bg-allow'
        }`}
      >
        {log.isBlocked ? (
          <X size={7} className="text-surface" strokeWidth={3} />
        ) : (
          <Check size={7} className="text-surface" strokeWidth={3} />
        )}
      </div>
    </div>
  );
}

export default function GateStrip({ events }: Props) {
  const visible = events.slice(0, 20);

  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-border bg-surface-2/40 px-3 py-2">
      <div className="flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wide text-muted">
        <DoorOpen size={12} />
        <span className="hidden sm:inline">Gate</span>
      </div>
      <div className="h-6 w-px shrink-0 bg-border" />
      <div className="flex flex-1 items-center gap-2 overflow-x-auto">
        {visible.length === 0 ? (
          <span className="font-mono text-[11px] text-muted">รอ request เข้ามา...</span>
        ) : (
          visible.map((log) => <GateToken key={log._id} log={log} />)
        )}
      </div>
    </div>
  );
}
