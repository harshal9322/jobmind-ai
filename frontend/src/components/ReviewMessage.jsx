import { Sparkles, CircleCheckBig, TriangleAlert, Star } from "lucide-react";

function ReviewMessage({ data, section }) {
  switch (section) {
    case "overall":
      return (
        <div className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-6">
          <div className="flex items-center gap-2 text-violet-300">
            <Sparkles size={18} />
            <h2 className="text-lg font-semibold">Overall Review</h2>
          </div>

          <p className="mt-4 text-sm leading-7 text-zinc-300">{data.overall}</p>
        </div>
      );

    case "education":
    case "skills":
    case "projects":
    case "experience": {
      const item = data.sections.find(
        (sectionItem) => sectionItem.title.toLowerCase() === section,
      );

      if (!item) return null;

      return (
        <div className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white">{item.title}</h3>

            <div className="flex items-center gap-1 rounded-full bg-violet-500/15 px-3 py-1 text-sm font-medium text-violet-300">
              <Star size={14} />
              {item.rating}/10
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-zinc-300">
            {item.feedback}
          </p>
        </div>
      );
    }

    case "weaknesses":
      return (
        <div className="w-full max-w-2xl rounded-xl border border-yellow-500/20 bg-zinc-900/70 p-5">
          <h3 className="mb-4 font-semibold text-yellow-400">Weaknesses</h3>

          <div className="space-y-3">
            {data.weaknesses.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-lg bg-yellow-500/10 p-3"
              >
                <TriangleAlert
                  size={18}
                  className="mt-0.5 shrink-0 text-yellow-400"
                />

                <p className="text-sm leading-6 text-zinc-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "suggestions":
      return (
        <div className="w-full max-w-2xl rounded-xl border border-green-500/20 bg-zinc-900/70 p-5">
          <h3 className="mb-4 font-semibold text-green-400">Suggestions</h3>

          <div className="space-y-3">
            {data.suggestions.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-lg bg-green-500/10 p-3"
              >
                <CircleCheckBig
                  size={18}
                  className="mt-0.5 shrink-0 text-green-400"
                />

                <p className="text-sm leading-6 text-zinc-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}

export default ReviewMessage;
