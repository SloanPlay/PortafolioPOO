import { ExternalLink } from "lucide-react";

interface RepoButtonProps {
  href: string;
  label?: string;
}

export default function RepoButton({
  href,
  label = "VER CÓDIGO",
}: RepoButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 border border-green-dim/40 text-green-terminal/80 hover:bg-green-dim/10 hover:border-green-terminal/60 hover:text-green-terminal transition-all rounded"
    >
      <span className="text-green-dim">&lt; / &gt;</span> {label}
      <ExternalLink size={12} />
    </a>
  );
}
