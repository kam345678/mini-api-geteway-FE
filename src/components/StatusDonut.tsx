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
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="mb-4 font-display text-sm font-semibold text-ink">Allowed vs Blocked</h3>
      {total === 0 ? (
        <p className="py-10 text-center font-mono text-xs text-muted">ยังไม่มีข้อมูล</p>
      ) : (
        <div className="relative">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={80}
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
            <span className="font-mono text-xl font-semibold text-ink">
              {total > 0 ? Math.round((blocked / total) * 100) : 0}%
            </span>
            <span className="text-[10px] text-muted">blocked</span>
          </div>
        </div>
      )}
      <div className="mt-3 flex justify-center gap-5 font-mono text-xs">
        <span className="flex items-center gap-1.5 text-muted">
          <span className="h-2 w-2 rounded-full bg-allow" /> Allowed ({allowed})
        </span>
        <span className="flex items-center gap-1.5 text-muted">
          <span className="h-2 w-2 rounded-full bg-block" /> Blocked ({blocked})
        </span>
      </div>
    </div>
  );
}
