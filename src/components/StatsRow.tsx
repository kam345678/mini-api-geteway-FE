import { Activity, CheckCircle2, Ban, Tags, ShieldAlert, ListChecks } from 'lucide-react';
import { LogStats } from '../types/log';

interface Props {
  stats: LogStats | null;
}

function StatCard({
  icon: Icon,
  label,
  value,
  accentClass,
}: {
  icon: typeof Activity;
  label: string;
  value: number | string;
  accentClass: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-surface px-5 py-4">
      <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${accentClass}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="font-mono text-2xl font-semibold text-ink">{value}</p>
        <p className="text-xs text-muted">{label}</p>
      </div>
    </div>
  );
}

export default function StatsRow({ stats }: Props) {
  const total = stats?.total ?? 0;
  const allowed = stats?.allowedTotal ?? 0;
  const blocked = stats?.blockedTotal ?? 0;
  const tagCount = stats?.byTag.length ?? 0;
  const attackTypeCount = stats?.byAttackType.length ?? 0;
  const statusCount = stats?.byStatus.length ?? 0;

  return (
    <div className="grid grid-cols-2 gap-4 px-6 py-5 md:grid-cols-6">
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
        label="ถูกสกัด (Blocked)"
        value={blocked}
        accentClass="bg-block/15 text-block"
      />
      <StatCard
        icon={Tags}
        label="ประเภท Tag ที่พบ"
        value={tagCount}
        accentClass="bg-tag-auth/15 text-tag-auth"
      />
      <StatCard
        icon={ShieldAlert}
        label="ประเภท Attack ที่พบ"
        value={attackTypeCount}
        accentClass="bg-tag-sql/15 text-tag-sql"
      />
      <StatCard
        icon={ListChecks}
        label="สถานะ Log"
        value={statusCount}
        accentClass="bg-tag-general/15 text-tag-general"
      />
    </div>
  );
}
