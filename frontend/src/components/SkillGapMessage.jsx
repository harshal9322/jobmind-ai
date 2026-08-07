import {
  Sparkles,
  TriangleAlert,
  BookOpen,
  FolderGit2,
  Clock3,
  Target,
} from "lucide-react";

function SkillGapMessage({ data, section }) {
  switch (section) {
    case "summary":
      return (
        <div className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center gap-2 text-violet-300">
            <Sparkles size={18} />
            <h2 className="font-semibold">Skill Gap Analysis</h2>
          </div>

          <p className="mt-4 text-sm leading-7 text-zinc-300">{data.summary}</p>
        </div>
      );

    case "target-role":
      return (
        <div className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center gap-2 text-cyan-300">
            <Target size={18} />
            <h3 className="font-semibold">Recommended Target Role</h3>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-lg font-semibold text-white">
              {data.targetRole}
            </span>

            <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-sm text-cyan-300">
              {data.currentLevel}
            </span>
          </div>
        </div>
      );

    case "missing-skills":
      return (
        <div className="w-full max-w-2xl rounded-xl border border-yellow-500/20 bg-zinc-900/70 p-5">
          <div className="mb-4 flex items-center gap-2 text-yellow-400">
            <TriangleAlert size={18} />
            <h3 className="font-semibold">Missing Skills</h3>
          </div>

          <div className="space-y-3">
            {data.missingSkills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-lg border border-zinc-800 bg-black/20 p-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-white">{skill.name}</h4>

                  <span className="rounded-full bg-red-500/15 px-3 py-1 text-xs text-red-300">
                    {skill.importance}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {skill.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "roadmap":
      return (
        <div className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="mb-4 flex items-center gap-2 text-green-400">
            <BookOpen size={18} />
            <h3 className="font-semibold">Learning Roadmap</h3>
          </div>

          <div className="space-y-4">
            {data.learningRoadmap.map((step) => (
              <div
                key={step.step}
                className="rounded-lg border border-zinc-800 bg-black/20 p-4"
              >
                <p className="text-sm font-semibold text-violet-300">
                  Step {step.step}
                </p>

                <h4 className="mt-1 font-medium text-white">{step.title}</h4>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "projects":
      return (
        <div className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="mb-4 flex items-center gap-2 text-violet-300">
            <FolderGit2 size={18} />
            <h3 className="font-semibold">Recommended Projects</h3>
          </div>

          <div className="space-y-3">
            {data.recommendedProjects.map((project) => (
              <div
                key={project}
                className="rounded-lg border border-zinc-800 bg-black/20 p-4 text-sm text-zinc-300"
              >
                {project}
              </div>
            ))}
          </div>
        </div>
      );

    case "preparation":
      return (
        <div className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center gap-2 text-orange-300">
            <Clock3 size={18} />
            <h3 className="font-semibold">Estimated Preparation Time</h3>
          </div>

          <p className="mt-4 text-lg font-semibold text-white">
            {data.estimatedPreparation}
          </p>
        </div>
      );

    default:
      return null;
  }
}

export default SkillGapMessage;
