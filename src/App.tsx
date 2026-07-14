import { AlertTriangle, Loader2 } from 'lucide-react';
import Header from './components/Header';
import GateStrip from './components/GateStrip';
import StatsRow from './components/StatsRow';
import TagBarChart from './components/TagBarChart';
import StatusDonut from './components/StatusDonut';
import LogTable from './components/LogTable';
import { useLiveLogs } from './hooks/useLiveLogs';
import AttackTimeline from './components/AttackTimeline';
import FilterBar from './components/FilterBar';
import TopAttackCountries from './components/TopAttackCountries';
import AttackWorldMap from './components/AttackWorldMap';

export default function App() {
  const {
    logs,
    stats,
    timeline,
    geoData,
    countryStats,
    connected,
    loading,
    error,
    fetchFilteredLogs,
  } = useLiveLogs();

  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-bg text-muted">
        <Loader2 className="animate-spin" size={28} />
        <p className="font-mono text-sm">กำลังเชื่อมต่อ Backend...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-bg px-6 text-center">
        <AlertTriangle size={32} className="text-block" />
        <p className="font-display text-lg font-semibold text-ink">เชื่อมต่อ Backend ไม่สำเร็จ</p>
        <p className="max-w-md font-mono text-xs text-muted">{error}</p>
        <p className="font-mono text-xs text-muted">
          ตรวจสอบว่า Backend รันอยู่ที่ URL ตาม VITE_API_URL ใน .env
        </p>
      </div>
    );
  }

  return (
    // Desktop (lg+): ล็อกความสูงเท่าจอ ไม่เลื่อนทั้งหน้า (h-screen + overflow-hidden)
    // Mobile/Tablet: ปล่อยให้เลื่อนได้ตามปกติ เพราะเนื้อหาเยอะเกินจะยัดในจอเล็กโดยไม่เสียการอ่าน
    <div className="flex min-h-screen flex-col bg-bg lg:h-screen lg:overflow-hidden">
      <Header connected={connected} />
      <StatsRow stats={stats} countriesCount={countryStats.length} />

      {/* Analytics strip: Timeline + Traffic Breakdown (tab) + Allowed/Blocked donut */}
      <div className="grid shrink-0 grid-cols-1 gap-3 px-5 pb-3 sm:grid-cols-2 lg:h-[190px] lg:grid-cols-4 ">
        <div className="h-[200px] sm:col-span-2 lg:col-span-2 lg:h-full">
          <AttackTimeline data={timeline} />
        </div>
        <div className="h-[200px] lg:h-full">
          <TagBarChart stats={stats} />
        </div>
        <div className="h-[200px] lg:h-full">
          <StatusDonut stats={stats} />
        </div>
      </div>

      {/* หลัก: Log Table (ซ้าย) คู่กับ World Attack Map (ขวา) */}
      <main className="flex min-h-0 flex-1 flex-col gap-3 px-5 pb-5 lg:flex-row mt-10">
        <div className="flex min-h-[420px] flex-1 flex-col overflow-hidden rounded-xl border border-border bg-surface lg:min-h-0 lg:basis-[48%]">
          <GateStrip events={logs} />
          <FilterBar onFilterChange={fetchFilteredLogs} />
          <LogTable logs={logs} />
        </div>

        <div className="flex min-h-[420px] flex-col gap-3 lg:min-h-0 lg:basis-[52%]">
          <div className="min-h-0 flex-[3]">
            <AttackWorldMap data={geoData} />
          </div>
          <div className="min-h-[160px] flex-1">
            <TopAttackCountries data={countryStats} />
          </div>
        </div>
      </main>
    </div>
  );
}
