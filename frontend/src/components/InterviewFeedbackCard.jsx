import { CircleCheckBig, TriangleAlert, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

function InterviewFeedbackCard({ data, level }) {
  const result = data;

  const isMcq = level === "mcq";

  const scoreColor = result.score >= 7 ? "#22c55e" : result.score >= 4 ? "#eab308" : "#ef4444";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-violet-300">
          <Lightbulb size={18} />
          <h2 className="font-semibold">AI Feedback</h2>
        </div>

        <span
          className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold"
          style={{
            color: scoreColor,
            border: `2px solid ${scoreColor}`,
          }}
        >
          {result.score}
        </span>
      </div>

      {isMcq && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
            result.correct
              ? "bg-green-500/10 text-green-300"
              : "bg-red-500/10 text-red-300"
          }`}
        >
          {result.correct ? (
            <CircleCheckBig size={18} className="shrink-0" />
          ) : (
            <TriangleAlert size={18} className="shrink-0" />
          )}

          {result.correct
            ? "Correct answer!"
            : `Incorrect. Correct answer: ${result.correctAnswer}`}
        </div>
      )}

      <div className="mt-4 space-y-4 text-sm leading-7">
        <div>
          <p className="mb-1 text-xs uppercase tracking-wider text-zinc-500">Feedback</p>
          <p className="text-zinc-300">{result.feedback}</p>
        </div>

        {result.improvement && (
          <div>
            <p className="mb-1 text-xs uppercase tracking-wider text-zinc-500">How to improve</p>
            <p className="text-zinc-300">{result.improvement}</p>
          </div>
        )}

        {!isMcq && result.correctAnswer && (
          <div>
            <p className="mb-1 text-xs uppercase tracking-wider text-zinc-500">Model answer</p>
            <p className="rounded-xl bg-black/20 p-3 text-zinc-300">{result.correctAnswer}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default InterviewFeedbackCard;
