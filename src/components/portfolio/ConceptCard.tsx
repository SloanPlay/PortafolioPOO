interface ConceptCardProps {
  title: string;
  description: string;
  codeSnippet?: string;
  diagram?: string;
  relation?: string;
}

export default function ConceptCard({
  title,
  description,
  codeSnippet,
  diagram,
  relation,
}: ConceptCardProps) {
  return (
    <div className="bg-panel border border-green-dim/20 p-5 rounded-sm group hover:border-green-terminal/20 transition-all duration-300">
      <h3 className="font-mono text-sm text-green-terminal mb-3">{title}</h3>
      <p className="text-sm text-cream/70 leading-relaxed mb-3">{description}</p>

      {relation && (
        <p className="font-mono text-xs text-amber/80 bg-amber/5 px-2 py-1 rounded border border-amber/10 inline-block mb-3">
          {relation}
        </p>
      )}

      {codeSnippet && (
        <pre className="font-mono text-xs text-green-terminal/80 bg-bg p-3 rounded border border-green-dim/20 overflow-x-auto">
          <code>{codeSnippet}</code>
        </pre>
      )}

      {diagram && (
        <pre className="font-mono text-xs text-cream/50 bg-bg p-3 rounded border border-green-dim/20 overflow-x-auto leading-relaxed">
          <code>{diagram}</code>
        </pre>
      )}
    </div>
  );
}
