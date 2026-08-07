import { Bot, Upload, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

function UploadCard({ assistant }) {
    return (
        <motion.div
            key="expanded"
            initial={{
                opacity: 0,
                y: 25,
                scale: 0.97,
            }}
            animate={{
                opacity: 1,
                y: 0,
                scale: 1,
            }}
            exit={{
                opacity: 0,
                y: -20,
                scale: 0.97,
            }}
            transition={{
                duration: 0.35,
                ease: "easeOut",
            }}
            className="
            flex flex-col
            h-full
            px-5 py-6
            justify-center
            overflow-y-auto
            sm:px-8
            lg:px-14
            [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden
          "
        >
            <div
                className="
                max-w-4xl
                w-full
                m-auto
              "
            >
                {/* Badge */}

                <motion.span
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="
                    inline-flex
                    px-4 py-2
                    text-sm text-violet-300
                    bg-violet-500/10
                    rounded-full border border-violet-500/20
                    items-center gap-2
                  "
                >
                    <Bot size={16} />
                    AI Resume Assistant
                </motion.span>

                {/* Chat */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 25,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.15,
                    }}
                    className="
                    w-full max-w-4xl
                    mt-8 p-5
                    bg-zinc-900/60
                    rounded-3xl border border-zinc-800
                    backdrop-blur-xl
                    sm:p-6
                    lg:p-7
                  "
                >
                    <div
                        className="
                        flex flex-col
                        gap-5
                        sm:flex-row
                      "
                    >
                        <motion.div
                            animate={{
                                y: [0, -6, 0],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeInOut",
                            }}
                            className="
                            flex
                            h-12 w-12
                            bg-violet-500/20
                            rounded-2xl
                            items-center justify-center
                          "
                        >
                            <Bot
                                size={22}
                                className="
                                text-violet-300
                              "
                            />
                        </motion.div>

                        <div>
                            <h3
                                className="
                                text-lg font-semibold text-white
                                sm:text-xl
                              "
                            >
                                Hi 👋 I'm your AI Career Assistant.
                            </h3>

                            <p
                                className="
                                mt-3
                                text-sm leading-7 text-zinc-400
                                sm:text-base
                              "
                            >
                                Upload your resume and I'll:
                            </p>

                            <div
                                className="
                                mt-5 space-y-3
                              "
                            >
                                {[
                                    "Analyze your resume",
                                    "Search LinkedIn & Naukri",
                                    "Rank jobs with AI",
                                    "Suggest missing skills",
                                ].map((text, index) => (
                                    <motion.div
                                        key={text}
                                        initial={{
                                            opacity: 0,
                                            x: -15,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            x: 0,
                                        }}
                                        transition={{
                                            delay: 0.25 + index * 0.08,
                                        }}
                                        className="
                                        flex
                                        items-center gap-3
                                      "
                                    >
                                        <Sparkles
                                            size={18}
                                            className="
                                            text-violet-400
                                          "
                                        />

                                        {text}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Upload */}

                <motion.button
                    onClick={(e) => {
                        e.stopPropagation();
                        assistant.openFilePicker();
                    }}
                    initial={{
                        opacity: 0,
                        y: 25,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.45,
                    }}
                    whileHover={{
                        scale: 1.02,
                    }}
                    whileTap={{
                        scale: 0.98,
                    }}
                    className="
                    flex flex-row
                    w-full
                    mt-6 px-6 py-5
                    bg-violet-500/5
                    rounded-3xl border border-dashed border-violet-500/30
                    transition-all
                    group items-center gap-12 hover:border-violet-400 hover:bg-violet-500/10
                    sm:max-w-xl sm:mt-8 sm:px-7 sm:py-6 sm:justify-between
                  "
                >
                    <div
                        className="
                        flex
                        items-center gap-4
                      "
                    >
                        <div
                            className="
                            flex
                            h-12 w-12
                            bg-violet-500/15
                            rounded-2xl
                            items-center justify-center
                            sm:h-14 sm:w-14
                          "
                        >
                            <Upload
                                className="
                                text-violet-300
                              "
                            />
                        </div>

                        <div
                            className="
                            text-left
                          "
                        >
                            <h4
                                className="
                                text-base font-semibold text-white
                                sm:text-lg
                              "
                            >
                                Upload Resume
                            </h4>

                            <p
                                className="
                                mt-1
                                text-xs text-zinc-400
                                sm:text-sm
                              "
                            >
                                PDF or DOCX • Max 4MB
                            </p>
                        </div>
                    </div>

                    <ArrowUpRight
                        className="
                        transition-transform
                        group-hover:-translate-y-1 group-hover:translate-x-1
                      "
                    />
                </motion.button>

                <input
                    ref={assistant.fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => assistant.uploadResume(e.target.files[0])}
                    className="
                    hidden
                  "
                />
            </div>
        </motion.div>
    );
}

export default UploadCard;
