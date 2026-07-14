import { Activity, CheckCircle2, Ban, ShieldAlert, Globe2 } from 'lucide-react';
import { LogStats } from '../types/log';
import StatusChart from './StatusChart';

interface Props {
  stats: LogStats | null;
  countriesCount: number;
}

function StatCard({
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
    <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accentClass}`}>
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1.5">
          <p className="font-mono text-xl font-semibold leading-none text-ink">{value}</p>
        </div>
        <p className="truncate text-[11px] text-muted">{label}</p>
        {extra}
      </div>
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
    <div className="grid shrink-0 grid-cols-2 gap-3 px-5 py-3 sm:grid-cols-3 lg:grid-cols-5">
      <StatCard
        icon={Activity}
        label="Requests ทั้งหมด"
        value={total}
        accentClass="bg-tag-general/15 text-tag-general"
      />
      <StatCard
        icon={CheckCircle2}
        label="ผ่านด่าน (Allowed)"
        value={allowed}
        accentClass="bg-allow/15 text-allow"
      />
      <StatCard
        icon={Ban}
        label={`ถูกสกัด (Blocked) · ${blockedPct}%`}
        value={blocked}
        accentClass="bg-block/15 text-block"
        extra={<StatusChart stats={stats} variant="mini" />}
      />
      <StatCard
        icon={ShieldAlert}
        label="ประเภท Attack ที่พบ"
        value={attackTypeCount}
        accentClass="bg-tag-payment/15 text-tag-payment"
      />
      <StatCard
        icon={Globe2}
        label="ประเทศที่พบการโจมตี"
        value={countriesCount}
        accentClass="bg-tag-user/15 text-tag-user"
      />
    </div>
  );
}
