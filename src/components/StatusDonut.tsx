import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { LogStats } from '../types/log';

interface Props {
  stats: LogStats | null;
}

const COLORS = { allowed: '#34D399', blocked: '#F0654F' };

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-xs shadow-lg">
      <p className="text-ink">{item.name}</p>
      <p className="text-muted">{item.value} requests</p>
    </div>
  );
}

export default function StatusDonut({ stats }: Props) {
  const allowed = stats?.allowedTotal ?? 0;
  const blocked = stats?.blockedTotal ?? 0;
  const total = allowed + blocked;

  const data = [
    { name: 'Allowed', value: allowed, color: COLORS.allowed },
    { name: 'Blocked', value: blocked, color: COLORS.blocked },
  ];

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-surface p-3">
      <h3 className="mb-1 font-display text-xs font-semibold text-ink">Allowed / Blocked</h3>
      {total === 0 ? (
        <p className="flex flex-1 items-center justify-center font-mono text-[11px] text-muted">
          ยังไม่มีข้อมูล
        </p>
      ) : (
        <div className="relative flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="60%"
                outerRadius="90%"
                paddingAngle={3}
                stroke="none"
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-base font-semibold text-ink">
              {total > 0 ? Math.round((blocked / total) * 100) : 0}%
            </span>
            <span className="text-[9px] text-muted">blocked</span>
          </div>
        </div>
      )}
      <div className="mt-1 flex justify-center gap-3 font-mono text-[10px] text-muted">
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-allow" /> {allowed}
        </span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-block" /> {blocked}
        </span>
      </div>
    </div>
  );
}
