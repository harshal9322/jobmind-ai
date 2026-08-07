import { Trophy, CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";

function InterviewSummaryCard({ data, assistant }) {
  const { results, level } = data;

  const total = results.reduce((sum, item) => sum + (item.score || 0), 0);
  const max = results.length * 10;

  const pct = max > 0 ? Math.round((total / max) * 100) : 0;

  const emoji = pct >= 70 ? "🏆" : pct >= 40 ? "👍" : "📚";

  const message =
    pct >= 70
      ? "Great job! You're well prepared."
      : pct >= 40
        ? "Good effort! Keep practicing to improve."
        : "Don't worry, practice makes perfect. Try again!";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl rounded-2xl border border-violet-500/30 bg-zinc-900/70 p-4 sm:p-6"
    >
      <div className="flex items-center gap-2 text-violet-300">
        <Trophy size={20} />
        <h2 className="text-base font-semibold sm:text-lg">Interview Complete</h2>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-black/20 p-4 sm:p-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-zinc-500">Total Score</p>
          <p className="mt-1 text-3xl font-bold text-white">
            {total}
            <span className="text-lg text-zinc-500"> / {max}</span>
          </p>
        </div>

        <div className="text-center">
          <p className="text-4xl">{emoji}</p>
          <p className="mt-2 text-sm text-zinc-400">{message}</p>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {results.map((item, index) => {
          const correct =
            level === "mcq" ? item.correct : (item.score || 0) >= 6;

          return (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-black/20 px-4 py-3"
            >
              {correct ? (
                <CheckCircle2 size={18} className="shrink-0 text-green-400" />
              ) : (
                <XCircle size={18} className="shrink-0 text-red-400" />
              )}

              <p className="flex-1 truncate text-sm text-zinc-300">
                Q{index + 1}: {item.question}
              </p>

              <span className="shrink-0 text-sm font-semibold text-white">
                {item.score}/10
              </span>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => assistant.restartInterview()}
        className="
          mt-5
          w-full
          rounded-xl
          bg-violet-600
          px-4
          py-3
          text-sm
          font-medium
          text-white
          transition-all
          duration-200
          hover:bg-violet-500
          active:scale-[0.98]
        "
      >
        🔁 Practice Again
      </button>
    </motion.div>
  );
}

export default InterviewSummaryCard;
