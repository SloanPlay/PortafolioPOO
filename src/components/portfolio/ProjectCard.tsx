import { Link } from "react-router-dom";
import type { Project } from "../../types/project";
import RepoButton from "./RepoButton";
import TechBadge from "./TechBadge";
import StatusBadge from "../retro/StatusBadge";

interface ProjectCardProps {
  project: Project;
  variant?: "compact" | "full";
}

export default function ProjectCard({
  project,
  variant = "full",
}: ProjectCardProps) {
  if (variant === "compact") {
    return (
      <div className="bg-panel border border-green-dim/20 p-3 rounded group hover:border-green-terminal/30 transition-all duration-300">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <Link
            to={`/projects/${project.slug}`}
            className="font-mono text-sm text-green-terminal hover:underline truncate"
          >
            &gt; {project.title}
          </Link>
          <StatusBadge
            status={project.type === "exam" ? "success" : "completed"}
          />
        </div>
        <div className="flex flex-wrap gap-1 mb-2">
          {project.technologies.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>
        <p className="text-xs text-cream/50 font-mono leading-relaxed line-clamp-2 mb-2">
          {project.description}
        </p>
        <RepoButton href={project.repository} />
      </div>
    );
  }

  const typeLabel = {
    practice: "PRÁCTICA",
    exam: "EVALUACIÓN / PARCIAL",
    project: "PROYECTO",
  }[project.type];

  const typeClass = {
    practice: "text-cream/40",
    exam: "text-amber/70",
    project: "text-cyan/70",
  }[project.type];

  return (
    <div className="bg-panel border border-green-dim/20 p-5 rounded-sm group hover:border-green-terminal/30 transition-all duration-300 animate-fade-in-up">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div>
          <span className={`font-mono text-xs ${typeClass}`}>{typeLabel}</span>
          <h3 className="font-mono text-lg text-green-terminal/90 mt-1">
            {project.title}
          </h3>
        </div>
        <StatusBadge
          status={project.type === "exam" ? "success" : "completed"}
        />
      </div>

      <p className="text-sm text-cream/70 leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.concepts.map((c) => (
          <TechBadge key={c} label={c} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-3">
        <Link
          to={`/projects/${project.slug}`}
          className="font-mono text-xs px-3 py-1.5 border border-green-terminal/30 text-green-terminal hover:bg-green-terminal/10 transition-colors rounded"
        >
          VER DETALLE
        </Link>
        <RepoButton href={project.repository} />
      </div>
    </div>
  );
}
