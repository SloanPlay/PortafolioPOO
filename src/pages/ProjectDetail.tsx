import { useParams, Link } from "react-router-dom";
import { getProjectBySlug } from "../data/projects";
import TerminalWindow from "../components/retro/TerminalWindow";
import StatusBadge from "../components/retro/StatusBadge";
import RepoButton from "../components/portfolio/RepoButton";
import TechBadge from "../components/portfolio/TechBadge";
import { ArrowLeft } from "lucide-react";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        <div className="font-mono text-green-terminal text-lg mb-4">
          PROJECT_NOT_FOUND
        </div>
        <Link
          to="/"
          className="font-mono text-sm text-cream/60 hover:text-green-terminal transition-colors"
        >
          &lt; Volver al portafolio
        </Link>
      </div>
    );
  }

  const typeLabel = {
    practice: "PRÁCTICA",
    exam: "EVALUACIÓN / PARCIAL",
    project: "PROYECTO",
  }[project.type];

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-cream/50 hover:text-green-terminal transition-colors mb-6"
      >
        <ArrowLeft size={14} /> Volver
      </Link>

      <div className="bg-panel border border-green-dim/30 rounded-sm p-6 mb-8">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <span className="font-mono text-xs text-gray">
              {typeLabel} #{project.order}
            </span>
            <h1 className="font-mono text-2xl text-green-terminal mt-1 glitch-text">
              {project.title}
            </h1>
          </div>
          <StatusBadge
            status={project.type === "exam" ? "success" : "completed"}
          />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map((t) => (
            <TechBadge key={t} label={t} variant="highlight" />
          ))}
        </div>

        <p className="text-cream/80 leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3">
          <RepoButton href={project.repository} label="VER REPOSITORIO" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        <div className="bg-panel border border-green-dim/20 rounded-sm p-4">
          <h2 className="font-mono text-sm text-green-terminal mb-3">
            OBJETIVO
          </h2>
          <p className="text-sm text-cream/70 leading-relaxed">
            {project.objective}
          </p>
        </div>
        <div className="bg-panel border border-green-dim/20 rounded-sm p-4">
          <h2 className="font-mono text-sm text-green-terminal mb-3">
            TECNOLOGÍAS
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((t) => (
              <TechBadge key={t} label={t} variant="highlight" />
            ))}
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="font-mono text-sm text-green-terminal mb-3">
          CONCEPTOS APLICADOS
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {project.concepts.map((c) => (
            <TechBadge key={c} label={c} />
          ))}
        </div>
      </div>

      {project.extraSections && (
        <div className="mb-8">
          {project.extraSections.map((s, i) => (
            <div key={i} className="mt-4">
              <TerminalWindow title={s.title}>
                <p className="text-xs text-cream/50">{s.content}</p>
              </TerminalWindow>
            </div>
          ))}
        </div>
      )}

      <div className="mb-8">
        <h2 className="font-mono text-sm text-green-terminal mb-3">
          APRENDIZAJE OBTENIDO
        </h2>
        <div className="bg-panel border border-green-dim/20 rounded-sm p-4">
          <ul className="space-y-2">
            {project.learned.map((l, i) => (
              <li
                key={i}
                className="text-sm text-cream/70 flex items-start gap-2"
              >
                <span className="text-green-dim font-mono mt-0.5 shrink-0">
                  &raquo;
                </span>
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-green-dim/20 pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-cream/50 hover:text-green-terminal transition-colors"
        >
          <ArrowLeft size={14} /> Volver al portafolio
        </Link>
      </div>
    </div>
  );
}
