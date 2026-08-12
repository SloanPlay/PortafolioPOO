interface TerminalPromptProps {
  path?: string;
  command?: string;
  className?: string;
  showCursor?: boolean;
}

export default function TerminalPrompt({
  path = "C:\\UNIVERSIDAD\\POO",
  command = "",
  className = "",
  showCursor = true,
}: TerminalPromptProps) {
  return (
    <div className={`font-mono text-green-terminal ${className}`}>
      <span className="text-cream/60">{path}&gt;</span>{" "}
      <span>{command}</span>
      {showCursor && (
        <span className="cursor-blink bg-green-terminal ml-0.5 inline-block w-2 h-[1em] align-middle" />
      )}
    </div>
  );
}
