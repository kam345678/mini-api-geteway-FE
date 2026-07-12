import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { LogStats } from '../types/log';

interface Props {
  stats: LogStats | null;
}

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;

  const item = payload[0];

  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-xs shadow-lg">
      <p className="text-ink">{item.payload.attackType}</p>
      <p className="text-muted">{item.value} attacks</p>
    </div>
  );
}

export default function AttackTypeChart({ stats }: Props) {
  const data =
    stats?.byAttackType?.map((item) => ({
      attackType: item.attackType,
      count: item.count,
    })) ?? [];

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="mb-4 font-display text-sm font-semibold text-ink">
        Attack แยกตามประเภท
      </h3>

      {data.length === 0 ? (
        <p className="py-10 text-center font-mono text-xs text-muted">
          ยังไม่มีข้อมูล
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 10, right: 20 }}
          >
            <XAxis
              type="number"
              tick={{ fill: '#8A93AC', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              type="category"
              dataKey="attackType"
              tick={{
                fill: '#E8ECF5',
                fontSize: 11,
                fontFamily: 'IBM Plex Mono',
              }}
              axisLine={false}
              tickLine={false}
              width={90}
            />

            <Tooltip
              content={<ChartTooltip />}
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
            />

            <Bar
              dataKey="count"
              radius={[0, 6, 6, 0]}
              barSize={16}
            >
              {data.map((item) => (
                <Cell
                  key={item.attackType}
                  fill="#ef4444"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}