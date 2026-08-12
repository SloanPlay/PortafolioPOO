import type { ReactNode } from "react";

interface RetroWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  accent?: "green" | "amber" | "cyan";
}

export default function RetroWindow({
  title,
  children,
  className = "",
  accent = "green",
}: RetroWindowProps) {
  const borderColor = {
    green: "border-green-dim/40",
    amber: "border-amber/40",
    cyan: "border-cyan/40",
  }[accent];

  const titleBar = {
    green: "from-green-dim/10 to-green-dim/5",
    amber: "from-amber/10 to-amber/5",
    cyan: "from-cyan/10 to-cyan/5",
  }[accent];

  return (
    <div
      className={`bg-panel border ${borderColor} rounded-sm shadow-lg ${className}`}
      style={{ boxShadow: `0 0 20px rgba(124, 255, 107, 0.05)` }}
    >
      <div
        className={`flex items-center justify-between px-3 py-1.5 bg-gradient-to-r ${titleBar} border-b ${borderColor}`}
      >
        <span className="font-mono text-xs text-cream/70">{title}</span>
        <div className="flex gap-1.5">
          <div className="w-4 h-4 border border-green-dim/50 bg-bg flex items-center justify-center">
            <span className="font-mono text-[10px] text-green-terminal/70 leading-none">
              _
            </span>
          </div>
          <div className="w-4 h-4 border border-green-dim/50 bg-bg flex items-center justify-center">
            <span className="font-mono text-[10px] text-green-terminal/70 leading-none">
              □
            </span>
          </div>
          <div className="w-4 h-4 border border-green-dim/50 bg-bg flex items-center justify-center">
            <span className="font-mono text-[10px] text-green-terminal/70 leading-none">
              ×
            </span>
          </div>
        </div>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}
