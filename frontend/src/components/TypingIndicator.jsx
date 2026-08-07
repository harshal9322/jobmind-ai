import { motion } from "framer-motion";

function TypingIndicator({ text }) {
    return (
        <div className="flex justify-start">
            <div className="max-w-xl rounded-3xl border border-zinc-800 bg-zinc-900/70 px-5 py-4 backdrop-blur-xl">
                <p className="mb-3 text-sm text-zinc-300">
                    {text}
                </p>

                <div className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -6, 0],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.6,
                                delay: i * 0.15,
                            }}
                            className="h-2.5 w-2.5 rounded-full bg-violet-400"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TypingIndicator;