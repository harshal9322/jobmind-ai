import { CircleCheckBig, TriangleAlert, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import ATSCategory from "./ATSCategory";

function ATSMessage({ data, section }) {
  const score = data.overallScore;

  const scoreColor =
    score >= 80 ? "#22c55e" : score >= 60 ? "#eab308" : "#ef4444";

  switch (section) {
    case "score":
      return (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-widest text-white">
                ATS Resume Analysis
              </h2>

              <p className="mt-1 text-sm tracking-wide text-zinc-400">
                AI evaluation of your resume
              </p>
            </div>

            <div
              className="relative flex h-24 w-24 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(
                  ${scoreColor} ${score * 3.6}deg,
                  #27272a 0deg
                )`,
              }}
            >
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#090909]">
                <span className="text-3xl font-bold text-white">{score}</span>

                <span className="text-xs tracking-wide text-zinc-400">ATS</span>
              </div>
            </div>
          </div>
        </motion.div>
      );

    case "summary":
      return (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900/70 p-5"
        >
          <div className="flex items-center gap-2 text-violet-300">
            <Sparkles size={18} />
            <span className="font-semibold">AI Summary</span>
          </div>

          <p className="mt-4 text-sm leading-7 text-zinc-300">{data.summary}</p>
        </motion.div>
      );

    case "categories":
      return (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900/70 p-5"
        >
          <h3 className="mb-5 font-semibold text-white">Category Scores</h3>

          <div className="space-y-5">
            <ATSCategory
              label="Formatting"
              value={data.categories.formatting}
            />

            <ATSCategory label="Skills" value={data.categories.skills} />

            <ATSCategory label="Projects" value={data.categories.projects} />

            <ATSCategory
              label="Experience"
              value={data.categories.experience}
            />

            <ATSCategory label="Keywords" value={data.categories.keywords} />
          </div>
        </motion.div>
      );

    case "strengths":
      return (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl rounded-xl border border-green-500/20 bg-zinc-900/70 p-5"
        >
          <h3 className="mb-4 font-semibold text-green-400">Strengths</h3>

          <div className="space-y-3">
            {data.strengths.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl bg-green-500/10 p-3"
              >
                <CircleCheckBig
                  size={18}
                  className="mt-0.5 shrink-0 text-green-400"
                />

                <p className="text-sm leading-6 text-zinc-300">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      );

    case "improvements":
      return (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl rounded-xl border border-yellow-500/20 bg-zinc-900/70 p-5"
        >
          <h3 className="mb-4 font-semibold text-yellow-400">Improvements</h3>

          <div className="space-y-3">
            {data.improvements.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl bg-yellow-500/10 p-3"
              >
                <TriangleAlert
                  size={18}
                  className="mt-0.5 shrink-0 text-yellow-400"
                />

                <p className="text-sm leading-6 text-zinc-300">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      );

    default:
      return null;
  }
}

export default ATSMessage;
