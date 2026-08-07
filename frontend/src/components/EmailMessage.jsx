import { useState } from "react";
import { Copy, Check, Mail, Sparkles, Send } from "lucide-react";
import { motion } from "framer-motion";

function EmailMessage({ data, section }) {
  const [copied, setCopied] = useState(false);

  if (section !== "preview") return null;

  const fullText = `${data.greeting}\n\n${data.body}\n\n${data.closing}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${data.subject}\n\n${fullText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  const mailToHref = `mailto:?subject=${encodeURIComponent(
    data.subject,
  )}&body=${encodeURIComponent(fullText)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-violet-300">
          <Mail size={18} />
          <h2 className="text-base font-semibold sm:text-lg">Email to HR</h2>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={mailToHref}
            className="
              inline-flex
              items-center gap-2
              rounded-xl px-4 py-2
              text-sm font-medium
              bg-cyan-500/15 text-cyan-300
              transition-all
              duration-200
              hover:bg-cyan-500/25
              active:scale-95
            "
          >
            <Send size={16} />
            Send
          </a>

          <button
            onClick={handleCopy}
            className={`
              inline-flex
              items-center gap-2
              rounded-xl px-4 py-2
              text-sm font-medium
              transition-all
              duration-200
              active:scale-95
              ${
                copied
                  ? "bg-green-500/15 text-green-300"
                  : "bg-violet-500/15 text-violet-300 hover:bg-violet-500/25"
              }
            `}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-zinc-800 bg-black/20 p-5">
        <div className="mb-4 border-b border-zinc-800 pb-3">
          <p className="text-xs uppercase tracking-wider text-zinc-500">Subject</p>
          <p className="mt-1 font-semibold text-white">{data.subject}</p>
        </div>

        <div className="space-y-4 text-sm leading-7 text-zinc-300">
          <p>{data.greeting}</p>
          <p className="whitespace-pre-line">{data.body}</p>
          <p className="whitespace-pre-line">{data.closing}</p>
        </div>
      </div>

      <p className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500">
        <Sparkles size={13} />
        Opens your email app with everything pre-filled. Review before sending.
      </p>
    </motion.div>
  );
}

export default EmailMessage;

