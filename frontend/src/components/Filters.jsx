import { Search, MapPin, X } from "lucide-react";

const field = "min-h-11 w-full rounded-lg border border-slate-300 bg-white text-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-500/30 disabled:bg-slate-100";

export default function Filters({ cities, city, query, onCity, onQuery, disabled }) {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-3 grid gap-2 sm:grid-cols-[1fr_14rem]">
      <div className="relative">
        <label htmlFor="q" className="sr-only">Search jobs by title or company</label>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input id="q" type="search" value={query} disabled={disabled} onChange={(e) => onQuery(e.target.value)} placeholder="Search title or company" autoComplete="off" className={`${field} pl-9 pr-10`} />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => onQuery("")} className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="relative">
        <label htmlFor="city" className="sr-only">Filter by city</label>
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <select id="city" value={city} disabled={disabled} onChange={(e) => onCity(e.target.value)} className={`${field} pl-9 pr-3`}>
          <option value="">All cities</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </form>
  );
}
