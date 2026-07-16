import { useEffect, useState } from "react";
import { getSocket } from "../lib/socket";
import {
  fetchAttackTimeline,
  fetchRecentLogs,
  fetchStats,
  fetchFilteredLogs,
  fetchGeoData,
  fetchCountryStats,
} from "../lib/api";
import {
  AttackTimeline,
  LogEntry,
  LogStats,
  GeoAttack,
  CountryStat,
} from "../types/log";

const MAX_LOGS_IN_MEMORY = 100; // จำกัดจำนวนแถวใน state กันหน้าเว็บหน่วง

function applyNewLogToStats(prev: LogStats, log: LogEntry): LogStats {
  const byTag = [...prev.byTag];
  const idx = byTag.findIndex((t) => t.tag === log.tag);
  if (idx >= 0) {
    byTag[idx] = { ...byTag[idx], count: byTag[idx].count + 1 };
  } else {
    byTag.push({ tag: log.tag, count: 1 });
  }
  byTag.sort((a, b) => b.count - a.count);

  return {
    total: prev.total + 1,
    blockedTotal: prev.blockedTotal + (log.isBlocked ? 1 : 0),
    allowedTotal: prev.allowedTotal + (log.isBlocked ? 0 : 1),
    byTag,
    byAttackType: prev.byAttackType,
    byStatus: [
      { isBlocked: false, count: prev.allowedTotal + (log.isBlocked ? 0 : 1) },
      { isBlocked: true, count: prev.blockedTotal + (log.isBlocked ? 1 : 0) },
    ],
  };
}

export function useLiveLogs() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [stats, setStats] = useState<LogStats | null>(null);
  const [timeline, setTimeline] = useState<AttackTimeline[]>([]);

  const [geoData, setGeoData] = useState<GeoAttack[]>([]);
  const [countryStats, setCountryStats] = useState<CountryStat[]>([]);

  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastEvent, setLastEvent] = useState<LogEntry | null>(null);

  const fetchFilteredLogsHandler = async (filters: any) => {
    try {
      setLoading(true);

      const filteredLogs = await fetchFilteredLogs(filters);

      setLogs(filteredLogs);
    } catch (err: any) {
      setError(err?.message || "ไม่สามารถกรอง Logs ได้");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const [
          recentLogs,
          initialStats,
          initialTimeline,
          initialGeoData,
          initialCountryStats,
        ] = await Promise.all([
          fetchRecentLogs(MAX_LOGS_IN_MEMORY),
          fetchStats(),
          fetchAttackTimeline(),
          fetchGeoData(),
          fetchCountryStats(),
        ]);
        setLogs(recentLogs);
        setStats(initialStats);
        setTimeline(initialTimeline);
        setGeoData(initialGeoData);
        setCountryStats(initialCountryStats);
      } catch (err: any) {
        setError(
          err?.message ||
            "ไม่สามารถโหลดข้อมูลเริ่มต้นได้ ตรวจสอบว่า Backend รันอยู่หรือไม่",
        );
      } finally {
        setLoading(false);
      }
    })();

    const socket = getSocket();
    console.log("socket.connected before listeners =", socket.connected);

    const handleConnect = () => {
      console.log("🟢 HOOK CONNECT");
      setConnected(true);
    };

    const handleDisconnect = (reason: string) => {
      console.log("🔴 HOOK DISCONNECT:", reason);
      setConnected(false);
    };

    const handleNewLog = (log: LogEntry) => {
      setLastEvent(log);
      setLogs((prev) => [log, ...prev].slice(0, MAX_LOGS_IN_MEMORY));
      setStats((prev) => (prev ? applyNewLogToStats(prev, log) : prev));
    };

    const handleTimelineUpdated = async () => {
      try {
        const [latestTimeline, latestGeoData, latestCountryStats] =
          await Promise.all([
            fetchAttackTimeline(),
            fetchGeoData(),
            fetchCountryStats(),
          ]);
        setTimeline(latestTimeline);
        setGeoData(latestGeoData);
        setCountryStats(latestCountryStats);
      } catch (err) {
        console.error("Failed to refresh timeline", err);
      }
    };

    const handleStatsUpdated = async () => {
      const latestStats = await fetchStats();

      setStats(latestStats);
    };

    const handleGeoUpdated = async () => {
      const latestGeoData = await fetchGeoData();

      setGeoData(latestGeoData);
    };

    const ferchRecentLogs = async () => {
      try {
        const recentLogs = await fetchRecentLogs(MAX_LOGS_IN_MEMORY);
        setLogs(recentLogs);
      } catch (err) {
        console.error("Failed to refresh recent logs", err);
      }
    }


    socket.on("fetch-recent-logs", ferchRecentLogs);
    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("new-log", handleNewLog);
    socket.on("timeline-updated", handleTimelineUpdated);
    socket.on("stats-updated", handleStatsUpdated);
    socket.on("geo-data-updated", handleGeoUpdated);
    
    console.log("socket.connected after listeners =", socket.connected);

    if (socket.connected) {
      handleConnect();
    }

    return () => {
      setConnected(false);
      socket.off("fetch-recent-logs", ferchRecentLogs);
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("new-log", handleNewLog);
      socket.off("timeline-updated", handleTimelineUpdated);
      socket.off("stats-updated", handleStatsUpdated);
      socket.off("geo-data-updated", handleGeoUpdated);
    };
  }, []);

  useEffect(() => {
    console.log("🟡 CONNECTED STATE =", connected);
  }, [connected]);

  return {
    logs,
    stats,
    timeline,
    geoData,
    countryStats,
    connected,
    loading,
    error,
    lastEvent,
    fetchFilteredLogs: fetchFilteredLogsHandler,
  };
}
