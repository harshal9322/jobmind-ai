import { useMemo } from "react";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Loader2,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "./SearchBar";

const POPULAR_SEARCHES = [
  "React Developer Pune",
  "Node.js Bangalore",
  "MERN Stack Mumbai",
  "AI Engineer Remote",
];

function SearchPanel({
  active,
  onSearch,
  loading,
  error,
  hasSearched,
  results,
  onViewResults,
}) {
  const sourceCounts = useMemo(() => {
    if (!results?.length) return null;

    return results.reduce(
      (acc, job) => {
        const source = (job.source || "Unknown").toLowerCase();
        if (source.includes("linked")) {
          acc.linkedin += 1;
        } else if (source.includes("naukri")) {
          acc.naukri += 1;
        } else {
          acc.other += 1;
        }
        return acc;
      },
      { linkedin: 0, naukri: 0, other: 0 },
    );
  }, [results]);

  return (
    <AnimatePresence mode="wait">
      {active ? (
        <motion.div
          key="expanded"
          initial={{ opacity: 0, y: 25, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.97 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex h-full w-full flex-col overflow-y-auto px-5 py-6 sm:px-8 lg:px-14 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="m-auto w-full max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <Search size={14} />
              Manual Search
            </span>

            <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Search Jobs
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base lg:text-lg">
              Search across LinkedIn and Naukri with AI-powered ranking. Enter
              any role and discover the best opportunities in seconds.
            </p>

            <div className="mt-8">
              <SearchBar onSearch={onSearch} loading={loading} />

              <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500 sm:text-sm">
                <MapPin size={14} className="shrink-0 text-blue-400/70" />
                Tip: Add a location for better results — e.g.{" "}
                <span className="font-medium text-zinc-300">
                  "React Developer Pune"
                </span>
              </p>
            </div>

            {/* Loading */}
            {loading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex items-center gap-3 rounded-2xl border border-violet-500/20 bg-violet-500/[0.06] px-5 py-4 text-sm text-violet-300"
              >
                <Loader2 size={18} className="animate-spin" />
                Searching &amp; AI-ranking jobs from LinkedIn and Naukri…
              </motion.div>
            )}

            {/* Error */}
            {!loading && error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/[0.06] px-5 py-4 text-sm text-red-300"
              >
                <AlertCircle size={18} className="shrink-0" />
                {error}
              </motion.div>
            )}

            {/* Results summary */}
            {!loading && !error && hasSearched && results && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex flex-col gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15">
                    <Briefcase size={20} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Found {results.length} job
                      {results.length === 1 ? "" : "s"}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {sourceCounts
                        ? `${sourceCounts.linkedin} LinkedIn · ${sourceCounts.naukri} Naukri · AI ranked`
                        : "Ranked by AI"}
                    </p>
                  </div>
                </div>

                <button
                  onClick={onViewResults}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 ring-1 ring-white/10 transition-all duration-300 hover:shadow-emerald-500/40 hover:brightness-110 active:scale-95"
                >
                  View Jobs
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            )}

            {/* Popular searches */}
            <div className="mt-10">
              <p className="mb-4 text-xs uppercase tracking-[0.25em] text-zinc-500">
                Popular Searches
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                {POPULAR_SEARCHES.map((item) => (
                  <motion.button
                    key={item}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onSearch(item)}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 px-4 py-2 text-xs text-zinc-300 transition-all hover:border-blue-500 hover:bg-blue-500/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <Sparkles size={13} className="text-blue-400/70" />
                    {item}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="collapsed"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.96 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex h-full w-full flex-col items-center justify-center px-4 text-center"
        >
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, repeatDelay: 1.5 }}
            className="mt-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/15 sm:h-20 sm:w-20 sm:rounded-3xl"
          >
            <Search size={28} className="text-blue-400 sm:h-9 sm:w-9" />
          </motion.div>

          <span className="mt-5 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            Manual Search
          </span>

          <h2 className="mt-4 text-xl font-bold sm:text-2xl">Search Jobs</h2>

          <p className="mt-3 px-4 text-sm leading-6 text-zinc-500">
            Search instantly
            <br />
            using AI.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SearchPanel;
