import { useState } from "react";

interface FilterValues {
  severity?: string;
  attackType?: string;
  isBlocked?: boolean;
}

interface Props {
  onFilterChange: (filters: FilterValues) => void;
}

export default function FilterBar({ onFilterChange }: Props) {
  const [severity, setSeverity] = useState("");
  const [attackType, setAttackType] = useState("");
  const [blocked, setBlocked] = useState("");

  const applyFilters = () => {
    onFilterChange({
      severity: severity || undefined,
      attackType: attackType || undefined,
      isBlocked:
        blocked === ""
          ? undefined
          : blocked === "true",
    });
  };

  const resetFilters = () => {
    setSeverity("");
    setAttackType("");
    setBlocked("");

    onFilterChange({});
  };

  return (
    <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border bg-white p-4 shadow-sm">
      <select
        value={severity}
        onChange={(e) => setSeverity(e.target.value)}
        className="rounded-md border px-3 py-2"
      >
        <option value="">All Severity</option>
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HIGH">HIGH</option>
        <option value="CRITICAL">CRITICAL</option>
      </select>

      <input
        type="text"
        placeholder="Attack Type"
        value={attackType}
        onChange={(e) => setAttackType(e.target.value)}
        className="rounded-md border px-3 py-2"
      />

      <select
        value={blocked}
        onChange={(e) => setBlocked(e.target.value)}
        className="rounded-md border px-3 py-2"
      >
        <option value="">All Requests</option>
        <option value="true">Blocked</option>
        <option value="false">Allowed</option>
      </select>

      <button
        onClick={applyFilters}
        className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Apply
      </button>

      <button
        onClick={resetFilters}
        className="rounded-md border px-4 py-2 hover:bg-gray-100"
      >
        Reset
      </button>
    </div>
  );
}