import { useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import JobCard from "./JobCard";

function JobPopup({ open, onClose, jobs = [] }) {
  const [sourceFilter, setSourceFilter] = useState("All");

  const FILTERS = useMemo(() => {
    const sources = [...new Set(jobs.map((job) => job.source).filter(Boolean))];
    return ["All", ...sources];
  }, [jobs]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const filteredJobs = useMemo(() => {
    if (sourceFilter === "All") return jobs;

    return jobs.filter((job) => job.source === sourceFilter);
  }, [jobs, sourceFilter]);

  const countFor = (source) => {
    if (source === "All") return jobs.length;

    return jobs.filter((job) => job.source === source).length;
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 40 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-5"
          >
            <motion.div
              initial={{ y: 60 }}
              animate={{ y: 0 }}
              exit={{ y: 60 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[90vh] w-full flex-col overflow-hidden rounded-t-3xl border border-zinc-800 bg-[#090909] shadow-2xl sm:h-[75vh] sm:max-w-5xl sm:rounded-3xl"
            >
              {/* Header */}
              <div className="border-b border-zinc-800 px-5 py-4 sm:px-8 sm:py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                      <BriefcaseBusiness size={22} className="text-violet-400" />
                      AI - Recommended Jobs
                    </h2>

                    <p className="mt-1 text-sm text-zinc-400">
                      {jobs.length} AI-ranked opportunities
                    </p>
                  </div>

                  <button
                    onClick={onClose}
                    className="rounded-xl p-2.5 transition hover:bg-zinc-800 active:scale-95"
                    aria-label="Close jobs"
                  >
                    <X className="text-zinc-300" />
                  </button>
                </div>

                {/* Filters */}
                <div className="mt-4 flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {FILTERS.map((source) => (
                    <button
                      key={source}
                      onClick={() => setSourceFilter(source)}
                      className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all ${
                        sourceFilter === source
                          ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-600/25"
                          : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
                      }`}
                    >
                      <span>{source}</span>

                      <span
                        className={`rounded-md px-2 py-0.5 text-xs ${
                          sourceFilter === source
                            ? "bg-white/20 text-white"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        {countFor(source)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                {filteredJobs.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                    <BriefcaseBusiness
                      size={40}
                      className="text-zinc-700"
                    />
                    <p className="text-zinc-400">
                      No {sourceFilter} jobs found.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredJobs.map((job) => (
                      <JobCard key={job.url} job={job} />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default JobPopup;
