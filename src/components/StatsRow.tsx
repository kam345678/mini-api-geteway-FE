import { Activity, CheckCircle2, Ban, ShieldAlert, Globe2 } from 'lucide-react';
import { LogStats } from '../types/log';
import StatusChart from './StatusChart';

interface Props {
  stats: LogStats | null;
  countriesCount: number;
}

function StatLine({
  icon: Icon,
  label,
  value,
  accentClass,
  extra,
}: {
  icon: typeof Activity;
  label: string;
  value: number | string;
  accentClass: string;
  extra?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-border/60 px-2.5 py-1.5 last:border-b-0">
      <div className={`flex h-6 w-6 shrink-0 items-center justify-center ${accentClass}`}>
        <Icon size={13} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[10px] text-muted">{label}</p>
        {extra}
      </div>
      <p className="font-mono text-sm font-semibold text-ink">{value}</p>
    </div>
  );
}

export default function StatsRow({ stats, countriesCount }: Props) {
  const total = stats?.total ?? 0;
  const allowed = stats?.allowedTotal ?? 0;
  const blocked = stats?.blockedTotal ?? 0;
  const attackTypeCount = stats?.byAttackType?.length ?? 0;
  const blockedPct = total > 0 ? Math.round((blocked / total) * 100) : 0;

  return (
    <div className="flex h-full flex-col border border-border bg-surface">
      <div className="shrink-0 border-b border-border px-2.5 py-2">
        <h3 className="font-display text-xs font-semibold text-ink">Overview</h3>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <StatLine icon={Activity} label="Requests ทั้งหมด" value={total} accentClass="text-tag-general" />
        <StatLine icon={CheckCircle2} label="ผ่านด่าน (Allowed)" value={allowed} accentClass="text-allow" />
        <StatLine
          icon={Ban}
          label={`ถูกสกัด (Blocked) · ${blockedPct}%`}
          value={blocked}
          accentClass="text-block"
          extra={<StatusChart stats={stats} variant="mini" />}
        />
        <StatLine icon={ShieldAlert} label="ประเภท Attack" value={attackTypeCount} accentClass="text-tag-payment" />
        <StatLine icon={Globe2} label="ประเทศที่พบ" value={countriesCount} accentClass="text-tag-user" />
      </div>
    </div>
  );
}
