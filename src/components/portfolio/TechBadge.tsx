interface TechBadgeProps {
  label: string;
  variant?: "default" | "highlight";
}

export default function TechBadge({ label, variant = "default" }: TechBadgeProps) {
  const base = "font-mono text-[10px] sm:text-xs px-2 py-0.5 rounded border";
  const styles = {
    default: "text-cream/70 border-green-dim/30 bg-green-dim/5",
    highlight: "text-green-terminal border-green-terminal/30 bg-green-terminal/5",
  };

  return <span className={`${base} ${styles[variant]}`}>{label}</span>;
}
