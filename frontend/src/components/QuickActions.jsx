import {
  Briefcase,
  FileSearch,
  FileText,
  Brain,
  Mail,
  GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";

const actions = [
  {
    icon: Briefcase,
    title: "Find Jobs",
    description: "Search jobs based on my resume",
    value: "find-jobs",
  },
  {
    icon: FileSearch,
    title: "ATS Score",
    description: "Check ATS compatibility",
    value: "ats",
  },
  {
    icon: FileText,
    title: "Resume Review",
    description: "Review my resume",
    value: "resume-review",
  },
  {
    icon: Brain,
    title: "Skill Gap",
    description: "Analyze missing skills",
    value: "skill-gap",
  },
  {
    icon: Mail,
    title: "Email to HR",
    description: "Write a ready-made email",
    value: "email",
  },
  {
    icon: GraduationCap,
    title: "Interview Prep",
    description: "Practice with AI questions",
    value: "interview-prep",
  },
];

function QuickActions({ onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mt-6 grid grid-cols-1 gap-3 min-[440px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3"
    >
      {actions.map((action, index) => {
        const Icon = action.icon;

        return (
          <motion.button
            key={action.value}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.1 * index,
            }}
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.98,
            }}
            onClick={() => onSelect(action)}
            className="
              group
              flex
              w-full
              min-w-0
              items-center
              gap-3
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900/60
              px-4
              py-3.5
              text-left
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-violet-500/50
              hover:bg-violet-500/10
              sm:w-auto
              sm:gap-4
              sm:px-5
              sm:py-4
            "
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 group-hover:bg-violet-500/20">
              <Icon size={20} className="text-violet-300" />
            </div>

            <div className="min-w-0">
              <h4 className="truncate font-medium text-white sm:text-base">{action.title}</h4>

              <p className="mt-0.5 truncate text-xs text-zinc-400 sm:mt-1">{action.description}</p>
            </div>
          </motion.button>
        );
      })}
    </motion.div>
  );
}

export default QuickActions;
