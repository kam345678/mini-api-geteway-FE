import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { LogStats } from '../types/log';
import { getTagMeta } from '../lib/tagMeta';
import { AttackTypeChartBody } from './AttackTypeChart';
import StatusDonut from './StatusDonut';

interface Props {
  stats: LogStats | null;
}

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="border border-border bg-surface-2 px-3 py-2 font-mono text-xs shadow-lg">
      <p className="text-ink">{item.payload.tag}</p>
      <p className="text-muted">{item.value} requests</p>
    </div>
  );
}

function TagChartBody({ stats, height = 130 }: { stats: LogStats | null; height?: number }) {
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
          width={65}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Bar dataKey="count" radius={0} barSize={10}>
          {data.map((entry) => (
            <Cell key={entry.tag} fill={getTagMeta(entry.tag).color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

type TabKey = 'tag' | 'attackType' | 'status';

export default function TagBarChart({ stats }: Props) {
  const [tab, setTab] = useState<TabKey>('tag');

  return (
    <div className="flex h-full flex-col border border-border bg-surface p-2.5">
      <div className="mb-1.5 flex shrink-0 items-center justify-between">
        <h3 className="font-display text-xs font-semibold text-ink">Traffic Breakdown</h3>
        <div className="flex border border-border bg-surface-2 p-0.5 text-[9px]">
          <button
            onClick={() => setTab('tag')}
            className={`px-1.5 py-0.5 font-mono transition-colors ${
              tab === 'tag' ? 'bg-tag-general/20 text-tag-general' : 'text-muted hover:text-ink'
            }`}
          >
            Tag
          </button>
          <button
            onClick={() => setTab('attackType')}
            className={`px-1.5 py-0.5 font-mono transition-colors ${
              tab === 'attackType' ? 'bg-block/20 text-block' : 'text-muted hover:text-ink'
            }`}
          >
            Attack
          </button>
          <button
            onClick={() => setTab('status')}
            className={`px-1.5 py-0.5 font-mono transition-colors ${
              tab === 'status' ? 'bg-allow/20 text-allow' : 'text-muted hover:text-ink'
            }`}
          >
            Status
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1">
        {tab === 'tag' && <TagChartBody stats={stats} height={130} />}
        {tab === 'attackType' && <AttackTypeChartBody stats={stats} height={130} />}
        {tab === 'status' && <StatusDonut stats={stats} />}
      </div>
    </div>
  );
}
