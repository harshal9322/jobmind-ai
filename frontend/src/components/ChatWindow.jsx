import ChatMessage from "./ChatMessage";
import QuickActions from "./QuickActions";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";
import { CHAT_STATE } from "../utils/chatState";

function ChatWindow({ assistant }) {
  return (
    <div className="flex h-[65vh] w-full flex-col overflow-hidden sm:h-[70vh] lg:h-full">
      {/* Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-6 pb-6 sm:px-5 sm:pt-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-col gap-6">
          {assistant.messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              assistant={assistant}
            />
          ))}

          {assistant.chatState === CHAT_STATE.UPLOADING && (
            <TypingIndicator text="🤖 Uploading your resume..." />
          )}

          {assistant.chatState === CHAT_STATE.ANALYZING_RESUME && (
            <TypingIndicator text="🤖 Analyzing your resume..." />
          )}

          {assistant.chatState === CHAT_STATE.SEARCHING_JOBS && (
            <TypingIndicator text="🤖 Searching jobs..." />
          )}
          {assistant.chatState === CHAT_STATE.ANALYZING_ATS && (
            <TypingIndicator text="🤖 Analyzing your resume..." />
          )}
          {assistant.chatState === CHAT_STATE.RESUME_REVIEW && (
            <TypingIndicator text="🤖 Reviewing your resume..." />
          )}

          {assistant.chatState === CHAT_STATE.SKILL_GAP && (
            <TypingIndicator text="🤖 Analyzing your skill gaps..." />
          )}

          {assistant.chatState === CHAT_STATE.GENERATING_EMAIL && (
            <TypingIndicator text="🤖 Writing your email..." />
          )}

          {assistant.chatState === CHAT_STATE.INTERVIEW_STARTING && (
            <TypingIndicator text="🤖 Generating your interview questions..." />
          )}

          {assistant.chatState === CHAT_STATE.INTERVIEW_EVALUATING && (
            <TypingIndicator text="🤖 Evaluating your answer..." />
          )}

          {assistant.chatState === CHAT_STATE.ACTIONS && (
            <QuickActions onSelect={assistant.selectAction} />
          )}

          <div ref={assistant.messagesEndRef} />
        </div>
      </div>

      {/* Bottom Input (Location) */}
      {assistant.chatState === CHAT_STATE.ASK_LOCATION && (
        <div className="border-t border-zinc-800 bg-[#090909]">
          <ChatInput
            value={assistant.input}
            onChange={assistant.setInput}
            onSend={assistant.submitLocation}
            placeholder="Enter city..."
          />
        </div>
      )}

      {/* Bottom Input (Job Description) */}
      {assistant.chatState === CHAT_STATE.EMAIL_ASK_JD && (
        <div className="border-t border-zinc-800 bg-[#090909]">
          <ChatInput
            value={assistant.input}
            onChange={assistant.setInput}
            onSend={assistant.submitJobDescription}
            placeholder="Paste job description or type 'skip'..."
          />
        </div>
      )}

      {/* Bottom Input (Typing Test) */}
      {assistant.chatState === CHAT_STATE.INTERVIEW_ASKING_TYPING && (
        <div className="border-t border-zinc-800 bg-[#090909]">
          <ChatInput
            value={assistant.input}
            onChange={assistant.setInput}
            onSend={assistant.submitTypedAnswer}
            placeholder="Type your answer..."
          />
        </div>
      )}
    </div>
  );
}

export default ChatWindow;
