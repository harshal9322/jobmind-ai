import useResumeAssistant from "../hooks/useResumeAssistant";
import JobPopup from "./JobPopup";
import UploadCard from "./UploadCard";
import ChatWindow from "./ChatWindow";
import { Bot } from "lucide-react";
import { motion } from "framer-motion";

function ResumePanel({ active }) {
  const assistant = useResumeAssistant();

  console.log(assistant.fileInputRef)

  if (assistant.selectedFile) {
    return <>
      <ChatWindow assistant={assistant} />

      <JobPopup
        open={assistant.showJobsPopup}
        onClose={() => assistant.setShowJobsPopup(false)}
        jobs={assistant.jobs}
      />
    </>;
  }

  if (!active) {
    return (
      <motion.div
        key="collapsed"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.96 }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
        className="flex h-full flex-col items-center justify-center px-4 text-center"
      >
        <motion.div
          animate={{
            rotate: [0, -10, 10, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatDelay: 3,
          }}
          className="mt-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/15 sm:h-20 sm:w-20 sm:rounded-3xl"
        >
          <Bot
            size={28}
            className="text-violet-400 sm:h-9 sm:w-9"
          />
        </motion.div>

        <span className="mt-4 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          Resume AI
        </span>

        <h2 className="mt-4 text-xl font-bold tracking-wider sm:text-2xl">
          Chat with
          <br />
          Assistant
        </h2>
      </motion.div>
    );
  }

  return <UploadCard assistant={assistant} />;
}

export default ResumePanel;