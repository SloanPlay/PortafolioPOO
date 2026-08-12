import type { ReactNode } from "react";

interface TerminalWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function TerminalWindow({
  title = "TERMINAL",
  children,
  className = "",
}: TerminalWindowProps) {
  return (
    <div className={`bg-panel border border-green-dim/30 rounded-lg overflow-hidden ${className}`}>
      <div className="flex items-center gap-2 px-4 py-2 bg-bg border-b border-green-dim/20">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red/60" />
          <div className="w-3 h-3 rounded-full bg-amber/60" />
          <div className="w-3 h-3 rounded-full bg-green-dim/60" />
        </div>
        <span className="font-mono text-xs text-gray ml-2">{title}</span>
      </div>
      <div className="p-4 font-mono text-sm leading-relaxed text-cream/90">
        {children}
      </div>
    </div>
  );
}
