import { useState } from "react";
import { HelpCircle, Check } from "lucide-react";
import { motion } from "framer-motion";

function InterviewQuestionCard({ data, assistant }) {
  const { level, question, index, total } = data;

  const [selected, setSelected] = useState(null);
  const answered = selected !== null;

  const handleSelect = (option) => {
    if (answered) return;
    setSelected(option);
    assistant.submitMcqAnswer(option);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-violet-300">
          <HelpCircle size={18} />
          <h2 className="font-semibold">Interview Question</h2>
        </div>

        <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-300">
          {index + 1} / {total}
        </span>
      </div>

      <p className="mt-3 text-xs uppercase tracking-wider text-zinc-500">
        {question.topic}
      </p>

      <p className="mt-3 text-base leading-7 text-white">{question.question}</p>

      {level === "mcq" ? (
        <div className="mt-5 space-y-3">
          {question.options.map((option) => {
            const isSelected = selected === option;

            return (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                disabled={answered}
                className={`
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  border
                  px-4
                  py-3
                  text-left
                  text-sm
                  transition-all
                  duration-200
                  ${
                    isSelected
                      ? "border-cyan-400/60 bg-cyan-500/15 text-white"
                      : answered
                        ? "cursor-not-allowed border-zinc-800 bg-black/10 text-zinc-600"
                        : "border-zinc-800 bg-black/20 text-zinc-300 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white active:scale-[0.98]"
                  }
                `}
              >
                <span
                  className={`
                    flex
                    h-6 w-6
                    shrink-0
                    items-center justify-center
                    rounded-md
                    text-xs
                    font-semibold
                    ${
                      isSelected
                        ? "bg-cyan-500/30 text-white"
                        : "bg-zinc-800 text-zinc-300"
                    }
                  `}
                >
                  {isSelected ? (
                    <Check size={14} />
                  ) : (
                    String.fromCharCode(65 + question.options.indexOf(option))
                  )}
                </span>

                {option}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-violet-500/30 bg-violet-500/5 px-4 py-3 text-sm text-zinc-400">
          ⌨️ Type your answer below and press send.
        </div>
      )}
    </motion.div>
  );
}

export default InterviewQuestionCard;
