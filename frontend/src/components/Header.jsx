import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Menu,
  Search,
  Sparkles,
  X,
} from "lucide-react";

const navItems = [
  { label: "Home", panel: "home", icon: Sparkles },
  { label: "Search Jobs", panel: "search", icon: Search },
  { label: "Resume AI", panel: "resume", icon: Bot },
];

function Header({ activePanel, onNavigate, onGetStarted }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (panel) => {
    setMenuOpen(false);

    if (panel === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    onNavigate(panel);
    document.getElementById("panels")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex h-16 items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled
            ? "border-b border-white/[0.06] bg-[#030303]/80 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => handleNav("home")}
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="JobMind AI home"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 shadow-lg shadow-violet-500/40 ring-1 ring-white/20 transition-all duration-300 group-hover:scale-105 group-hover:shadow-violet-400/50">
            <Sparkles size={17} className="text-white" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulse rounded-full bg-cyan-400 ring-2 ring-black/50" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
            JobMind
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}AI
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.panel === activePanel ||
              (item.panel === "home" && !activePanel);

            return (
              <button
                key={item.panel}
                onClick={() => handleNav(item.panel)}
                className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                  />
                )}
                <span
                  className={`relative flex items-center gap-1.5 transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Icon size={14} />
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onGetStarted}
            className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 ring-1 ring-white/10 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/40 hover:brightness-110 active:scale-95 sm:inline-flex"
          >
            <Sparkles size={15} />
            Get Started
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition hover:bg-white/[0.08] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#080808]/95 p-2 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.panel === activePanel ||
                (item.panel === "home" && !activePanel);

              return (
                <button
                  key={item.panel}
                  onClick={() => handleNav(item.panel)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-white/[0.06] text-white"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      isActive
                        ? "bg-violet-500/20 text-violet-300"
                        : "bg-white/[0.04] text-zinc-400"
                    }`}
                  >
                    <Icon size={15} />
                  </span>
                  {item.label}
                </button>
              );
            })}

            <button
              onClick={() => {
                setMenuOpen(false);
                onGetStarted();
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30"
            >
              <Sparkles size={15} />
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
