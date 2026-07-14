import { useState } from 'react';
import { Filter, RotateCcw } from 'lucide-react';

interface FilterValues {
  severity?: string;
  attackType?: string;
  isBlocked?: boolean;
}

interface Props {
  onFilterChange: (filters: FilterValues) => void;
}

const selectClass =
  'rounded-md border border-border bg-surface-2 px-2 py-1.5 font-mono text-[11px] text-ink focus:border-tag-auth focus:outline-none';

export default function FilterBar({ onFilterChange }: Props) {
  const [severity, setSeverity] = useState('');
  const [attackType, setAttackType] = useState('');
  const [blocked, setBlocked] = useState('');

  const applyFilters = () => {
    onFilterChange({
      severity: severity || undefined,
      attackType: attackType || undefined,
      isBlocked: blocked === '' ? undefined : blocked === 'true',
    });
  };

  const resetFilters = () => {
    setSeverity('');
    setAttackType('');
    setBlocked('');
    onFilterChange({});
  };

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-border bg-surface px-3 py-2">
      <Filter size={13} className="shrink-0 text-muted" />

      <select value={severity} onChange={(e) => setSeverity(e.target.value)} className={selectClass}>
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
        className={`${selectClass} w-28`}
      />

      <select value={blocked} onChange={(e) => setBlocked(e.target.value)} className={selectClass}>
        <option value="">All Requests</option>
        <option value="true">Blocked</option>
        <option value="false">Allowed</option>
      </select>

      <button
        onClick={applyFilters}
        className="rounded-md bg-tag-auth/20 px-2.5 py-1.5 font-mono text-[11px] text-tag-auth transition-colors hover:bg-tag-auth/30"
      >
        Apply
      </button>

      <button
        onClick={resetFilters}
        title="Reset filters"
        className="flex items-center gap-1 rounded-md border border-border px-2 py-1.5 font-mono text-[11px] text-muted transition-colors hover:text-ink"
      >
        <RotateCcw size={11} />
      </button>
    </div>
  );
}
