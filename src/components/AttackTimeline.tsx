import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { useMemo } from "react";
import { AttackTimeline as AttackTimelineItem, LogEntry } from "../types/log";

interface Props {
  data: AttackTimelineItem[];
  realtimeLogs: LogEntry[];
}

export default function AttackTimeline({ data, realtimeLogs }: Props) {
  const todayTimeline = useMemo(() => {
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Bangkok',
    }).format(new Date());

    return data.filter((item) =>
      item._id.startsWith(today)
    );
  }, [data]);

  const realtimeAttacks = useMemo(() => {
    return realtimeLogs
      .filter((log) => log.isBlocked)
      .slice(0, 20);
  }, [realtimeLogs]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="bg-white rounded-xl shadow-sm border p-4 lg:col-span-2">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Attack Timeline
          </h2>
          <p className="text-sm text-gray-500">
            Today's blocked attacks timeline (Thailand time)
          </p>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={todayTimeline}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="_id"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => String(value).slice(11, 16)}
              />

              <YAxis allowDecimals={false} />

              <Tooltip
                formatter={(value: number) => [value, "Blocked attacks"]}
                labelFormatter={(label) => `Date/Time: ${String(label)}`}
              />

              <Line
                type="monotone"
                dataKey="count"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-4">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Today's Attack Events
          </h2>
          <p className="text-sm text-gray-500">
            Realtime attack detection
          </p>
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto">
          {realtimeAttacks.length === 0 ? (
            <p className="text-sm text-gray-500">
              No realtime attacks detected
            </p>
          ) : (
            realtimeAttacks.map((log) => (
              <div
                key={log._id}
                className="rounded-lg border px-3 py-2"
              >
                <div className="flex justify-between">
                  <span className="font-mono text-sm text-gray-700">
                    {new Date(log.timestamp).toLocaleTimeString('th-TH', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                      timeZone: 'Asia/Bangkok',
                    })}
                  </span>
                  <span className="font-semibold text-red-500">
                    {log.attackType || 'Unknown'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}