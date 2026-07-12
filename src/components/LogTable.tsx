import { useState } from 'react';
import { CheckCircle2, XCircle, ChevronDown, ChevronRight } from 'lucide-react';
import { LogEntry } from '../types/log';
import { getTagMeta } from '../lib/tagMeta';

interface Props {
  logs: LogEntry[];
}

function formatTime(ts: string) {
  try {
    return new Date(ts).toLocaleTimeString('th-TH', { hour12: false });
  } catch {
    return ts;
  }
}

function MethodBadge({ method }: { method: string }) {
  const colorMap: Record<string, string> = {
    GET: 'text-tag-user bg-tag-user/10',
    POST: 'text-allow bg-allow/10',
    PUT: 'text-tag-payment bg-tag-payment/10',
    PATCH: 'text-tag-order bg-tag-order/10',
    DELETE: 'text-block bg-block/10',
  };
  return (
    <span
      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
        colorMap[method] || 'text-muted bg-surface-2'
      }`}
    >
      {method}
    </span>
  );
}

function LogRow({ log }: { log: LogEntry }) {
  const [expanded, setExpanded] = useState(false);
  const meta = getTagMeta(log.tag);
  const Icon = meta.icon;
  const bodyPreview = JSON.stringify(log.maskedBody ?? {});

  return (
    <>
      <tr
        className="cursor-pointer border-b border-border/60 transition-colors hover:bg-surface-2/60"
        onClick={() => setExpanded((v) => !v)}
      >
        <td className="w-6 py-3 pl-4">
          {expanded ? (
            <ChevronDown size={14} className="text-muted" />
          ) : (
            <ChevronRight size={14} className="text-muted" />
          )}
        </td>
        <td className="whitespace-nowrap py-3 font-mono text-xs text-muted">
          {formatTime(log.timestamp)}
        </td>
        <td className="py-3">
          {log.isBlocked ? (
            <span className="flex items-center gap-1.5 font-mono text-xs font-medium text-block">
              <XCircle size={14} /> Blocked
            </span>
          ) : (
            <span className="flex items-center gap-1.5 font-mono text-xs font-medium text-allow">
              <CheckCircle2 size={14} /> Allowed
            </span>
          )}
        </td>
        <td className="py-3">
          <span
            className="flex w-fit items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[10px] uppercase"
            style={{ backgroundColor: `${meta.color}1A`, color: meta.color }}
          >
            <Icon size={11} /> {meta.label}
          </span>
        </td>
        <td className="py-3 font-mono text-xs text-muted">{log.severity || '-'}</td>
        <td className="py-3">
          <MethodBadge method={log.method} />
        </td>
        <td className="max-w-[220px] truncate py-3 font-mono text-xs text-ink" title={log.path}>
          {log.path}
        </td>
        <td className="py-3 font-mono text-xs text-muted">{log.ip || '-'}</td>
      </tr>
      {expanded && (
        <tr className="border-b border-border/60 bg-bg/40">
          <td colSpan={7} className="px-4 py-3">
            {log.isBlocked && log.attackType.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-1.5">
                {log.attackType.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-block/40 bg-block/10 px-2 py-0.5 font-mono text-[10px] text-block"
                  >
                    ⚠ {p}
                  </span>
                ))}
              </div>
            )}
            <p className="mb-1 font-mono text-[10px] uppercase text-muted">Masked Body</p>
            <pre className="overflow-x-auto rounded-lg border border-border bg-surface-2 p-3 font-mono text-[11px] text-ink/90">
              {bodyPreview}
            </pre>
            {log.reasons.length > 0 && (
              <div className="mt-2">
                <p className="mb-1 font-mono text-[10px] uppercase text-muted">Reasons</p>
                <ul className="list-inside list-disc space-y-1 font-mono text-[11px] text-ink/90">
                  {log.reasons.map((reason, index) => (
                    <li key={index}>
                      <span className="font-semibold">{reason.pattern}</span>: {reason.description} (Matched: "{reason.matchedSnippet}")
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </td>
        </tr>
      )}
    </>
  );
}

export default function LogTable({ logs }: Props) {
  return (
    <div className="rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h3 className="font-display text-sm font-semibold text-ink">Live Request Ledger</h3>
        <span className="font-mono text-[11px] text-muted">{logs.length} รายการล่าสุด</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-surface">
            <tr className="border-b border-border text-[11px] uppercase tracking-wide text-muted">
              <th className="w-6 py-2.5 pl-4"></th>
              <th className="py-2.5 font-medium">เวลา</th>
              <th className="py-2.5 font-medium">สถานะ</th>
              <th className="py-2.5 font-medium">Tag</th>
              <th className="py-2.5 font-medium">ระดับความเสี่ยง</th>
              <th className="py-2.5 font-medium">Method</th>
              <th className="py-2.5 font-medium">Path</th>
              <th className="py-2.5 font-medium">IP</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-10 text-center font-mono text-xs text-muted">
                  ยังไม่มี request เข้ามา — ลองยิงทดสอบผ่าน Postman
                </td>
              </tr>
            ) : (
              logs.map((log) => <LogRow key={log._id} log={log} />)
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
