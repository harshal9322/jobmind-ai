import { Bot } from "lucide-react";
import { motion } from "framer-motion";

function AIMessage({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex w-full items-start justify-start"
    >
      <div className="mr-2.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 sm:mr-3 sm:h-10 sm:w-10">
        <Bot size={19} className="text-violet-300" />
      </div>

      <div className="min-w-0 flex-1">{children}</div>
    </motion.div>
  );
}

export default AIMessage;
