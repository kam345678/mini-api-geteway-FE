import { Globe2 } from 'lucide-react';
import { CountryStat } from '../types/log';
import { countryCodeToFlag } from '../lib/countryFlag';

interface Props {
  data: CountryStat[];
}

export default function TopAttackCountries({ data }: Props) {
  return (
    <div className="flex h-full flex-col border border-border bg-surface p-2.5">
      <h2 className="mb-1.5 flex shrink-0 items-center gap-1.5 font-display text-xs font-semibold text-ink">
        <Globe2 size={13} /> Top Attack Countries
      </h2>

      {data.length === 0 ? (
        <p className="flex flex-1 items-center justify-center font-mono text-[11px] text-muted">
          ยังไม่มีข้อมูล
        </p>
      ) : (
        <div className="min-h-0 flex-1 space-y-1 overflow-y-auto">
          {data.map((country, index) => (
            <div
              key={`${country.country}-${index}`}
              className="flex items-center justify-between border border-border/60 bg-surface-2/50 px-2 py-1"
            >
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="text-sm leading-none">{countryCodeToFlag(country.countryCode)}</span>
                <div className="min-w-0">
                  <div className="truncate font-mono text-[11px] text-ink">{country.country}</div>
                  <div className="font-mono text-[9px] text-muted">{country.countryCode}</div>
                </div>
              </div>
              <div className="shrink-0 rounded-full bg-block/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-block">
                {country.totalAttacks}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
