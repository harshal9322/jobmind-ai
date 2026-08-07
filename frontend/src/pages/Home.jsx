import { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  FileSearch,
  Sparkles,
  Target,
} from "lucide-react";
import Header from "../components/Header";
import SearchPanel from "../components/SearchPanel";
import ResumePanel from "../components/ResumePanel";
import JobPopup from "../components/JobPopup";
import { searchJobs } from "../services/jobServices";

const TRUST_ITEMS = [
  { icon: Briefcase, label: "LinkedIn + Naukri" },
  { icon: Target, label: "AI-Ranked Results" },
  { icon: FileSearch, label: "ATS Scoring" },
];

function Home() {
  const [activePanel, setActivePanel] = useState("search");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [jobs, setJobs] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [showJobsPopup, setShowJobsPopup] = useState(false);

  const handleSearch = async (query) => {
    if (!query.trim() || searching) return;

    setSearching(true);
    setSearchError("");

    try {
      const res = await searchJobs(query);
      setJobs(res.jobs || []);
      setHasSearched(true);
      setShowJobsPopup(true);
    } catch (err) {
      setSearchError(
        err.message || "Something went wrong while searching. Please try again.",
      );
    } finally {
      setSearching(false);
    }
  };

  const handleGetStarted = () => {
    setActivePanel("search");
    document.getElementById("panels")?.scrollIntoView({ behavior: "smooth" });
  };

  const panelBase = `
    relative
    flex
    w-full
    min-h-[260px]
    cursor-pointer
    items-center
    justify-center
    overflow-hidden
    rounded-[28px]
    border
    bg-white/[0.01]
    backdrop-blur-3xl
    transition-all
    duration-500
    lg:min-h-0
  `;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.14),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.10),transparent_40%),linear-gradient(to_bottom,#040404,#080808,#030303)] text-white">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[200px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[180px]" />

      <Header
        activePanel={activePanel}
        onNavigate={setActivePanel}
        onGetStarted={handleGetStarted}
      />

      <main className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        {/* Hero */}
        <section className="mb-12 text-center sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300 sm:text-sm">
              <Sparkles size={14} />
              AI-Powered Job Intelligence
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Find Your{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Dream Job
            </span>{" "}
            with AI Precision
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-5 max-w-2xl px-2 text-base leading-relaxed text-zinc-400 sm:text-lg lg:text-xl"
          >
            Search jobs manually across LinkedIn &amp; Naukri, or upload your
            resume and let JobMind AI rank the best opportunities for you —
            instantly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-300 backdrop-blur-xl sm:text-sm"
                >
                  <Icon size={15} className="text-cyan-400" />
                  {item.label}
                </span>
              );
            })}
          </motion.div>
        </section>

        {/* Panels */}
        <section
          id="panels"
          className="flex scroll-mt-24 flex-col gap-5 lg:h-[560px] lg:flex-row lg:gap-6"
        >
          {/* SEARCH */}
          <motion.div
            layout
            animate={{
              flex: activePanel === "search" ? 3 : 1,
              scale: activePanel === "search" ? 1 : 0.97,
              opacity: activePanel === "search" ? 1 : 0.7,
              y: activePanel === "search" ? 0 : 8,
            }}
            transition={{
              layout: { type: "spring", stiffness: 85, damping: 18 },
              duration: 0.45,
            }}
            onClick={() => setActivePanel("search")}
            className={`
              ${panelBase}
              ${activePanel === "search"
                ? "border-cyan-400/40 ring-1 ring-cyan-400/30 shadow-[0_0_80px_rgba(34,211,238,0.20)]"
                : "border-white/10 hover:border-white/25"
              }
            `}
          >
            <motion.div
              animate={{ opacity: activePanel === "search" ? 1 : 0.3 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-cyan-500/[0.05]"
            />

            <motion.div
              animate={{ opacity: activePanel === "search" ? 1 : 0.25 }}
              transition={{ duration: 0.7 }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_45%)]"
            />

            <SearchPanel
              active={activePanel === "search"}
              onSearch={handleSearch}
              loading={searching}
              error={searchError}
              hasSearched={hasSearched}
              results={jobs}
              onViewResults={() => setShowJobsPopup(true)}
            />
          </motion.div>

          {/* RESUME */}
          <motion.div
            layout
            animate={{
              flex: activePanel === "resume" ? 3 : 1,
              scale: activePanel === "resume" ? 1 : 0.97,
              opacity: activePanel === "resume" ? 1 : 0.7,
              y: activePanel === "resume" ? 0 : 8,
            }}
            transition={{
              layout: { type: "spring", stiffness: 85, damping: 18 },
              duration: 0.45,
            }}
            onClick={() => setActivePanel("resume")}
            className={`
              ${panelBase}
              ${activePanel === "resume"
                ? "border-violet-400/40 ring-1 ring-violet-400/30 shadow-[0_0_80px_rgba(168,85,247,0.20)]"
                : "border-white/10 hover:border-white/25"
              }
            `}
          >
            <motion.div
              animate={{ opacity: activePanel === "resume" ? 1 : 0.3 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-violet-500/[0.05]"
            />

            <motion.div
              animate={{ opacity: activePanel === "resume" ? 1 : 0.25 }}
              transition={{ duration: 0.7 }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_45%)]"
            />

            <ResumePanel active={activePanel === "resume"} />
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-white/[0.06] pt-8 text-center text-sm text-zinc-600">
          <p>
            JobMind AI — © {new Date().getFullYear()} · Built for smarter
            careers.
          </p>
        </footer>
      </main>

      <JobPopup
        open={showJobsPopup}
        onClose={() => setShowJobsPopup(false)}
        jobs={jobs}
      />
    </div>
  );
}

export default Home;
