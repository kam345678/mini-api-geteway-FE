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
import AttackTypeChart from './components/AttackTypeChart';
import StatusChart from './components/StatusChart';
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
    <div className="min-h-screen bg-bg">
      <Header connected={connected} />
      <GateStrip events={logs} />
      <StatsRow stats={stats} />

      <main className="grid grid-cols-1 gap-5 px-6 pb-8 lg:grid-cols-2 ">
        <div className="lg:col-span-1 flex gap-5">
          <TagBarChart stats={stats} />
          <AttackTypeChart stats={stats} />
          <StatusDonut stats={stats} />
        </div>
        <div className="lg:col-span-3">
          <AttackWorldMap data={geoData} />
        </div>
      <AttackTimeline data={timeline} realtimeLogs={logs} />
        <div className="lg:col-span-3">
        <TopAttackCountries data={countryStats} />
        <FilterBar onFilterChange={fetchFilteredLogs} />
          <LogTable logs={logs} />
        </div>
      </main>
    </div>
  );
}
