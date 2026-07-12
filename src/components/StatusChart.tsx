import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { LogStats } from '../types/log';

interface Props {
  stats: LogStats | null;
}

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;

  const item = payload[0];

  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-xs shadow-lg">
      <p className="text-ink">{item.payload.name}</p>
      <p className="text-muted">{item.value} requests</p>
    </div>
  );
}

export default function StatusChart({ stats }: Props) {
  const data =
    stats?.byStatus?.map((item) => ({
      name: item.isBlocked ? 'Blocked' : 'Allowed',
      value: item.count,
    })) ?? [];

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="mb-4 font-display text-sm font-semibold text-ink">
        Request Status
      </h3>

      {data.length === 0 ? (
        <p className="py-10 text-center font-mono text-xs text-muted">
          ยังไม่มีข้อมูล
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {data.map((item) => (
                <Cell
                  key={item.name}
                  fill={
                    item.name === 'Blocked'
                      ? '#ef4444'
                      : '#22c55e'
                  }
                />
              ))}
            </Pie>

            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}