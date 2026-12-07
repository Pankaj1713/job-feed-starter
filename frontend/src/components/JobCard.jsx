import { Building2, CalendarDays, GraduationCap, MapPin, ExternalLink } from "lucide-react";

const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function JobCard({ job }) {
  const date = new Date(`${job.posted_on}T00:00:00`);
  return (
    <li className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-300 hover:shadow-md">
      <h2 className="font-semibold leading-snug">{job.title}</h2>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
        <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />{job.company}
      </p>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-700"><MapPin className="h-3 w-3" aria-hidden="true" />{job.city}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700"><GraduationCap className="h-3 w-3" aria-hidden="true" />{job.experience}</span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 pt-1">
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          <time dateTime={job.posted_on}>{isNaN(date) ? job.posted_on : fmt.format(date)}</time>
        </span>
        <a href={job.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-medium text-indigo-600 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-indigo-600">
          Apply<span className="sr-only"> for {job.title} at {job.company}</span><ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </li>
  );
}
