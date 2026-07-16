import { AlertTriangle, GripVertical, GripHorizontal, Loader2 } from 'lucide-react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import Header from './components/Header';
import Footer from './components/Footer';
import GateStrip from './components/GateStrip';
import StatsRow from './components/StatsRow';
import TagBarChart from './components/TagBarChart';
import LogTable from './components/LogTable';
import { useLiveLogs } from './hooks/useLiveLogs';
import { useIsDesktop } from './hooks/useIsDesktop';
import AttackTimeline from './components/AttackTimeline';
import FilterBar from './components/FilterBar';
import TopAttackCountries from './components/TopAttackCountries';
import AttackWorldMap from './components/AttackWorldMap';
import SimulatorFAB from './components/simulator/SimulatorFAB';

function HResizeHandle() {
  return (
    <PanelResizeHandle className="group relative w-1 shrink-0 bg-border transition-colors hover:bg-tag-auth/70 data-[resize-handle-state=drag]:bg-tag-auth">
      <div className="absolute left-1/2 top-1/2 flex h-8 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-border group-hover:bg-tag-auth/70">
        <GripVertical size={10} className="text-muted" />
      </div>
    </PanelResizeHandle>
  );
}

function VResizeHandle() {
  return (
    <PanelResizeHandle className="group relative h-1 w-full shrink-0 bg-border transition-colors hover:bg-tag-auth/70 data-[resize-handle-state=drag]:bg-tag-auth">
      <div className="absolute left-1/2 top-1/2 flex h-3 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-border group-hover:bg-tag-auth/70">
        <GripHorizontal size={10} className="text-muted" />
      </div>
    </PanelResizeHandle>
  );
}

function LogPanel({
  logs,
  onFilterChange,
}: {
  logs: ReturnType<typeof useLiveLogs>['logs'];
  onFilterChange: ReturnType<typeof useLiveLogs>['fetchFilteredLogs'];
}) {
  return (
    <div className="flex h-full flex-col border border-border bg-surface">
      <GateStrip events={logs} />
      <FilterBar onFilterChange={onFilterChange} />
      <LogTable logs={logs} />
    </div>
  );
}

function AuxiliaryGrid({
  stats,
  countriesCount,
  countryStats,
  logs,
}: {
  stats: ReturnType<typeof useLiveLogs>['stats'];
  countriesCount: number;
  countryStats: ReturnType<typeof useLiveLogs>['countryStats'];
  logs: ReturnType<typeof useLiveLogs>['logs'];
}) {
  return (
    <div className="grid h-full grid-cols-2 grid-rows-2">
      <StatsRow stats={stats} countriesCount={countriesCount} />
      <TagBarChart stats={stats} />
      <TopAttackCountries data={countryStats} />
      <AttackTimeline logs={logs} />
    </div>
  );
}

export default function App() {
  const {
    logs,
    stats,
    geoData,
    countryStats,
    connected,
    loading,
    error,
    fetchFilteredLogs,
  } = useLiveLogs();
  const isDesktop = useIsDesktop();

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
    <div className={`flex bg-bg ${isDesktop ? 'h-screen flex-col overflow-hidden' : 'min-h-screen flex-col'}`}>
      <Header connected={connected} />

      {isDesktop ? (
        <PanelGroup direction="horizontal" className="min-h-0 flex-1">
          <Panel defaultSize={58} minSize={35} className="flex h-full min-h-0 flex-col overflow-hidden">
            <AttackWorldMap data={geoData} />
          </Panel>

          <HResizeHandle />

          <Panel defaultSize={42} minSize={30} className="flex h-full min-h-0 flex-col overflow-hidden">
            <PanelGroup direction="vertical" className="h-full min-h-0 flex-1">
              <Panel defaultSize={62} minSize={30} className="min-h-0 overflow-hidden">
                <LogPanel logs={logs} onFilterChange={fetchFilteredLogs} />
              </Panel>

              <VResizeHandle />

              <Panel defaultSize={38} minSize={22} className="min-h-0 overflow-hidden">
                <AuxiliaryGrid
                  stats={stats}
                  countriesCount={countryStats.length}
                  countryStats={countryStats}
                  logs={logs}
                />
              </Panel>
            </PanelGroup>
          </Panel>
        </PanelGroup>
      ) : (
        <div className="flex flex-col gap-3 p-3">
          <div className="h-[360px]">
            <AttackWorldMap data={geoData} />
          </div>
          <div className="h-[440px]">
            <LogPanel logs={logs} onFilterChange={fetchFilteredLogs} />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="h-[220px]">
              <StatsRow stats={stats} countriesCount={countryStats.length} />
            </div>
            <div className="h-[220px]">
              <TagBarChart stats={stats} />
            </div>
            <div className="h-[220px]">
              <TopAttackCountries data={countryStats} />
            </div>
            <div className="h-[220px]">
              <AttackTimeline logs={logs} />
            </div>
          </div>
        </div>
      )}

      <Footer connected={connected} />
      <SimulatorFAB />
    </div>
  );
}
