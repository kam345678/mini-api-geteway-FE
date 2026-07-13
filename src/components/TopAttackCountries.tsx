

import { CountryStat } from '../types/log';

interface Props {
  data: CountryStat[];
}

export default function TopAttackCountries({ data }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-800">
        🌍 Top Attack Countries
      </h2>

      {data.length === 0 ? (
        <p className="text-sm text-slate-500">No attack data.</p>
      ) : (
        <div className="space-y-3">
          {data.map((country, index) => (
            <div
              key={`${country.country}-${index}`}
              className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2"
            >
              <div>
                <div className="font-medium text-slate-800">
                  {country.country}
                </div>
                <div className="text-xs text-slate-500">
                  {country.countryCode}
                </div>
              </div>

              <div className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                {country.totalAttacks}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}