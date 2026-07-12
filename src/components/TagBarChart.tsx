import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { LogStats } from '../types/log';
import { getTagMeta } from '../lib/tagMeta';
import AttackTypeChart from './AttackTypeChart';

interface Props {
  stats: LogStats | null;
}

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-xs shadow-lg">
      <p className="text-ink">{item.payload.tag}</p>
      <p className="text-muted">{item.value} requests</p>
    </div>
  );
}

export default function TagBarChart({ stats }: Props) {
  const data = (stats?.byTag ?? []).map((t) => ({ tag: t.tag, count: t.count }));

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="mb-4 font-display text-sm font-semibold text-ink">Traffic แยกตามประเภท (Tag)</h3>
      {data.length === 0 ? (
        <p className="py-10 text-center font-mono text-xs text-muted">ยังไม่มีข้อมูล</p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
            <XAxis type="number" tick={{ fill: '#8A93AC', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              type="category"
              dataKey="tag"
              tick={{ fill: '#E8ECF5', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
              axisLine={false}
              tickLine={false}
              width={70}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={16}>
              {data.map((entry) => (
                <Cell key={entry.tag} fill={getTagMeta(entry.tag).color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
