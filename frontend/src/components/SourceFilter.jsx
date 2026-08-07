function SourceFilter({ selected, setSelected }) {
  const filters = ["All", "LinkedIn", "Naukri"];

  return (
    <div className="flex gap-3 mt-6 mb-8 flex-wrap">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setSelected(filter)}
          className={`px-5 py-2 rounded-full border transition-all duration-200 ${
            selected === filter
              ? "bg-blue-600 border-blue-600 text-white"
              : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-blue-500 hover:text-white"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default SourceFilter;
