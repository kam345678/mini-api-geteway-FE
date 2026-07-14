import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { LogStats } from '../types/log';

interface Props {
  stats: LogStats | null;
  bare?: boolean; // true = ไม่มี card wrapper/หัวข้อ ใช้ฝังในพาเนลอื่น (เช่น Tab ของ TagBarChart)
  height?: number;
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

export function AttackTypeChartBody({ stats, height = 160 }: Props) {
  const data =
    stats?.byAttackType?.map((item) => ({
      attackType: item.attackType,
      count: item.count,
    })) ?? [];

  if (data.length === 0) {
    return <p className="py-8 text-center font-mono text-xs text-muted">ยังไม่มีข้อมูล</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
        <XAxis type="number" tick={{ fill: '#8A93AC', fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis
          type="category"
          dataKey="attackType"
          tick={{ fill: '#E8ECF5', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={12}>
          {data.map((item) => (
            <Cell key={item.attackType} fill="#F0654F" />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default function AttackTypeChart({ stats, bare = false, height }: Props) {
  if (bare) {
    return <AttackTypeChartBody stats={stats} height={height} />;
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <h3 className="mb-3 font-display text-sm font-semibold text-ink">Attack แยกตามประเภท</h3>
      <AttackTypeChartBody stats={stats} height={height ?? 220} />
    </div>
  );
}
