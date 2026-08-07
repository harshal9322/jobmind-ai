import {
  Building2,
  MapPin,
  Clock3,
  ExternalLink,
  Sparkles,
  Briefcase,
} from "lucide-react";

function JobCard({ job }) {
  const title = job.title?.replace(/\n/g, " ");

  const score = job.score ?? 0;

  const scoreColor =
    score >= 90
      ? "bg-emerald-500/15 text-emerald-400"
      : score >= 75
        ? "bg-blue-500/15 text-blue-400"
        : score >= 60
          ? "bg-amber-500/15 text-amber-400"
          : "bg-red-500/15 text-red-400";

  return (
    <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 transition-all duration-300 hover:border-violet-500/40 hover:bg-zinc-900 hover:shadow-lg hover:shadow-violet-500/10 sm:p-5">
      {/* Header */}
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Logo */}
        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl border border-zinc-700 bg-zinc-800 sm:h-14 sm:w-14">
          {job.logo ? (
            <img
              src={job.logo}
              alt={job.company}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Building2 size={22} className="text-zinc-500" />
            </div>
          )}
        </div>

        {/* Details */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-white group-hover:text-violet-300 sm:text-base">
                {title}
              </h3>

              <p className="mt-1 truncate text-sm text-zinc-400">
                {job.company}
              </p>
            </div>

            <div
              className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${scoreColor}`}
              title={`AI match score: ${score}%`}
            >
              <Sparkles size={13} />
              {score}
            </div>
          </div>

          {/* Meta */}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-zinc-500">
            {job.location && (
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                <span className="truncate">{job.location}</span>
              </span>
            )}

            {job.posted && (
              <span className="flex items-center gap-1">
                <Clock3 size={14} />
                {job.posted}
              </span>
            )}

            {job.experience && (
              <span className="flex items-center gap-1">
                <Briefcase size={14} />
                {job.experience} yrs
              </span>
            )}
          </div>

          {/* AI Recommendation */}
          {job.reason && (
            <div className="mt-3 rounded-xl border border-violet-500/15 bg-violet-500/[0.06] p-3">
              <p className="mb-1 flex items-center gap-1 text-xs font-semibold text-violet-300">
                <Sparkles size={13} />
                Why this matches you
              </p>

              <p className="text-xs leading-5 text-zinc-400">{job.reason}</p>
            </div>
          )}

          {/* Footer */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-zinc-700 px-3 py-1 text-[11px] font-medium text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              {job.source}
            </span>

            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 ring-1 ring-white/10 transition-all duration-300 hover:shadow-violet-500/40 hover:brightness-110 active:scale-95 sm:w-auto"
            >
              Apply Now
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobCard;
