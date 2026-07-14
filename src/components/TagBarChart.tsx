import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { LogStats } from '../types/log';
import { getTagMeta } from '../lib/tagMeta';
import { AttackTypeChartBody } from './AttackTypeChart';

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

function TagChartBody({ stats, height = 160 }: { stats: LogStats | null; height?: number }) {
  const data = (stats?.byTag ?? []).map((t) => ({ tag: t.tag, count: t.count }));

  if (data.length === 0) {
    return <p className="py-8 text-center font-mono text-xs text-muted">ยังไม่มีข้อมูล</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
        <XAxis type="number" tick={{ fill: '#8A93AC', fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis
          type="category"
          dataKey="tag"
          tick={{ fill: '#E8ECF5', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
          axisLine={false}
          tickLine={false}
          width={70}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={12}>
          {data.map((entry) => (
            <Cell key={entry.tag} fill={getTagMeta(entry.tag).color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

type TabKey = 'tag' | 'attackType';

export default function TagBarChart({ stats }: Props) {
  const [tab, setTab] = useState<TabKey>('tag');

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-surface p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-display text-xs font-semibold text-ink">Traffic Breakdown</h3>
        <div className="flex rounded-lg border border-border bg-surface-2 p-0.5 text-[10px]">
          <button
            onClick={() => setTab('tag')}
            className={`rounded-md px-2 py-1 font-mono transition-colors ${
              tab === 'tag' ? 'bg-tag-general/20 text-tag-general' : 'text-muted hover:text-ink'
            }`}
          >
            By Tag
          </button>
          <button
            onClick={() => setTab('attackType')}
            className={`rounded-md px-2 py-1 font-mono transition-colors ${
              tab === 'attackType' ? 'bg-block/20 text-block' : 'text-muted hover:text-ink'
            }`}
          >
            By Attack Type
          </button>
        </div>
      </div>

      <div className="flex-1">
        {tab === 'tag' ? (
          <TagChartBody stats={stats} height={150} />
        ) : (
          <AttackTypeChartBody stats={stats} height={150} />
        )}
      </div>
    </div>
  );
}
