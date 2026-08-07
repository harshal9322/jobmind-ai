import { useState } from "react";
import { Loader2, Search, Sparkles } from "lucide-react";

function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (!query.trim() || loading) return;
    onSearch(query);
  };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:gap-4">
      <div className="relative flex-1">
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
        />

        <input
          type="text"
          placeholder="Search jobs... (e.g. React Developer Pune)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-black/40
            py-3
            pl-10
            pr-4
            text-sm
            text-white
            placeholder:text-xs
            shadow-inner
            outline-none
            transition-all
            duration-300
            focus:border-blue-500/60
            focus:ring-4
            focus:ring-blue-500/20
            sm:py-4
            sm:pl-12
            sm:text-base
            sm:placeholder:text-base
          "
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="
          group
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-2xl
          bg-gradient-to-r
          from-blue-600
          to-violet-600
          px-5
          py-3
          text-sm
          font-semibold
          text-white
          shadow-lg
          shadow-blue-600/30
          ring-1
          ring-white/10
          transition-all
          duration-300
          hover:shadow-blue-500/40
          hover:brightness-110
          active:scale-95
          disabled:cursor-not-allowed
          disabled:opacity-60
          sm:px-8
          sm:py-4
        "
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Searching...
          </>
        ) : (
          <>
            <Sparkles
              size={18}
              className="transition-transform duration-300 group-hover:rotate-12"
            />
            Search
          </>
        )}
      </button>
    </div>
  );
}

export default SearchBar;
