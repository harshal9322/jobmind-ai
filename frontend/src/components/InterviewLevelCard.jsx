import { ListChecks, Keyboard } from "lucide-react";
import { motion } from "framer-motion";

function InterviewLevelCard({ assistant }) {
  const levels = [
    {
      value: "mcq",
      title: "MCQ Test",
      description: "Beginner friendly multiple choice questions",
      icon: ListChecks,
      color: "cyan",
    },
    {
      value: "typing",
      title: "Typing Test",
      description: "Answer open-ended questions by typing",
      icon: Keyboard,
      color: "violet",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl space-y-3"
    >
      {levels.map((level) => {
        const Icon = level.icon;

        const colorClasses = {
          cyan: {
            border: "border-cyan-500/30 hover:border-cyan-400/60",
            bg: "bg-cyan-500/10",
            icon: "text-cyan-300",
          },
          violet: {
            border: "border-violet-500/30 hover:border-violet-400/60",
            bg: "bg-violet-500/10",
            icon: "text-violet-300",
          },
        };

        const colors = colorClasses[level.color];

        return (
          <button
            key={level.value}
            onClick={() => assistant.startInterview(level.value)}
            className={`flex w-full items-center gap-4 rounded-2xl border bg-zinc-900/70 p-5 text-left backdrop-blur-xl transition-all duration-300 active:scale-[0.98] ${colors.border}`}
          >
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colors.bg}`}
            >
              <Icon size={22} className={colors.icon} />
            </div>

            <div>
              <h4 className="font-semibold text-white">{level.title}</h4>
              <p className="mt-1 text-sm text-zinc-400">{level.description}</p>
            </div>
          </button>
        );
      })}
    </motion.div>
  );
}

export default InterviewLevelCard;
