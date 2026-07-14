import { LogStats } from '../types/log';

interface Props {
  stats: LogStats | null;
  variant?: 'mini' | 'full';
}

/**
 * StatusChart
 * -----------------------------------------------------------------------
 * เดิมเป็น Pie chart แยกพาเนล ตอนนี้ปรับเป็น "แถบสัดส่วน" (ratio bar) แบบเบา ๆ
 * ไม่ใช้ recharts เพื่อให้ฝังในการ์ด KPI ได้พอดีโดยไม่หนักเกินไป
 * variant="mini"  -> แถบบางเส้นเดียว ใช้ฝังใต้ตัวเลขใน StatsRow
 * variant="full"  -> เวอร์ชันมีคำอธิบาย legend ใช้แปะเดี่ยว ๆ ได้ถ้าต้องการ
 */
export default function StatusChart({ stats, variant = 'full' }: Props) {
  const allowed = stats?.allowedTotal ?? 0;
  const blocked = stats?.blockedTotal ?? 0;
  const total = allowed + blocked;
  const allowedPct = total > 0 ? (allowed / total) * 100 : 0;
  const blockedPct = total > 0 ? 100 - allowedPct : 0;

  if (variant === 'mini') {
    return (
      <div className="mt-1.5 flex h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
        <div className="h-full bg-allow" style={{ width: `${allowedPct}%` }} />
        <div className="h-full bg-block" style={{ width: `${blockedPct}%` }} />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <h3 className="mb-3 font-display text-sm font-semibold text-ink">Request Status</h3>
      {total === 0 ? (
        <p className="py-6 text-center font-mono text-xs text-muted">ยังไม่มีข้อมูล</p>
      ) : (
        <>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full bg-allow" style={{ width: `${allowedPct}%` }} />
            <div className="h-full bg-block" style={{ width: `${blockedPct}%` }} />
          </div>
          <div className="mt-3 flex justify-between font-mono text-xs">
            <span className="flex items-center gap-1.5 text-muted">
              <span className="h-2 w-2 rounded-full bg-allow" /> Allowed ({allowed})
            </span>
            <span className="flex items-center gap-1.5 text-muted">
              <span className="h-2 w-2 rounded-full bg-block" /> Blocked ({blocked})
            </span>
          </div>
        </>
      )}
    </div>
  );
}
