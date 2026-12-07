import { useEffect, useMemo, useState } from "react";
import { Briefcase, SearchX, TriangleAlert } from "lucide-react";
import Filters from "./components/Filters.jsx";
import JobCard from "./components/JobCard.jsx";

export function filterJobs(jobs, city, query) {
  const q = query.trim().toLowerCase();
  return jobs.filter(
    (j) =>
      (!city || j.city === city) &&
      (!q || `${j.title} ${j.company}`.toLowerCase().includes(q)),
  );
}

function Message({ icon: Icon, title, children, action }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <Icon className="mb-3 h-8 w-8 text-slate-400" aria-hidden="true" />
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{children}</p>
      {action}
    </div>
  );
}

const btn = "mt-4 min-h-11 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("loading");
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setStatus("loading");
    fetch(`${import.meta.env.BASE_URL}feed.json`, { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then((data) => {
        setJobs(data);
        setStatus("ready");
      })
      .catch((e) => e.name !== "AbortError" && setStatus("error"));
    return () => ctrl.abort();
  }, [attempt]);

  const cities = useMemo(() => [...new Set(jobs.map((j) => j.city))].sort(), [jobs]);
  const visible = useMemo(() => filterJobs(jobs, city, query), [jobs, city, query]);
  const reset = () => { setCity(""); setQuery(""); };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-3 sm:py-4">
          <div className="flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-indigo-600" aria-hidden="true" />
            <h1 className="text-lg font-bold sm:text-xl">Fresher Jobs</h1>
          </div>
          <Filters cities={cities} city={city} query={query} onCity={setCity} onQuery={setQuery} disabled={status !== "ready"} />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-5">
        {status === "loading" && (
          <ul aria-busy="true" aria-label="Loading jobs" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <li key={i} className="h-36 animate-pulse rounded-xl border border-slate-200 bg-white" />
            ))}
          </ul>
        )}
        {status === "error" && (
          <Message icon={TriangleAlert} title="Couldn't load jobs" action={<button className={btn} onClick={() => setAttempt((a) => a + 1)}>Try again</button>}>
            Check your connection and try again.
          </Message>
        )}
        {status === "ready" && (
          <>
            <p className="mb-3 text-sm text-slate-600" aria-live="polite">
              {visible.length} {visible.length === 1 ? "job" : "jobs"}{city && ` in ${city}`}{query.trim() && ` matching “${query.trim()}”`}
            </p>
            {visible.length === 0 ? (
              <Message icon={SearchX} title="No jobs match your filters" action={<button className={btn} onClick={reset}>Clear filters</button>}>
                Try a different keyword or city.
              </Message>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((j) => <JobCard key={j.id} job={j} />)}
              </ul>
            )}
          </>
        )}
      </main>
    </div>
  );
}
