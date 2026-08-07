import { Bot, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import ATSMessage from "./ATSMessage";
import ReviewMessage from "./ReviewMessage";
import SkillGapMessage from "./SkillGapMessage";
import EmailMessage from "./EmailMessage";
import InterviewLevelCard from "./InterviewLevelCard";
import InterviewQuestionCard from "./InterviewQuestionCard";
import InterviewFeedbackCard from "./InterviewFeedbackCard";
import InterviewSummaryCard from "./InterviewSummaryCard";
import AIMessage from "./AIMessage";

function ChatMessage({ message, assistant }) {
  const cardComponents = {
    ats: ATSMessage,
    review: ReviewMessage,
    "skill-gap": SkillGapMessage,
    email: EmailMessage,
    "interview-level": InterviewLevelCard,
    "interview-question": InterviewQuestionCard,
    "interview-feedback": InterviewFeedbackCard,
    "interview-summary": InterviewSummaryCard,
  };

  const CardComponent = cardComponents[message.card];
  if (CardComponent) {
    return (
      <AIMessage>
        <CardComponent
          section={message.section}
          data={message.data}
          level={message.level}
          assistant={assistant}
        />
      </AIMessage>
    );
  }

  const isUser = message.type === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`
            flex
            w-full
            ${isUser ? "justify-end" : "justify-start"}
          `}
    >
      {!isUser && (
        <div
          className="
                    mr-2.5 flex
                    h-9 w-9
                    shrink-0
                    bg-violet-500/20
                    rounded-xl
                    items-center justify-center
                    sm:mr-3 sm:h-10 sm:w-10
                  "
        >
          <Bot
            size={19}
            className="
                        text-violet-300
                      "
          />
        </div>
      )}

      <div
        className={`
                max-w-[82%]
                px-4 py-3.5
                rounded-2xl
                text-sm
                sm:max-w-[75%]
                sm:px-5 sm:py-4 sm:text-base
                ${
                  isUser
                    ? "bg-cyan-500/15 border border-cyan-500/30"
                    : "bg-zinc-900/70 border border-zinc-800"
                }
              `}
      >
        {message.fileName ? (
          <div
            className="
                        flex
                        items-center gap-3
                      "
          >
            <FileText
              size={22}
              className="
                            text-cyan-300
                          "
            />

            <div>
              <h4
                className="
                                font-medium
                              "
              >
                {message.fileName}
              </h4>

              <p
                className="
                                mt-1
                                text-xs text-zinc-400
                              "
              >
                Resume uploaded successfully
              </p>
            </div>
          </div>
        ) : (
          <div
            className="
                        space-y-4
                      "
          >
            <p
              className="
                            whitespace-pre-line leading-7
                          "
            >
              {message.text}
            </p>

            {message.showJobsButton && (
              <button
                onClick={() => assistant.setShowJobsPopup(true)}
                className="
                                inline-flex
                                w-full
                                px-4 py-3
                                text-sm font-medium text-white
                                bg-violet-600
                                rounded-xl
                                transition-all
                                items-center justify-center gap-2 duration-200 hover:scale-[1.02] hover:bg-violet-500 active:scale-95
                                sm:w-auto
                              "
              >
                <BriefcaseBusiness size={18} />
                View Recommended Jobs
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default ChatMessage;
