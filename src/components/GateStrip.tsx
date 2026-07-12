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
      key={log._id}
      title={`${log.method} ${log.path}`}
      className={`animate-slide-in flex shrink-0 flex-col items-center gap-1.5 rounded-xl border px-3 py-2.5 ${
        log.isBlocked
          ? 'border-block/40 bg-block/10'
          : 'border-allow/30 bg-surface-2'
      }`}
    >
      <div className="relative">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full"
          style={{ backgroundColor: `${meta.color}22`, color: meta.color }}
        >
          <Icon size={15} />
        </div>
        <div
          className={`absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-surface ${
            log.isBlocked ? 'animate-stamp bg-block' : 'bg-allow'
          }`}
        >
          {log.isBlocked ? (
            <X size={10} className="text-surface" strokeWidth={3} />
          ) : (
            <Check size={10} className="text-surface" strokeWidth={3} />
          )}
        </div>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-wide text-muted">
        {meta.label}
      </span>
    </div>
  );
}

export default function GateStrip({ events }: Props) {
  const visible = events.slice(0, 14);

  return (
    <div className="border-b border-border bg-surface px-6 py-4">
      <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted">
        <DoorOpen size={14} />
        <span>ด่านตรวจ (Live Gate) — request ล่าสุดที่ผ่าน/ถูกสกัด</span>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-1">
        {/* Gate marker: จุดตรวจที่ยึดตำแหน่งไว้ทางซ้ายสุด */}
        <div className="flex shrink-0 flex-col items-center gap-1.5 rounded-xl border-2 border-dashed border-border px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg text-ink/70">
            <DoorOpen size={15} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wide text-muted">Gate</span>
        </div>

        <div className="h-10 w-px shrink-0 bg-border" />

        {visible.length === 0 ? (
          <span className="font-mono text-xs text-muted">
            ยังไม่มี request เข้ามา... ลองยิงจาก Postman ดูสิ
          </span>
        ) : (
          visible.map((log) => <GateToken key={log._id} log={log} />)
        )}
      </div>
    </div>
  );
}
