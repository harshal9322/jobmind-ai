function ATSCategory({ label, value }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-300">{label}</span>

        <span className="text-sm font-semibold text-white">{value}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-violet-500 transition-all duration-1000"
          style={{
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
}

export default ATSCategory;
