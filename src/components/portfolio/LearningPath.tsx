import { stages, projects } from "../../data/projects";
import StatusBadge from "../retro/StatusBadge";
import { Check } from "lucide-react";

export default function LearningPath() {
  return (
    <div className="relative">
      <div className="absolute left-[15px] top-0 bottom-0 w-px bg-green-dim/20 hidden md:block" />

      <div className="flex flex-col gap-6">
        {stages.map((stage, i) => {
          const stageProjects = projects.filter((p) =>
            stage.repoIds.includes(p.id)
          );

          return (
            <div
              key={stage.id}
              className="relative pl-12 md:pl-16 group animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="absolute left-0 md:left-[7px] top-1 w-[30px] h-[30px] rounded-full border-2 border-green-dim/40 bg-bg flex items-center justify-center group-hover:border-green-terminal/60 transition-colors">
                <div className="w-2.5 h-2.5 rounded-full bg-green-dim/60 group-hover:bg-green-terminal transition-colors" />
              </div>

              <div className="bg-panel border border-green-dim/20 p-4 rounded-sm group-hover:border-green-terminal/20 transition-all">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs text-gray">
                    {stage.id}/
                  </span>
                  <h3 className="font-mono text-sm text-green-terminal">
                    {stage.title}
                  </h3>
                  <StatusBadge status="completed" />
                </div>

                <p className="text-sm text-cream/70 leading-relaxed mb-3">
                  {stage.explanation}
                </p>

                <div className="grid sm:grid-cols-2 gap-1 mb-3">
                  {stage.knowledge.map((k) => (
                    <div
                      key={k}
                      className="flex items-center gap-1.5 text-xs text-cream/50 font-mono"
                    >
                      <Check size={10} className="text-green-dim shrink-0" />
                      <span>{k}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {stageProjects.map((p) => (
                    <a
                      key={p.id}
                      href={p.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] px-2 py-0.5 border border-green-dim/30 text-green-terminal/70 hover:bg-green-dim/10 hover:text-green-terminal transition-colors rounded"
                    >
                      {p.title}.cs ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
