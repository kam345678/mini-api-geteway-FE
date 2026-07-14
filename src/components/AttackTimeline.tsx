import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { useMemo } from 'react';
import { AttackTimeline as AttackTimelineItem } from '../types/log';

interface Props {
  data: AttackTimelineItem[];
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-xs shadow-lg">
      <p className="text-muted">{String(label).slice(11, 16)}</p>
      <p className="text-block">{payload[0].value} blocked</p>
    </div>
  );
}

export default function AttackTimeline({ data }: Props) {
  const todayTimeline = useMemo(() => {
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Bangkok',
    }).format(new Date());

    return data.filter((item) => item._id.startsWith(today));
  }, [data]);

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-surface p-4">
      <div className="mb-2">
        <h3 className="font-display text-xs font-semibold text-ink">Attack Timeline (วันนี้)</h3>
        <p className="font-mono text-[10px] text-muted">Blocked attacks ตามเวลา (ไทย)</p>
      </div>

      <div className="flex-1">
        {todayTimeline.length === 0 ? (
          <p className="flex h-full items-center justify-center font-mono text-xs text-muted">
            ยังไม่มีข้อมูลวันนี้
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={todayTimeline} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#232C42" />
              <XAxis
                dataKey="_id"
                tick={{ fill: '#8A93AC', fontSize: 10 }}
                tickFormatter={(value) => String(value).slice(11, 16)}
                axisLine={false}
                tickLine={false}
              />
              <YAxis allowDecimals={false} tick={{ fill: '#8A93AC', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#F0654F"
                strokeWidth={2}
                dot={{ r: 2, fill: '#F0654F' }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
