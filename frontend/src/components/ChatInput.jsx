import { Send } from "lucide-react";

function ChatInput({
    value,
    onChange,
    onSend,
    placeholder,
}) {
    return (
        <div className="px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 sm:px-8 sm:p-3">
            <div className="flex items-center gap-2.5 rounded-2xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
                <input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") onSend();
                    }}
                    placeholder={placeholder}
                    className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500 sm:text-base"
                />

                <button
                    onClick={onSend}
                    aria-label="Send message"
                    className="shrink-0 rounded-xl bg-violet-600 p-2.5 text-white transition-all duration-200 hover:bg-violet-500 active:scale-95 sm:p-2"
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}

export default ChatInput;